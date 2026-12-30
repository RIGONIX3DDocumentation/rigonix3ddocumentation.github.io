---
title: "Create a character"
description: "From your own model to a playable character, step by step."
sidebar:
  order: 2
---

In this tutorial your own model learns to walk, run and jump. You need a model with arms, legs and a head. No code.

## 1. Make the model Humanoid

1. Select your model (the FBX file) in the Project window.
2. Open the tab **Rig** in the Inspector.
3. Set **Animation Type** to **Humanoid** and press **Apply**.

A check mark next to **Configure...** means that Unity found all bones. A cross? Press **Configure...** and drag the missing bones in.

## 2. Prepare the scene

1. Open the scene, or create a new one.
2. Add a floor, for example **GameObject > 3D Object > Plane**.
3. **Delete the Main Camera** of the scene. The creator brings its own camera, and two of them get in each other's way.
4. Make sure that the layer **Player** exists. See [Check the layers](../../requirements/#check-the-layers).

## 3. Open the creator

1. Choose **Tools > Rigonix > Third Person Controller > Character Creator**.
2. Drag your model into **Character Model**.

![The Character Creator with a model: the preview, five options and the green button Create Character](../../../../assets/docs/third-person-controller/creator.webp)

You should see **Success: Humanoid Character Detected.** If not, go back to step 1.

## 4. Choose what you need

| Option | What it adds | Good choice |
| --- | --- | --- |
| **Generate Ragdoll System** | You are asked about the ragdoll at the end, with or without this option | On |
| **Auto-Setup Footstep Sensors** | A sensor on each foot and eight kinds of ground | On |
| **Create Camera Controller** | The camera. With Cinemachine installed you can choose it here | On |
| **Create Mobile/HUD UI** | Health bar, prompts, emote menu, touch buttons, game over screen | On |
| **Auto-Assign Audio Clips** | Sounds for jumping, landing, rolling and so on | On |

## 5. Create it

1. Press **Create Character**.
2. Choose **Setup Ragdoll Now** in the window that opens. A second window with all bones appears.
3. Press **CREATE RAGDOLL** there. More about it in [Set up the ragdoll](../ragdoll-setup/).

![The new character in an empty scene with its capsule, the camera and the canvas](../../../../assets/docs/third-person-controller/scene_created.webp)

## 6. Play

Press **Play**. Your character stands on the floor and moves with **W A S D**.

## What was made

| Object | What it is |
| --- | --- |
| **Your character** | Has the tag and the layer **Player**, an Animator, a Rigidbody, a Capsule Collider, **Rigonix Character Core** and **Rigonix Controller** |
| **RigonixCameraController** | The camera. It already follows your character |
| **RigonixCanvas** | Everything on the screen |

## Something looks wrong?

| Problem | Do this |
| --- | --- |
| The character falls through the floor | The floor needs a collider |
| The feet float or sink in | Change **IK System > Foot IK > Foot Height** a little |
| The capsule is too thick or too thin | Change **Radius** and **Height** of the Capsule Collider |
| Two cameras fight | Delete the old Main Camera (step 2) |
| Prompts and buttons don't react | The scene needs an **EventSystem**: **GameObject > UI > Event System** |

More on the page [Troubleshooting](../../help/troubleshooting/).

**Next:** [Add an interaction](../../guides/interactions/) or [Tune the movement](../../guides/tune-the-movement/).
