---
title: "Dodge"
description: "Roll and slide."
sidebar:
  order: 4
---

![The character rolls while running](../../../../assets/docs/third-person-controller/roll.webp)

![The character slides under a low bar](../../../../assets/docs/third-person-controller/slide.webp)

![The Dodge tab](../../../../assets/docs/third-person-controller/ctrl_Dodge.webp)

### Dodge Type

| Field | Default | What it does |
| --- | --- | --- |
| **Dodge Type** | All | Which moves the player has: **Roll**, **Slide** or **All**. |

### Roll Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Standing Distance** | 3.2 | 1 to 10 | Metres a roll goes when the character stands still. |
| **Walking Distance** | 4 | 1 to 10 | Metres a roll goes out of walking. |
| **Running Distance** | 5 | 1 to 10 | Metres a roll goes out of running. |
| **Sprinting Distance** | 6.2 | 1 to 12 | Metres a roll goes out of sprinting. |
| **Roll Duration** | 1.4 |  | Seconds until the character is up again. It fits the animation, so change it only with your own clip. |
| **Roll Cooldown** | 0.8 |  | Seconds until the next roll. |
| **Roll In All Directions** | On |  | Roll where the movement keys or the stick point to. Off = always straight ahead. |

### Slide Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Slide Force** | 9 |  | The fastest moment of the slide, in metres per second. Good: 7 to 10. |
| **Slide Duration** | 1.07 |  | Seconds of the slide. It fits the animation. |
| **Slide Cooldown** | 2 |  | Seconds until the next slide. |
| **Slide Get Up Time** | 0.3 | 0 to 1 | Seconds to get up at the end. The character runs on out of this. |

*Only from a script in this version:* `slideHeight` (0.9). Height of the capsule while sliding or rolling, in metres. The character fits under everything higher than this.

:::note
While strafing or aiming the character rolls in eight directions and gets up looking forward again. While running freely it turns into the roll.
:::

## From a script

```csharp
if (controller.dodge.IsRolling) { }
if (controller.dodge.IsSliding) { }
if (controller.dodge.IsBusy) { }        // rolls or slides
```
