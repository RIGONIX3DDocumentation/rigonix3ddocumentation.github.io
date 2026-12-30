---
title: "Use Cinemachine"
description: "Drive the view with a Cinemachine camera."
sidebar:
  order: 15
---

The controller has its own camera. If you like Cinemachine better, you can use it instead. Aiming, crouching and sprinting still change the view.

## Set it up

1. Install **Cinemachine** (version 3) in **Window > Package Manager**. Wait until Unity has compiled.
2. Is something still missing? Use **Tools > Rigonix > Third Person Controller > Camera > Refresh Cinemachine Integration**.

**For a new character:** choose **Cinemachine** at **Camera Backend** in the [Character Creator](../../getting-started/create-character/).

**For a character you already have:** use **Tools > Rigonix > Third Person Controller > Camera > Convert To Cinemachine Camera**.

The scene **Cinemachine Camera** in `Integrations/Cinemachine` shows the result.

## Change the view

The component **Rigonix Cinemachine Rig** drives **one** orbital camera. Its radius, height and field of view are set in every frame from the tab **State Framing**. So change these values there, not on the camera. Damping, noise and the deoccluder stay on the camera as usual.

## Cutscenes and special shots

1. Create a Cinemachine camera for the shot.
2. Press **+** at **Handover Cameras**. Type a **State Key** such as `Cutscene.Intro` and drag the camera in.
3. Switch it on and off:

```csharp
player.cameraRig.PushState("Cutscene.Intro", 20);
player.cameraRig.PopState("Cutscene.Intro");
```

## Back to the normal camera

Delete the Cinemachine rig, drag the prefab **RigonixCameraController** into the scene, and put it into **Camera Rig** of the character. Set its **Target** to the character.

Your own scripts don't have to change. They talk to `cameraRig`, and that is the same for both cameras.
