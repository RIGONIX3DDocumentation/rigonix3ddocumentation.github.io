---
title: "Moving Platform"
description: "Platforms, their look and their path."
sidebar:
  order: 22
---

![The character rides on a platform](../../../../assets/docs/third-person-controller/platform.webp)

![Moving Platform in the inspector](../../../../assets/docs/third-person-controller/platform-inspector.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Waypoint Path** | Empty | An object with one child for every stop. Empty = it stays in place (and may still turn). |
| **Speed** | 0 | Average speed in metres per second. Good: 1.5 to 3. |
| **Wait At Stops** | 1 | Seconds it waits at every stop. |
| **Back And Forth** | On | At the last stop it goes back the same way. Off = from the last stop straight to the first. |
| **Turn Speed** | 0 | Turns all the time around itself, degrees per second. 0 = off. Good: 20 to 45. |
| **Start When** | Always | Always = it never stops travelling. Somebody Is On It = it works like a lift: it waits for a character, brings it to the next stop, and comes back when it is empty. |
| **Comes Back After** | 4 | An empty lift goes back to its first stop after this many seconds. |

## Waypoint Path

An object with one child for every stop. The order of the children is the order of the stops. It has no fields.

## Moving Platform Look

Fans, lights and sound of the Sky Drone. Not needed for your own platforms.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Platform** | Empty |  | The platform it belongs to. Empty = the one on this object or above it. |
| **Housings** | Empty |  | The housings, they tilt into the direction the platform speeds up. |
| **Blades** | Empty |  | The blades, they turn around their own up axis. Every second one turns the other way. |
| **Hover Turns** | 4 |  | Turns per second while it hovers. |
| **Turns Per Speed** | 1.5 |  | More turns per second for every metre per second of speed. |
| **Most Tilt** | 22 | 0 to 45 | The most degrees the housings tilt. |
| **Lights** | Empty |  | The lights of the deck. |
| **Empty Color** | Colour |  | Colour while nobody is on it. |
| **Rider Color** | Colour |  | Colour while somebody is on it. |
| **Hum** | Empty |  | A looping hum. Empty = silent. |
| **Pitch Per Speed** | 0.06 | 0 to 0.3 | How much higher the hum gets for every metre per second. |

Step by step: [Moving platforms](../../guides/moving-platforms/).
