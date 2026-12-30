---
title: "Scripting API"
description: "Change everything from C# while the game runs."
sidebar:
  order: 4
---

Everything you see in the Inspector is accessible from C# at runtime. The namespace is ProceduralUIPro. Add it at the top of your script:

```csharp
using ProceduralUIPro;
```

## Getting Started with Code

Grab a reference to the UIShape component like any other Unity component:

```csharp
// From the same GameObject
UIShape shape = GetComponent<UIShape>();

// From a child or reference
[SerializeField] UIShape myButton;
```

After changing any property, call MarkDirty() to trigger a mesh rebuild on the next frame. The convenience setters (FillColor, CornerRadius) do this automatically.

## Changing Shapes and Colors

### Switch Shape Type

```csharp
shape.ShapeType = ShapeType.Star;
shape.ShapeData.starPoints = 6;
shape.ShapeData.starInnerRadius = 0.4f;
shape.MarkDirty(DirtyFlags.Mesh);
```

### Set Fill Color (Quick Way)

```csharp
// Convenience property — auto-marks dirty
shape.FillColor = Color.red;
```

### Set Fill Color (Full Control)

```csharp
shape.FillData.fillType = FillType.Solid;
shape.FillData.color = new Color(0.2f, 0.6f, 1.0f);
shape.FillData.opacity = 0.8f;
shape.SetFillDirty();
```

### Gradient Fill

```csharp
shape.FillData.fillType = FillType.Gradient;
shape.FillData.gradientType = GradientType.Linear;
shape.FillData.gradientAngle = 45f;

var gradient = new Gradient();
gradient.SetKeys(
    new[] {
        new GradientColorKey(Color.blue, 0f),
        new GradientColorKey(Color.cyan, 1f)
    },
    new[] {
        new GradientAlphaKey(1f, 0f),
        new GradientAlphaKey(1f, 1f)
    }
);
shape.FillData.gradient = gradient;
shape.SetFillDirty();
```

### Corner Radius

```csharp
// Uniform corners
shape.CornerRadius = 20f;

// Per-corner (like CSS border-radius)
shape.ShapeData.perCornerRadius = true;
shape.ShapeData.cornerRadiusTL = 30f;  // top-left
shape.ShapeData.cornerRadiusTR = 30f;  // top-right
shape.ShapeData.cornerRadiusBL = 0f;   // bottom-left
shape.ShapeData.cornerRadiusBR = 0f;   // bottom-right
shape.MarkDirty(DirtyFlags.Mesh);
```

### Health/Progress Bars

```csharp
// Animate a health bar
shape.ShapeType = ShapeType.HealthBar;
shape.ShapeData.barFillAmount = currentHP / maxHP;
shape.MarkDirty(DirtyFlags.Mesh);
```

## Controlling Effects

### Enable Glow

```csharp
shape.EffectData.glow.enabled = true;
shape.EffectData.glow.color = Color.yellow;
shape.EffectData.glow.spread = 15f;
shape.EffectData.glow.blur = 8f;
shape.EffectData.glow.intensity = 1.5f;
shape.SetEffectsDirty();
```

### Drop Shadow

```csharp
shape.EffectData.shadow.enabled = true;
shape.EffectData.shadow.color = new Color(0, 0, 0, 0.5f);
shape.EffectData.shadow.angle = 315f;    // bottom-right
shape.EffectData.shadow.distance = 6f;
shape.EffectData.shadow.blur = 8f;
shape.SetEffectsDirty();

// Or use a preset:
shape.EffectData.shadow.preset = ShadowPreset.OuterOffsetDiagonal;
shape.EffectData.shadow.ApplyPreset();
shape.SetEffectsDirty();
```

### Inner Shadow

```csharp
shape.EffectData.shadow.enabled = true;
shape.EffectData.shadow.innerShadow = true;
shape.EffectData.shadow.preset = ShadowPreset.InnerOffsetDiagonal;
shape.EffectData.shadow.ApplyPreset();
shape.SetEffectsDirty();
```

### Bevel (3D Relief)

```csharp
shape.EffectData.bevel.enabled = true;
shape.EffectData.bevel.preset = BevelPreset.SoftRound;
shape.EffectData.bevel.ApplyPreset();
shape.EffectData.bevel.lightDirection = 135f;
shape.SetEffectsDirty();
```

