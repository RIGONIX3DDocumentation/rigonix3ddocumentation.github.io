---
title: "Use your own animations"
description: "Replace walking, running, idles, emotes and more."
sidebar:
  order: 8
---

All animations are normal humanoid clips. You can replace any of them.

## Prepare the clips

1. Select the FBX file, open **Rig** and choose **Humanoid**.
2. Open **Animation**. Switch **Loop Time** on for walking, running and idles.
3. Keep the root motion of walking and running clips, so that their speed can be measured.

## Replace an animation

1. Make a copy of the animator **BasicLocomotion** in `Locomotion System/Animator`. An update of the asset would overwrite the original.
2. Put your copy into the **Animator** of the character.
3. Open it, find the state, and drag your clip into **Motion**.

| Layer | What is in it |
| --- | --- |
| **Base Layer** | Walking, running, crouching, prone, jumping, rolling, emotes, doors |
| **Full Body** | Interactions, getting up, dying |
| **UpperBody** | Moves for the upper body only |
| **Right Hand** | Holding the flashlight |

## Make the feet fit

The controller has to know how fast your walk really is. That is what a clip set is for.

1. Right click in the Project window: **Create > Rigonix > Movement Clip Set**.
2. Drag your walk, run, sprint and crouch clips in. Starts, stops, turns and curves are optional.
3. Press **Measure All Clips**. A clip without root motion cannot be measured, so type its speed in.
4. Drag the set into **Movement Feel > Clip Set**.

![A movement clip set in the inspector with clips and their speeds](../../../../assets/docs/third-person-controller/clipset.webp)

## Add random idles

1. Open **Movement Feel > Random Idles**.
2. Press **+** and drag a clip in. You don't have to touch the animator.
3. Set how often it plays with **Chance**, and how long with **Play For**.

## Use another animator

The Movement Feel tab shows the button **Set Up The Animator** when something is missing. You find the same in **Tools > Rigonix > Movement Feel > Set Up Selected Animator Controller**. It adds a group of states and a few parameters. **Remove From Selected Animator Controller** takes them out again.

Names that have to stay the same are on the page [Animator](../../scripting/animator/).
