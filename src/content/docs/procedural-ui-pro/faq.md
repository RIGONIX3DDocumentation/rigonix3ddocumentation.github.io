---
title: "FAQ and Troubleshooting"
description: "Questions and answers."
sidebar:
  order: 7
---

## My shape isn't showing up.

Check that your GameObject is inside a Canvas and has a RectTransform with non-zero size. Make sure the Fill Type isn't set to None, and that the fill color alpha isn't zero. If you're creating the shape from code, call MarkDirty(DirtyFlags.All) after setting properties.

## I changed a property from code but nothing happened.

You need to call the appropriate dirty method after modifying data classes directly. Use shape.SetFillDirty() for fill changes, shape.SetOutlineDirty() for outline changes, shape.SetEffectsDirty() for effects, or shape.MarkDirty(DirtyFlags.All) if you changed multiple things. The convenience setters (FillColor, CornerRadius) handle this automatically.

## The outline has a diagonal line on my tooltip/dialog bubble.

This was a known issue in earlier versions. Make sure you're running the latest version where compound shapes (tooltip, dialog bubbles) use a single-polygon approach that eliminates seam artifacts in outlines.

## Gradient/texture strokes aren't showing on my outline.

Gradient and texture strokes require the contour-ring rendering path. Make sure your outline is enabled and that you've assigned a gradient (for gradient stroke) or a texture (for texture stroke). The system automatically falls back from the expanded-shape approach to contour-ring when these features are active.

## The glow looks like a transparent shadow instead of a glow.

Increase the Intensity slider to boost opacity, lower the Blur to get a tighter falloff, and make sure Spread is high enough to be visible. A good starting point: Spread 15, Blur 8, Intensity 1.5.

## Bevel looks weird on non-rectangular shapes.

The bevel system uses contour-distance-based surface normals, which works on all shapes. If the bevel looks flat, increase the Width parameter so the beveled rim extends further inward. If it looks too harsh, increase Softness for a smoother profile.

## My shape has jagged edges on curves.

Increase the Mesh Quality setting. Medium is the default and works for most sizes. Use High or Ultra for large hero elements. You can also increase the Segments parameter directly for circle-based shapes.

## Can I use this with TextMeshPro?

Yes. Place the UIShape on a sibling or parent GameObject behind your TMP text. They share the same Canvas and will render in hierarchy order. UIShape doesn't interfere with TMP.

## Does it work with Unity's Mask and RectMask2D?

Yes. UIShape extends MaskableGraphic, so it respects Unity's built-in masking system. Both Mask (stencil-based) and RectMask2D (scissor-based) work out of the box.

## Can I use this in World Space canvases?

Yes. Procedural UI Pro works with all Canvas render modes: Screen Space - Overlay, Screen Space - Camera, and World Space.

## How do I animate properties not covered by the built-in presets?

Use Unity's Animation window, DOTween, or a coroutine. Modify the property you want and call the appropriate dirty method each frame. The built-in presets cover the most common patterns, but any public field is animatable from code.

## Why doesn't my custom shader work with the shape?

Set the Custom Material field in the UIShape inspector to your material. Your shader needs to support the standard UI vertex format (position, color, UV0). The shape generates vertex colors, so make sure your shader reads them.

## How many shapes can I have on screen?

It depends on complexity. Simple solid-colored shapes are extremely cheap — hundreds are fine. Shapes with glow (high spread), blur, and high-segment curves are more expensive. Check the mesh stats in the Inspector's debug section to monitor vertex counts. As a rule of thumb: keep total vertex count under 50k for smooth performance on mobile.

## Is there SRP / URP / HDRP support?

Yes. Procedural UI Pro uses the standard VertexHelper mesh generation system, which is render-pipeline independent. It works with Built-in, URP, and HDRP. HDR colors will bloom automatically if you have post-processing with bloom enabled in URP/HDRP.
