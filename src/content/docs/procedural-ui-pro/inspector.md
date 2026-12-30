---
title: "The Inspector"
description: "Shape, fill, outline, effects, mask and animation."
sidebar:
  order: 3
---

## Shape Settings

The top section of the inspector controls the shape type and its geometry parameters.

![Screenshot](../../../assets/docs/procedural-ui-pro/05.png)

| Parameter | Range | What It Does |
| --- | --- | --- |
| Shape Type | 56 options | Selects the base shape geometry |
| Mesh Quality | Low / Medium / High / Ultra | Controls curve smoothness vs. vertex count |
| Corner Radius | 0 – 500 | Rounds the corners (rectangles, panels, bars) |
| Per-Corner Radius | Toggle | Enables individual control of each corner |
| Segments | 3 – 256 | Subdivision count for circles, arcs, rings |
| Rotation | 0 – 360 | Rotates the shape inside its rect |
| Flip X / Flip Y | Toggle | Mirrors the shape horizontally or vertically |

:::tip
Start with Medium mesh quality. Only bump to High or Ultra for large hero elements where you can see jagged curves. On mobile, Low is often fine.
:::

## Fill

Fill controls what the inside of the shape looks like.

![Screenshot](../../../assets/docs/procedural-ui-pro/06.png)

| Fill Type | Description |
| --- | --- |
| None | Transparent interior — useful for outline-only shapes |
| Solid | Single flat color. Toggle HDR for bloom-ready intensity values. |
| Gradient | Blend between colors. Five gradient types: Linear, Radial, Angular, Diamond, Reflected. Control angle, offset, and scale. |
| Texture | Map any Texture2D onto the shape. Supports Stretch, Fit, Fill, Repeat, and Mirror modes. Control UV scale, offset, and rotation. |
| Sprite | Uses a Sprite asset, respecting its borders and pivot. |
| Pattern | Procedural patterns: Dots, Diagonal Lines, Grid, Noise, Zigzag, CrossHatch. Two-color system with adjustable scale. |

Every fill type has an Opacity slider (0–1) that fades the entire fill without touching your color values. The HDR Color toggle switches the color picker to HDR mode, letting you push intensity above 1.0 for bloom and emissive effects.

## Outline and Stroke

The outline module draws a border around your shape. It supports both simple expanded-shape outlines and advanced contour-ring strokes with gradient and texture mapping.

![Screenshot](../../../assets/docs/procedural-ui-pro/07.png)

| Parameter | Options / Range | Notes |
| --- | --- | --- |
| Stroke Type | Solid, Dashed, Dotted, DashDot, LongDash, Custom | Controls dash pattern |
| Width | 0 – 50 px | Stroke thickness |
| Alignment | Inside, Center, Outside | Where the stroke sits relative to the shape edge |
| Cap Type | Flat, Round, Square | How dash endpoints are drawn |
| Join Type | Miter, Round, Bevel | How corners are joined |
| Dash Length | 1 – 50 px | Length of each dash segment |
| Gap Length | 1 – 50 px | Space between dashes |
| Gradient Stroke | Toggle + Gradient | Colors the stroke with a gradient along its length |
| Texture Stroke | Toggle + Texture | Maps a texture along the stroke with tiling control |
| Animate Stroke | Toggle + Progress 0–1 | Reveals the stroke progressively (great for drawing effects) |

:::note
Gradient and Texture strokes use a contour-ring approach instead of the simple expanded-shape method. This means they work correctly on every shape, including compound shapes like speech bubbles.
:::

## Effects

### Glow

Adds a colored aura around the shape. Built from concentric expanded copies with alpha falloff.

![Screenshot](../../../assets/docs/procedural-ui-pro/08.png)

| Parameter | Range | What It Controls |
| --- | --- | --- |
| Spread | 0 – 200 | How far the glow extends from the shape edge (size) |
| Blur | 0 – 50 | How gradually the glow fades — low values give a tight halo, high values give a soft cloud |
| Intensity | 0 – 10 | Opacity multiplier — crank it up for neon, keep it low for subtle ambiance |
| Inner Glow | Toggle | Renders the glow inside the shape instead of outside |

### Shadow

PowerPoint-style shadow system with 15 presets covering outer, inner, and perspective shadows.

![Screenshot](../../../assets/docs/procedural-ui-pro/09.png)

