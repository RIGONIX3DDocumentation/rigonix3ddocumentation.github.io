---
title: "Change the camera"
description: "Distance, height, walls and your own camera states."
sidebar:
  order: 11
---

The camera has one **state** for each situation. Every state has its own height, distance and field of view.

![The states of the camera in the inspector](../../../../assets/docs/third-person-controller/cam_States.webp)

## Change a view

1. Select **RigonixCameraController** and open the tab **States**.
2. Open a state, for example **Normal State**.
3. Change the values while the game runs, until you like it. Then write them down and type them in again after stopping.

| View | Offset Y | Distance | Fov |
| --- | --- | --- | --- |
| Normal adventure game | 1.7 | 3.5 | 60 |
| Close, like a story game | 1.6 | 2.2 | 55 |
| Far, for big levels | 2 | 5 | 65 |
| Aiming over the shoulder | 1.6, and X at 0.5 | 1.6 | 45 |

## Look faster or slower

Use **Input Sensitivity** for mouse and gamepad, and **Mobile Input Sensitivity** for touch. **Invert Y** turns up and down around.

## Walls

The component **R Camera Collision** on the **Main Camera** keeps the camera out of walls. **Collision Layer Mask** has to contain your walls, but not the layer of the character. In narrow rooms **Swing To Room** lets the camera look from above.

## Your own state

For example a wide view on a tower.

1. Press **+** at **Custom States**, type a name such as `Lookout`, and set height, distance and field of view.
2. Switch it on and off from a script or an event:

```csharp
using Rigonix;
using UnityEngine;

public class LookoutView : MonoBehaviour
{
    void OnTriggerEnter(Collider other)
    {
        var player = other.GetComponent<RigonixController>();
        if (player != null) player.cameraRig.PushState("Lookout", 10);
    }

    void OnTriggerExit(Collider other)
    {
        var player = other.GetComponent<RigonixController>();
        if (player != null) player.cameraRig.PopState("Lookout");
    }
}
```

States lie on top of each other. The one with the highest number wins. After `PopState` the camera goes back to what it was before.

## Freeze the camera

```csharp
player.cameraRig.InputLocked = true;    // no looking around, for example in a menu
```

All fields: [Camera](../../components/camera/).
