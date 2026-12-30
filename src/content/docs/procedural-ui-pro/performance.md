---
title: "Performance Guide"
description: "Batching, vertex counts and a checklist."
sidebar:
  order: 5
---

## How It Batches

Procedural UI Pro uses Unity's standard UI batching. Shapes that share the same material (which is the default — all shapes use the default UI material unless overridden) and the same texture will batch together automatically. This means 50 solid-colored shapes on screen might result in just 1 draw call.

## Vertex Counts

Each effect adds vertices. Here's a rough guide to help you budget:

| Feature | Approximate Vertex Cost |
| --- | --- |
| Simple rectangle | 4 vertices |
| Rounded rectangle (Medium quality) | 40–80 vertices |
| Circle (64 segments) | 65 vertices |
| Outline (solid) | 2x the shape vertices |
| Glow (default spread) | 4–20 rings, each = shape vertex count |
| Shadow | 1x shape vertices (offset copy) |
| Edge anti-aliasing | 2x perimeter vertices |
| Bevel | 0 extra (modifies existing fill vertices) |
| 3D Rotation | 0 extra (transforms existing vertices) |

## Optimization Checklist

- Use Low or Medium mesh quality unless the shape is large and has visible curves.
- Disable effects you're not using. Even a disabled glow with spread > 0 costs nothing — the early-out check catches it.
- Reduce glow spread on small shapes. A 200px spread on a 50px icon is wasted work.
- Use solid outlines instead of gradient/texture strokes when the visual difference doesn't matter — the expanded-shape method is cheaper than contour-ring.
- Share style presets instead of duplicating settings. This doesn't affect performance directly but prevents accidental complexity.
- Profile with the built-in mesh stats display in the Inspector's debug section. It shows vertex and triangle counts for each shape.
- On mobile, stick to Low mesh quality and keep glow spread under 30. The vertex count from multiple glow rings adds up fast.