| Parameter | Range | What It Controls |
| --- | --- | --- |
| Angle | 0 – 360 | Direction the shadow falls (0 = right, 90 = up, 270 = below) |
| Distance | 0 – 50 | How far the shadow is offset from the shape |
| Blur | 0 – 50 | Shadow softness / feathering |
| Size | 0 – 50 | Extra expansion beyond the shape silhouette |
| Opacity | 0 – 1 | Shadow transparency |
| Softness | 0 – 1 | Edge falloff intensity |
| Inner Shadow | Toggle | Renders shadow inside the shape (inset shadow) |

### Bevel

Simulates 3D surface relief using contour-distance-based lighting. Unlike simple edge tinting, this computes actual surface normals from each vertex's distance to the nearest shape edge, then applies Lambertian shading against a configurable light direction. Works correctly on every shape — circles, stars, arrows, speech bubbles — not just rectangles.

![Screenshot](../../../assets/docs/procedural-ui-pro/10.png)

| Parameter | Range | What It Controls |
| --- | --- | --- |
| Depth | 0 – 20 | How pronounced the 3D relief looks |
| Light Direction | 0 – 360 | Angle of the virtual light source |
| Softness | 0 – 1 | Bevel profile: 0 = sharp hard edge, 1 = smooth rounded edge |
| Width | 0.05 – 1 | How wide the beveled rim extends inward |
| Height | 0 – 10 | Intensity multiplier for the lighting effect |

| Preset | Character |
| --- | --- |
| Circle | Soft, rounded rim — the classic look |
| RelaxedInset | Gentle, subtle depth |
| Cross | Sharp, defined edges |
| CoolSlant | Angled, modern feel |
| HardEdge | Extreme, industrial depth |
| ArtDeco | Elegant, decorative bevel |

### Blur

Softens the shape edges with a blur effect. Three algorithms available.

![Screenshot](../../../assets/docs/procedural-ui-pro/11.png)

| Type | Description |
| --- | --- |
| Gaussian | Uniform soft blur in all directions — the most common choice |
| Motion | Directional blur along a specified angle (great for speed effects) |
| Background | Reserved for future frosted-glass implementation |

### 3D Rotation

Applies perspective rotation to the shape mesh, creating the illusion of a card or panel tilted in 3D space. This is a vertex transform, not a shader effect — it works with batching.

![Screenshot](../../../assets/docs/procedural-ui-pro/12.png)

| Parameter | Range | What It Controls |
| --- | --- | --- |
| Rotation X | -180 – 180 | Vertical tilt (like tilting a card forward/backward) |
| Rotation Y | -180 – 180 | Horizontal spin (like turning a page) |
| Perspective | 0 – 1 | Foreshortening strength (0 = flat, 1 = dramatic) |
| Depth | 0 – 100 | Exaggeration factor (50 = natural) |

## Mask

Masks are vertex-level alpha modifications applied as a post-process to the shape layers (fill + outline + edge AA + inner shadow). They do not affect the outer shadow or glow, which render behind the shape.

| Mask Type | Parameter | Description |
| --- | --- | --- |
| SoftMask | Edge Width (1–100 px) | Fades the shape edges to transparent. Great for vignette-style fading. |
| GradientMask | Direction Angle (0–360) | Applies a directional alpha gradient across the shape. Use for reveal effects. |
| AlphaMask | — | Uses the shape's own vertex alpha — plug in your own values from code. |

## Animation

26 built-in animation presets organized into five categories. Each preset modifies specific properties (scale, position, rotation, opacity, or fill) over time using the configured easing curve.

![Screenshot](../../../assets/docs/procedural-ui-pro/13.png)

| Category | Presets | What Changes |
| --- | --- | --- |
| Fade | FadeIn, FadeOut, Blink | Fill opacity |
| Scale | Pop, Heartbeat, Bounce, Pulse, PingPong | Transform scale |
| Movement | Float, Shake, Slide, Hover, Bob | Transform position |
| Attention | Wiggle, Elastic, Jelly, Flash | Scale + rotation (varies) |
| Loading | Spinner, Rotate, CircularFill, Breathing | Rotation or pieFill |

| Setting | Range | Notes |
| --- | --- | --- |
| Duration | 0.05 – 10 sec | One full cycle length |
| Delay | 0 – 5 sec | Wait before starting |
| Loop | Toggle | Repeat continuously |
| Speed | 0.1 – 5x | Playback speed multiplier |
| Intensity | 0.1 – 5x | How dramatic the motion is |
| Play On Enable | Toggle | Auto-start when the object activates |
| Curve | AnimationCurve | Custom easing (default: ease-in-out) |
