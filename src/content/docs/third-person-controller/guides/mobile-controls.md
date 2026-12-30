---
title: "Mobile controls"
description: "Touch stick, buttons and swiping."
sidebar:
  order: 12
---

![Touch controls in the Game view](../../../../assets/docs/third-person-controller/mobile.webp)

## Switch them on

1. Select the character and open **Input**.
2. Set **Control Scheme** to **Mobile**.

The **RigonixCanvas** already has everything: a stick on the left, buttons on the right, and the free part of the screen turns the camera. The scene needs an **EventSystem**. **BasicLocomotion_Mobile** is a ready example.

## Choose it by platform

```csharp
using Rigonix;
using UnityEngine;

public class ChooseControls : MonoBehaviour
{
    public RigonixController player;

    void Awake()
    {
        player.input.controlScheme = Application.isMobilePlatform
            ? InputModule.ControlScheme.Mobile
            : InputModule.ControlScheme.KeyboardMouse;
    }
}
```

## Move or change buttons

1. Open the prefab **RigonixCanvas** and go to **Rigonix Character HUD Controller > Mobile Controls**.
2. The buttons are normal UI images. Move them, make them bigger, change the picture.
3. A button you don't need can be switched off.

The button for interactions only shows up when there is something to use.

## Good values

| Field | Good value |
| --- | --- |
| Size of buttons | At least 9 millimetres on the phone |
| **Mobile Joystick > Dead Zone** | 0.1 to 0.15 |
| **Camera > Mobile Input Sensitivity** | 20 to 45 |

:::tip
Always test on a real phone. The simulator in the editor has no fingers that cover the screen.
:::