### Blur

```csharp
shape.EffectData.blur.enabled = true;
shape.EffectData.blur.blurType = BlurType.Gaussian;
shape.EffectData.blur.radius = 10f;
shape.SetEffectsDirty();
```

### 3D Rotation

```csharp
shape.EffectData.rotation3D.enabled = true;
shape.EffectData.rotation3D.rotationX = 15f;
shape.EffectData.rotation3D.rotationY = -10f;
shape.EffectData.rotation3D.perspective = 0.4f;
shape.SetEffectsDirty();
```

### Masking

```csharp
// Soft edge fade
shape.EffectData.maskType = MaskType.SoftMask;
shape.EffectData.softMaskWidth = 30f;
shape.SetEffectsDirty();

// Directional fade (great for reveals)
shape.EffectData.maskType = MaskType.GradientMask;
shape.EffectData.gradientMaskAngle = 90f;  // fade from bottom to top
shape.SetEffectsDirty();
```

### Outline

```csharp
shape.OutlineData.enabled = true;
shape.OutlineData.width = 3f;
shape.OutlineData.color = Color.white;
shape.OutlineData.strokeType = StrokeType.Dashed;
shape.OutlineData.dashLength = 10f;
shape.OutlineData.gapLength = 5f;
shape.OutlineData.capType = CapType.Round;
shape.OutlineData.joinType = JoinType.Round;
shape.SetOutlineDirty();
```

### Animated Stroke Reveal

```csharp
// Draw the outline progressively over 2 seconds
shape.OutlineData.enabled = true;
shape.OutlineData.animateStroke = true;

IEnumerator RevealStroke()
{
    float duration = 2f;
    float elapsed = 0f;
    while (elapsed < duration)
    {
        elapsed += Time.deltaTime;
        shape.OutlineData.strokeProgress = elapsed / duration;
        shape.SetOutlineDirty();
        yield return null;
    }
}
```

## Playing Animations

### One-Shot Animation

```csharp
shape.AnimationData.preset = AnimationPresetType.Pop;
shape.AnimationData.duration = 0.3f;
shape.AnimationData.loop = false;
shape.PlayAnimation();
```

### Looping Animation

```csharp
shape.AnimationData.preset = AnimationPresetType.Heartbeat;
shape.AnimationData.duration = 1f;
shape.AnimationData.speed = 1.2f;
shape.AnimationData.loop = true;
shape.PlayAnimation();

// Later, when done:
shape.StopAnimation();
```

### Loading Spinner

```csharp
shape.ShapeType = ShapeType.Arc;
shape.ShapeData.arcStartAngle = 0f;
shape.ShapeData.arcEndAngle = 270f;
shape.FillColor = Color.cyan;

shape.AnimationData.preset = AnimationPresetType.Spinner;
shape.AnimationData.speed = 2f;
shape.AnimationData.loop = true;
shape.PlayAnimation();
```

### Custom Easing Curve

```csharp
shape.AnimationData.curve = AnimationCurve.EaseInOut(0, 0, 1, 1);
// Or create a bouncy overshoot:
var keys = new Keyframe[] {
    new Keyframe(0f, 0f),
    new Keyframe(0.6f, 1.1f),
    new Keyframe(0.8f, 0.95f),
    new Keyframe(1f, 1f)
};
shape.AnimationData.curve = new AnimationCurve(keys);
```

### Circular Fill Animation (Cooldown / Radial Wipe)

```csharp
// Perfect for ability cooldowns
shape.ShapeType = ShapeType.PieShape;
shape.AnimationData.preset = AnimationPresetType.CircularFill;
shape.AnimationData.duration = 5f;  // 5-second cooldown
shape.AnimationData.loop = false;
shape.PlayAnimation();
```

## Style Presets

Style presets are ScriptableObject assets that store a complete snapshot of shape settings. Use them to maintain consistent looks across your project, or to swap themes at runtime.

### Create a Preset in the Editor

Right-click in the Project window > Create > Procedural UI Pro > Style Preset. Then design your shape in the Inspector and click "Capture" in the preset asset to save it.

### Apply a Preset at Runtime

