---
title: "Footsteps and surfaces"
description: "A sound for every ground."
sidebar:
  order: 9
---

Every foot has a sensor. When it touches the ground, the controller looks what the ground is made of and plays the right sound.

## Set up the sensors

The Character Creator does this for you. For an older character:

1. Open the tab **Footsteps** and press **Auto Setup Foot Sensors**.
2. Take the layer of the character out of **Ground Layers**.

## Make a new surface

1. Right click in the Project window: **Create > Rigonix > Third Person Controller > Footstep Surface**.
2. Drag 4 to 6 sounds into **Step Sounds**. More variety sounds more natural.
3. Tell it where it belongs (see below).
4. Drag it into **Footsteps > Surfaces** of the character.

![A surface profile with texture names, tags and sounds](../../../../assets/docs/third-person-controller/surface.webp)

## How the ground is found

The controller tries these in order and takes the first one that fits:

| Try | What is compared |
| --- | --- |
| 1. Terrain | The name of the strongest terrain texture with **Texture Names** |
| 2. Material | A part of the material name, for example `Grass` finds `Grass_Dark` |
| 3. Texture | The exact name of the main texture |
| 4. Tag | The tag of the object with **Tags** |
| 5. Nothing | **Fallback Surface** |

Ready surfaces: concrete, grass, metal, sand, stone, tile, water, wood, and **Normal Surface** for everything else.

## Dust, splashes and footprints

Put an effect into **Particle Prefab** and a footprint into **Decal Prefab**. **Decal Lifetime** is the time until the footprint disappears.

## No sound?

- The object needs a collider on one of the **Ground Layers**.
- The character has to be faster than **Min Speed**.
- **Audio > Master Sound Enabled** has to be on.

All fields: [Footsteps](../../components/footsteps/).
