---
title: "Doors and Foot IK Showcase"
description: "Doors the character opens by hand, and places that show the foot IK."
sidebar:
  order: 4
---

## Doors

Ready to use in `Prefabs/Doors`: Wooden Door and Steel Door, both also with the hinge on the right side.

### Put a door into your level

1. Drag one into the scene, into an opening that is 1 metre wide.
2. Done. The character takes the handle, opens the door, walks through and closes it.

Whether the door is pushed or pulled is chosen by the side the character comes from.

### Settings on "Walk Through Door"

| Name | What it does |
| --- | --- |
| **Afterwards** | Close By Hand, Stay Open or Close By Itself |
| **Speed** | how fast the character does it |
| **Locked** | the character only tries the handle. Unlock() and Lock() can be called from an event, for example of a lever or a key |
| **Camera Comes Along** | the camera follows through the door, Camera To The Side shows more of it |
| **Events** | On Opened, On Walked Through, On Closed, On Locked |

### Your own door model

Put "Walk Through Door" on the frame and drag the part that turns into "Door". Its pivot has to be at the hinge. Then set Door Width, Handle Distance (from the hinge) and Handle Height. The hands go to the handle of your model.

## Foot IK showcase

Ready to use: `Prefabs/Foot IK Showcase`. You can try it in the scene BasicLocomotion_Playground.

| Name | What it does |
| --- | --- |
| **Buttons on the floor** | step on them: foot IK on and off, foot markers, pattern of the floor |
| **Living Floor** | pillars that move under the feet |
| **Balance Plates** | lean with the weight of the character |
| **Split Stairs** | each foot stands on its own step |
| **Twisted Walkway** | ground that leans to both sides |
| **Rocks And Logs** | uneven ground |

The markers show where each sole stands. Blue is level ground, orange is steep ground. Steps are only climbed on the layer in "Step Layer Mask" (Stairs) of the Locomotion module.

## Foot IK trail

Ready to use: `Prefabs/Foot IK Trail`. It is next to the showcase in BasicLocomotion_Playground.

| Name | What it does |
| --- | --- |
| **Crooked Steps** | a winding stair, no two steps are straight |
| **Rope Bridge** | gives way under the character and swings. Move "End" to make it longer or shorter |
| **Sinking Posts** | one post for each foot, they sink and lean |
| **Broken Slabs** | every stone leans another way |

Settings of the [Foot IK module](../../modules/ik/) that belong to it:

| Name | What it does |
| --- | --- |
| **Find Near Support** | standing with one foot over nothing, the foot goes to the nearest place that carries it |
| **Near Support Reach** | how far a foot may go for that |
| **Max Feet Difference** | the most one foot stands lower than the other |
