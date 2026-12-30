---
title: "Procedural UI Pro"
description: "Draw any UI shape without sprites and shaders."
sidebar:
  order: 0
  label: "Introduction"
---

Procedural UI Pro lets you build resolution-independent UI elements entirely from code-generated meshes. No sprite atlases to maintain. No shader graphs to untangle. Drop a single component onto any RectTransform and pick from 56 built-in shapes — rounded rectangles, stars, arrows, health bars, speech bubbles, gears, and more.

## The Problem It Solves

Traditional Unity UI relies on pre-made sprites. Every new button corner radius, every icon variation, every different-sized panel means another texture in your atlas. Multiply that across screen sizes and color themes, and you end up with bloated build sizes, tedious asset pipelines, and designers waiting on artists for every small tweak.

## How It Works

Procedural UI Pro generates triangle meshes directly on the CPU using Unity's VertexHelper system. It plugs into the standard Canvas rendering pipeline — same batching, same masking, same layout system you already know. Each shape is defined by a lightweight generator class that turns a few parameters (corner radius, star points, arrow thickness) into vertices and triangles every time the RectTransform changes.

On top of the shape mesh, a modular pipeline layers fill (solid, gradient, texture, pattern), outline (solid, dashed, with gradient/texture support), and effects (glow, shadow, bevel, blur, 3D rotation, masking). Everything is vertex-based — no extra draw calls, no render textures, no custom shaders required.

## Key Features

- 56 shape types across 5 categories (Basic, Directional, Game UI, Advanced, Custom)
- 6 fill modes: Solid, Gradient (5 types), Texture, Sprite, Pattern (6 types)
- Full outline system with 6 stroke types, gradient/texture strokes, join & cap control
- Glow, Shadow (outer + inner), Bevel, Blur, 3D Rotation effects
- Soft Mask, Gradient Mask, Alpha Mask for advanced compositing
- 26 animation presets with looping, easing curves, and speed control
- **Style presets**: save and reuse looks across your project
- HDR color support on every color field
- Per-corner radius on rounded rectangles
- Mesh quality levels (Low / Medium / High / Ultra) for performance tuning
- Works with Unity UI Mask, Layout Groups, and Canvas Scaler
- Zero dependencies. Pure C#. No shaders to import.

## Support

Questions or a bug? Write to [rigonix3d@gmail.com](mailto:rigonix3d@gmail.com). Please add your Unity version and a screenshot.
