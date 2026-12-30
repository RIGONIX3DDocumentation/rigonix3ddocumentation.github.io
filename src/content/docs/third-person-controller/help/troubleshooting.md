---
title: "Troubleshooting"
description: "Common problems and how to solve them."
sidebar:
  order: 0
---

First look into the Console (**Ctrl+Shift+C**). A red line often says what is missing.

## The character does not move

| Reason | Do this |
| --- | --- |
| Wrong input system | **Input > Input Backend** has to fit **Project Settings > Player > Active Input Handling** |
| The Game view is not active | Click into it |
| Set to **Mobile** | Set **Input > Control Scheme** to **Keyboard Mouse** |
| Something locks it | Write `Debug.Log(controller.locomotion.DescribeLocks())` in a script. It shows who |
| An interaction never ended | See [Without an animation](../../guides/interactions/#without-an-animation) |

## The character floats, sinks or falls

| Problem | Do this |
| --- | --- |
| Falls through the floor | The floor needs a collider |
| Floats, but the shadow is right | Lower **Foot IK > Foot Height** |
| Always seems to fall or jump | **Airborne > Ground Layers** must contain the floor, but not the layer **Player** |
| Climbs on itself, trembles | The character is not on the layer **Player**, see [Check the layers](../../requirements/#check-the-layers) |

## Stairs

| Problem | Do this |
| --- | --- |
| Bumps into every step | Put the stairs on the layer from **Locomotion > Step Layer Mask** |
| Climbs only low steps | Raise **Max Step Height** |
| Feet go through the steps | Add the same layer to **Foot IK > Collision Layer Mask** |

## Camera

| Problem | Do this |
| --- | --- |
| The camera does not follow | Set **Target** of the camera, and **Camera Rig** of the character |
| The picture jumps between two views | Delete the old Main Camera |
| *There are 2 audio listeners in the scene* | The same: delete the old Main Camera |
| Goes through walls | Put the walls into **R Camera Collision > Collision Layer Mask** |
| Jumps close to the character without a reason | A trigger zone is in this mask. Take its layer out |

## Interactions

| Problem | Do this |
| --- | --- |
| No prompt | See [It does not work?](../../guides/interactions/#it-does-not-work) |
| Buttons on the screen don't react | Add an **EventSystem**: **GameObject > UI > Event System** |

## Looks

| Problem | Do this |
| --- | --- |
| Everything is pink | The project does not use URP. Open **Tools > Rigonix > Third Person Controller > Render Pipeline Check** |
| The character stands with spread arms | The Animator has no controller, or the model is not **Humanoid** |
| The feet slide | Use a [movement clip set](../../guides/own-animations/#make-the-feet-fit), and raise **Feet Match Speed > Fastest** |
| No text on the screen | **Window > TextMeshPro > Import TMP Essential Resources** |

## Cinemachine

| Problem | Do this |
| --- | --- |
| The menu says it is not installed | Install version 3 in the Package Manager and wait until Unity has compiled |
| Changes on the camera disappear | Change them in **State Framing** of the rig, see [Use Cinemachine](../../guides/cinemachine/#change-the-view) |

## Nothing helps?

Write to [rigonix3d@gmail.com](mailto:rigonix3d@gmail.com) with your Unity version, what you did, and a screenshot of the Console.
