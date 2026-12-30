---
title: "Footsteps"
description: "Sensors on the feet and the list of surfaces."
sidebar:
  order: 11
---

![The Footsteps tab](../../../../assets/docs/third-person-controller/ctrl_Footsteps.webp)

### Detection Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Ground Layers** | Default, *demo: Default, Stairs* |  | Layers that make footstep sounds. Never the layer of the character. |
| **Ray Distance** | 1.3 |  | How far below the foot it looks for the ground, in metres. |
| **Min Speed** | 0.5 |  | Slower than this there is no sound, in metres per second. |
| **Enable Crouch Quiet Footsteps** | On |  | Crouched steps are quieter. |
| **Crouch Volume Multiplier** | 0.35 | 0 to 0.8 | How loud crouched steps are. 0.35 = 35 percent. |

### Foot Sensor Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Sensor Radius** | 0.2 | 0.05 to 1 | Size of the sensor on each foot, in metres. Good: 0.1 to 0.2. |
| **Right Foot Sensor Offset** | 0, 0, 0 |  | Moves the right sensor. Use it when the bones of your model sit too high. |
| **Left Foot Sensor Offset** | 0, 0, 0 |  | Moves the left sensor. |

### Surface Database

| Field | Default | What it does |
| --- | --- | --- |
| **Surfaces** | Empty list, *demo: 8 entries* | All surfaces the character knows. See [Footsteps and surfaces](../../guides/footsteps-and-surfaces/). |
| **Fallback Surface** | Empty, *demo: Normal Surface* | Used when nothing in the list fits. |

## Foot sensor

The button **Auto Setup Foot Sensors** puts a **Rigonix Foot Sensor** on both feet.

| Field | Default | What it does |
| --- | --- | --- |
| **Controller** | Empty | The character. Filled in by the button. |
| **Foot Index** | 0, *demo: 1* | 0 = Left, 1 = Right |
| **Cooldown For Spritning** | 0.25 | Prevents double-triggering on one step |
| **Cooldown For Crouching** | 0.75 | Prevents double-triggering on one step |
| **Cooldown** | 0.25 | Minimum time between step triggers |
| **Ground Layers** | Default, Water, UI, *demo: Most layers* | What is considered ground? Never Include the player layer! |
| **Show Gizmo** | On | Show gizmo in scene view |
| **Gizmo Color** | Colour | Color of the foot sensor gizmo |

## Surface

One asset for each kind of ground. Make one with **Create > Rigonix > Third Person Controller > Footstep Surface**.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Texture Names** | Empty list |  | Names of materials or textures with this surface. For terrains the exact name of the texture. For objects a part of the material name is enough. |
| **Tags** | Empty list |  | Tags with this surface. Used when no name fits. |
| **Step Sounds** | Empty list |  | Sounds of steps. 4 to 6 different ones sound natural. |
| **Jump Sounds** | Empty list |  | Sounds of jumping off. |
| **Land Sounds** | Empty list |  | Sounds of landing. |
| **Volume** | 1 | 0.1 to 3 | How loud this surface is. |
| **Particle Prefab** | Empty |  | Effect at every step, for example dust or water. |
| **Decal Prefab** | Empty |  | Footprint that stays for a while. |
| **Decal Lifetime** | 5 |  | Seconds the footprint stays. |

Step by step: [Footsteps and surfaces](../../guides/footsteps-and-surfaces/).
