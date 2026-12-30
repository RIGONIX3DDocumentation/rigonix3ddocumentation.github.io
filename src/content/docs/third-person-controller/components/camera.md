---
title: "Camera"
description: "The third person camera and how it avoids walls."
sidebar:
  order: 17
---

The component **R Camera Controller** is on **RigonixCameraController**. The **Main Camera** is a child of it.

![The Rig tab of the camera](../../../../assets/docs/third-person-controller/cam_Rig.webp)

### Target

| Field | Default | What it does |
| --- | --- | --- |
| **Target** | Your character | What the camera follows |
| **Lock Camera Input** | Off | The camera does not react to the player. Emotes, death and cutscenes use this |

### Stance States

| Field | Default | What it does |
| --- | --- | --- |
| **Normal State** | State | Standing. Also used when another state has no values. |
| **Crouch State** | State | Crouching. |
| **Prone State** | State | Lying down. |

### Modifier States

| Field | Default | What it does |
| --- | --- | --- |
| **Aim State** | State | Aiming, standing or crouched. **Offset X** is the way over the shoulder. |
| **Prone Aim State** | State | Aiming while lying down. |
| **Sprint State** | State | Sprinting. Only the **Fov** is used from here. |

### Add-On States

| Field | Default | What it does |
| --- | --- | --- |
| **Custom States** | Empty list | Your own camera states, called by name. See [Change the camera](../../guides/camera/). |

### Follow

| Field | Default | What it does |
| --- | --- | --- |
| **Follow Speed** | 120, *demo: 60* | How quickly the camera follows. High = fixed to the character, 10 to 20 = soft. |

*Reserved, no effect in this version: Follow Offset.*

### Blending

| Field | Default | What it does |
| --- | --- | --- |
| **State Transition Speed** | 8 | How quickly the height changes between two states. |
| **Camera Distance Transition Speed** | 4, *demo: 10* | How quickly the distance changes. |
| **Fov Transition Speed** | 5 | How quickly the field of view changes. |
| **Sprint Effect Distance Increase** | 1.5 | Metres the camera goes back while sprinting. 0 = off. |

### Look Sensitivity

| Field | Default | What it does |
| --- | --- | --- |
| **Input Sensitivity** | 150 | Speed of looking around with mouse and gamepad. Good: 100 to 250. |
| **Mobile Input Sensitivity** | 45, *demo: 30* | Speed of looking around with a finger. Good: 20 to 45. |
| **Invert Y** | Off | Turns up and down around. |

### Look Limits

| Field | Default | What it does |
| --- | --- | --- |
| **Clamp Angle Up** | 70 | How far up the camera may go, in degrees. |
| **Clamp Angle Down** | 30 | How far down the camera may go, in degrees. |
| **Rotation Smooth Speed** | 10 | Softness of looking around. 0 = at once. |

### Distance

| Field | Default | What it does |
| --- | --- | --- |
| **Prone Aim Moving Distance** | 2.5 | Distance while crawling and aiming. |
| **Prone Aim Moving Blend Speed** | 4 | How quickly it goes there. |

### Backward Aim

| Field | Default | What it does |
| --- | --- | --- |
| **Prone Aim Backward Height Boost** | 0.3 | Extra height while aiming backwards, so the head is not in the way. |
| **Prone Aim Offset Blend Speed** | 3 | How quickly the shoulder side changes. |

### Legacy Mirror

| Field | Default | What it does |
| --- | --- | --- |
| **Current State** | Normal | Shows the current state. |

### Unused (Deprecated)


*Reserved, no effect in this version: Aim Camera Distance, Aim Transition Speed, Aim Position Offset.*

**Each state has these values:**

| Field | Default | What it does |
| --- | --- | --- |
| **Offset** | 0, 2, 0 | **X** = to the side (only for aiming), **Y** = height above the feet. Z is not used. |
| **Distance** | 3.5 | Metres behind the character. Good: 3 to 4 normal, 1.5 to 2 while aiming. |
| **Fov** | 60 | Field of view. Good: 55 to 70. Smaller = closer. |
| **Collision Smooth Time** | 10 | How quickly the camera goes back after a wall. Higher = quicker. |

## Camera collision

The component **R Camera Collision** is on the **Main Camera**.

![The camera collision component](../../../../assets/docs/third-person-controller/cameracollision.webp)

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Min Distance** | 1 |  | The camera never comes closer to the character than this. Good: 0.8 to 1.2. |
| **Collision Layer Mask** | Nothing, *demo: Most layers* |  | What the camera cannot go through. Take out the layer of the character and of trigger zones. |
| **Radius** | 0.22 | 0.05 to 0.5 | Room around the lens in metres. Bigger = farther from walls and corners. Good: 0.2 to 0.3. |
| **Fit Near Plane** | On |  | Moves the Near Clipping Plane of the camera closer when its corners would reach out of the Radius and through a wall. A plane that is close enough already is not changed. |
| **Ignore Thin Things** | On |  | The camera stays outside when enough of the body can be seen past thin things like posts and bars. |
| **Swing To Room** | On |  | Without room behind the character the camera swings lower or higher, instead of coming so close that nobody can be seen. Not while aiming. |
| **Wanted Room** | 0.8 | 0.2 to 1 | The camera swings when it would come closer than this part of its normal distance. |
| **Swing Time** | 0.16 | 0.02 to 0.6 | Seconds the swing takes, about. |
| **Swing Limits** | -15, 82, *demo: 0, 75* |  | The lowest and the highest the camera may swing, in degrees. 0 = as high as the point it looks at. |
| **Closer At Walls** | On |  | With the back to a wall the camera may come closer than the Min Distance, instead of looking through the wall. |
| **Hide Character Below** | 0.35, *demo: 0.75* | 0 to 2 | The character is not drawn while the camera is closer than this to its head or body, so you never look into it from inside. Its shadow stays. 0 = off. |

How to change a view, with good values: [Change the camera](../../guides/camera/).

## From a script

```csharp
controller.cameraRig.PushState("Lookout", 10);
controller.cameraRig.PopState("Lookout");
controller.cameraRig.InputLocked = true;
controller.cameraRig.AddRotation(0f, -2f);      // for example a kick of the view
controller.cameraRig.ResetBehindTarget();
```
