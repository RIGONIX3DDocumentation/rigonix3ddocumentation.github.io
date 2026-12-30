---
title: "Moving Platforms and Slopes"
description: "Lifts, ferries, turning discs, steep slopes and jump heights."
sidebar:
  order: 5
---

## Moving platforms

Ready to use in `Prefabs/Moving Platforms`:

| Name | What it does |
| --- | --- |
| **Sky Drone** | a hovering deck with four fans |
| **Sky Disc** | a round deck that turns |
| **Sky Drone Course** | a small course with a lift, a ferry, a turning disc and three slopes |

### Put a platform into your level

1. Drag Sky Drone into the scene.
2. Make an empty object next to it (not inside it), add "Waypoint Path" and give it one child object for every stop.
3. Drag it into "Waypoint Path" of the platform and set the speed.

Start When > Somebody Is On It makes a lift out of it: it waits for a character, brings it to the next stop and comes back when it is empty.

Your own model: put "Moving Platform" on any object with a collider. "Moving Platform Look" is only for the fans, the lights and the sound, you can leave it out.

The character is also carried by things that an animation or your own script moves. Nothing has to be added to them. Settings: Rigonix Character Core > Airborne > Moving Ground.

## Steep slopes

Find it here: **Rigonix Character Core > Airborne > Steep Slopes**.

| Name | What it does |
| --- | --- |
| **Steepest Walk** | the steepest ground the character can walk on |
| **Slower From** | from this angle on walking uphill gets slower |
| **Slide Speed** | how fast the character slides down where it is too steep |

Switch "Enabled" off and everything can be climbed as before.

## Jumps

Find it here: **Rigonix Character Core > Airborne > Jump Settings**.

| Name | What it does |
| --- | --- |
| **Standing / Walking / Running Jump Height** | in metres |
| **Walking / Running Jump Force** | speed forward in metres per second |
| **Remember Jump** | a press this many seconds before landing still counts |

## Camera and walls

Find it here: **Main Camera > rCameraCollision**.

| Name | What it does |
| --- | --- |
| **Radius** | room around the lens |
| **Closer At Walls** | with the back to a wall the camera comes closer instead of looking through it |
| **Hide Character Below** | the character is not drawn when the camera is closer than this |