```csharp
// Load from Resources folder
UIStylePreset preset = Resources.Load<UIStylePreset>("Styles/DangerButton");
shape.ApplyPreset(preset);

// Or reference it directly
[SerializeField] UIStylePreset hoverStyle;
[SerializeField] UIStylePreset normalStyle;

public void OnPointerEnter() => shape.ApplyPreset(hoverStyle);
public void OnPointerExit() => shape.ApplyPreset(normalStyle);
```

### Save a Preset from Code (Editor Only)

```csharp
#if UNITY_EDITOR
var preset = ScriptableObject.CreateInstance<UIStylePreset>();
preset.CaptureFrom(shape);
UnityEditor.AssetDatabase.CreateAsset(preset, "Assets/Presets/MyStyle.asset");
UnityEditor.AssetDatabase.SaveAssets();
#endif
```

## Custom Shape Generators

You can extend Procedural UI Pro with your own shape types. Implement the IShapeGenerator interface and tag your class with the ShapeGeneratorAttribute to register it automatically.

```csharp
using UnityEngine;
using UnityEngine.UI;
using ProceduralUIPro;

[ShapeGenerator(ShapeType.CustomPolygon)]
public class MyCustomShape : IShapeGenerator
{
    public void GenerateMesh(VertexHelper vh, Rect rect, UIShapeData data)
    {
        // Don't call vh.Clear() — the pipeline handles that.
        // Build your mesh using vh.AddVert() and vh.AddTriangle().

        Vector2 center = rect.center;
        float w = rect.width * 0.5f;
        float h = rect.height * 0.5f;

        // Example: simple diamond
        vh.AddVert(new Vector3(center.x, rect.yMax), Color.white, Vector2.zero);
        vh.AddVert(new Vector3(rect.xMax, center.y), Color.white, Vector2.zero);
        vh.AddVert(new Vector3(center.x, rect.yMin), Color.white, Vector2.zero);
        vh.AddVert(new Vector3(rect.xMin, center.y), Color.white, Vector2.zero);

        vh.AddTriangle(0, 1, 2);
        vh.AddTriangle(0, 2, 3);
    }
}
```

:::note
Your generator class must be stateless — the factory caches a single instance and reuses it across all shapes of that type. All per-shape configuration should come from UIShapeData fields.
:::

## Full API Quick Reference

All public members on the UIShape class at a glance:

| Member | Type | Access | Description |
| --- | --- | --- | --- |
| ShapeType | ShapeType | get / set | Current shape. Setting it auto-marks dirty. |
| ShapeData | UIShapeData | get | All geometry parameters (radius, segments, etc.) |
| FillData | FillData | get | Fill settings (type, color, gradient, texture, pattern) |
| OutlineData | OutlineData | get | Outline settings (stroke, width, caps, joins) |
| EffectData | EffectData | get | All effects (glow, shadow, bevel, blur, 3D, mask) |
| AnimationData | UIAnimationData | get | Animation preset and timing settings |
| StylePreset | UIStylePreset | get | Currently linked style preset asset |
| FillColor | Color | get / set | Shortcut for FillData.color + auto dirty |
| CornerRadius | float | get / set | Shortcut for ShapeData.cornerRadius + auto dirty |
| PlayAnimation() | void | method | Starts animation (adds Animator if needed) |
| StopAnimation() | void | method | Stops animation, restores original state |
| ApplyPreset(preset) | void | method | Applies a UIStylePreset to this shape |
| MarkDirty(flags) | void | method | Triggers rebuild for specified systems |
| SetFillDirty() | void | method | Marks fill + mesh for rebuild |
| SetOutlineDirty() | void | method | Marks outline + mesh for rebuild |
| SetEffectsDirty() | void | method | Marks effects + mesh for rebuild |
| GetMeshStats() | (int, int) | method | Returns (vertex count, triangle count) |

### Dirty Flags

```csharp
DirtyFlags.Mesh       // Shape geometry changed
DirtyFlags.Fill       // Fill color, gradient, or texture changed
DirtyFlags.Outline    // Outline properties changed
DirtyFlags.Effects    // Any effect toggled or adjusted
DirtyFlags.Animation  // Animation settings changed
DirtyFlags.All        // Everything
```
