---
title: "Death"
description: "Death camera, slow motion and game over screen."
sidebar:
  order: 6
---

When the health is empty, the camera rises over the body and the game over screen comes up. It works for every kind of death by itself.

![The camera looks down on the body between two film bars](../../../../assets/docs/third-person-controller/death.webp)

<details>
<summary>See it in the inspector</summary>

![The Death tab](../../../../assets/docs/third-person-controller/ctrl_Death.webp)

</details>

### Death Camera

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Move Camera** | On |  | Off = the camera stays where it is. |
| **Start After** | 0.35 | 0 to 2 | Seconds until the camera starts to move. Leaves time to see the blow. |
| **Rise Seconds** | 4.5 | 0.5 to 12 | Seconds until the camera has risen. |
| **Distance** | 4.6 | 1.5 to 15 | How far away from the body the camera ends, in metres. |
| **Look Down** | 58 | 5 to 80 | How steeply it looks down on the body then. 90 = straight from above. |
| **Circling** | 7 | -40 to 40 | Circles around the body, in degrees per second. A minus sign turns it the other way. |
| **Drift** | 0.06 | 0 to 0.5 | Goes on rising very slowly after that, in metres per second. |
| **Field Of View** | 46 | 20 to 90 | Field of view at the end. Smaller = closer, more like a film. |
| **Obstacles** | Nothing |  | What the camera must not go through. Nothing = the same as the normal camera. |

### Slow Motion

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Slow Motion** | On |  | The game runs slower for a moment. Switch it off for multiplayer, because it changes the time of the whole game. |
| **Slow Speed** | 0.35 | 0.05 to 1 | Speed of the game, 0.35 = 35 percent. |
| **Slow Seconds** | 1.1 | 0.1 to 5 | How long it lasts, in real seconds. |

### Look

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Film Bars** | 1 | 0 to 1 | Black bars above and below, like in a film. 0 = none. |
| **Dark Edges** | 0.85 | 0 to 1 | The edges of the screen become dark. |

### Game Over Screen

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Show Game Over** | On |  | Off = no screen. Your own script decides how it goes on. |
| **Game Over After** | 4 | 0 to 15 | Real seconds between the death and the game over screen. 0 = at once. |
| **Normal Reason** | You did not make it. |  | Small text below the title when no script gave a reason. May be empty. |

## The screen

The component **Rigonix Death Screen** is on **Death Screen** in the **RigonixCanvas**.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Edges** | Empty |  | Dark edges. |
| **Upper Bar** | Empty |  | The black bar above. |
| **Lower Bar** | Empty |  | The black bar below. |
| **Bar Height** | 104 | 0 to 300 | Height of a bar, in pixels at 1080 lines. |
| **Hide Meanwhile** | Empty |  | Hidden while the player is dead, for example the health bar. |
| **Sound** | Empty |  | Played when the player dies. |
| **Volume** | 0.6 | 0 to 1 | Volume of that sound. |
| **Parts** | Empty |  | Comes up part by part, from the first to the last. |
| **Reason Text** | Empty |  | The small text with the reason. |
| **First Button** | Empty |  | Selected at first, so a gamepad or the keyboard can go on at once. |
| **Fade Seconds** | 0.7 | 0.05 to 3 | Seconds each part needs to appear. |
| **Between Parts** | 0.22 | 0 to 1 | Seconds between the parts. |
| **Slide** | 26 | 0 to 100 | How far every part slides up, in pixels. |
| **Cover** | Empty |  | Covers the whole screen for a moment. |
| **Cover Seconds** | 0.35 | 0 to 2 | Seconds the screen stays covered while the player comes back. |

Spawn points and checkpoints: [Death and respawn](../../guides/death-and-respawn/).

## From a script

```csharp
controller.death.SetReason("The bridge was not finished.");  // right before the damage
controller.death.HoldScreen(2f);        // the screen waits two more seconds
bool playing = controller.death.IsPlaying;
```
