---
title: "Tune the movement"
description: "Good values for different kinds of games."
sidebar:
  order: 1
---

The ready values feel like a quick action game. Here are three other starting points. Copy one of them and change it from there.

## Three starting points

| Field | Tab | Realistic | Action game | Platformer |
| --- | --- | --- | --- | --- |
| **Walk Speed** | Locomotion | 1.6 | 3 | 3 |
| **Run Speed** | Locomotion | 4 | 5 | 6 |
| **Sprint Speed** | Locomotion | 6.5 | 9 to 12 | 9 |
| **Speed Up Time** | Locomotion | 0.35 | 0.25 | 0.1 |
| **Slow Down Time** | Locomotion | 0.35 | 0.25 | 0.1 |
| **Smooth Rotation Time** | Locomotion | 0.2 | 0.15 | 0.08 |
| **Gravity** | Airborne | 9.8 | 9.8 | 18 |
| **Standing Jump Height** | Airborne | 0.45 | 0.55 | 1.4 |
| **Running Jump Height** | Airborne | 0.7 | 1 | 1.8 |
| **Air Control Responsiveness** | Airborne | 2 | 8 | 16 |
| **Run Start Time** | Movement Feel | 0.6 | 0.45 | 0.2 |
| **Stop Time** | Movement Feel | 1.3 | 1 | 0.4 |
| **Turn Time** | Movement Feel | 0.8 | 0.6 | 0.35 |

## It feels too...

| It feels... | Change this |
| --- | --- |
| **slow to react** | Lower **Run Start Time**, **Turn Time** and **Smooth Rotation Time** |
| **like sliding on ice** | Lower **Slow Down Time** and **Stop Time** |
| **too light** | Raise **Speed Up Time**, **Run Start Time** and **Gravity** |
| **like the legs move too fast** | Lower **Feet Match Speed > Fastest**, or the speed itself |
| **like the feet slide** | Raise **Feet Match Speed > Fastest** |
| **hard to steer in the air** | Raise **Air Control Responsiveness** |
| **hard to jump at an edge** | Raise **Coyote Time** and **Remember Jump** to 0.2 |

:::tip
Change one value at a time and test it for a minute. Two changes at once are hard to judge.
:::

## Walk by default

For calm games switch **Locomotion > Walk By Default** on. The character then walks, and the sprint key makes it faster.

## Always face forward

For shooters set **Locomotion > Movement Style** to **Strafe**. The character then always looks where the camera looks.

All fields: [Locomotion](../../components/locomotion/), [Airborne](../../components/airborne/), [Movement Feel](../../components/movement-feel/).
