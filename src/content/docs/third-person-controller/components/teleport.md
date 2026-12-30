---
title: "Teleport"
description: "Blink forward, or move to another place."
sidebar:
  order: 10
---

![The Teleport tab](../../../../assets/docs/third-person-controller/ctrl_Teleport.webp)

### Blink Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Blink** | On | The player can blink. Off = only your scripts and teleporters can move the character. |
| **Blink Distance** | 10 | Metres forward. In front of a wall it stops earlier. |
| **Blink Cooldown** | 2 | Seconds until the next blink. |
| **Obstacle Layers** | Everything | Walls the blink cannot go through. Take out trigger zones and the character. |

### Effects

| Field | Default | What it does |
| --- | --- | --- |
| **Start VFX** | Empty | Effect at the old place. |
| **End VFX** | Empty | Effect at the new place. |

Games without a blink: switch **Enable Blink** off. `TeleportTo` and teleporters still work.

## From a script

```csharp
controller.teleport.TeleportTo(point.position, point.rotation);
```

Use this and not `transform.position`. It also brings the physics and the camera along.
