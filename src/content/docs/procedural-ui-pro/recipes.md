---
title: "Common Recipes"
description: "Ready scripts for buttons, cards, cooldowns and themes."
sidebar:
  order: 6
---

## Neon Button

```csharp
var shape = GetComponent<UIShape>();
shape.ShapeType = ShapeType.RoundedRectangle;
shape.CornerRadius = 12f;
shape.FillData.fillType = FillType.Solid;
shape.FillData.color = new Color(0.1f, 0.1f, 0.15f);  // dark background
shape.FillData.useHDR = true;

shape.OutlineData.enabled = true;
shape.OutlineData.width = 2f;
shape.OutlineData.color = new Color(0f, 2f, 1f);  // HDR cyan
shape.OutlineData.useHDR = true;

shape.EffectData.glow.enabled = true;
shape.EffectData.glow.color = new Color(0f, 1f, 0.8f);
shape.EffectData.glow.spread = 20f;
shape.EffectData.glow.blur = 12f;
shape.EffectData.glow.intensity = 2f;

shape.MarkDirty(DirtyFlags.All);
```

## Neumorphic Card

```csharp
shape.ShapeType = ShapeType.RoundedRectangle;
shape.CornerRadius = 24f;
shape.FillColor = new Color(0.9f, 0.91f, 0.93f);  // light gray

// Light shadow (top-left highlight)
shape.EffectData.shadow.enabled = true;
shape.EffectData.shadow.color = new Color(1f, 1f, 1f, 0.7f);
shape.EffectData.shadow.angle = 135f;
shape.EffectData.shadow.distance = 6f;
shape.EffectData.shadow.blur = 10f;

// Add bevel for the raised surface feel
shape.EffectData.bevel.enabled = true;
shape.EffectData.bevel.preset = BevelPreset.SoftRound;
shape.EffectData.bevel.ApplyPreset();

shape.MarkDirty(DirtyFlags.All);
```

## Chat Bubble with Animated Reveal

```csharp
shape.ShapeType = ShapeType.DialogBubble;
shape.ShapeData.bubbleTailSize = 14f;
shape.ShapeData.bubbleTailPosition = 0.15f;
shape.FillColor = new Color(0.22f, 0.65f, 1f);  // messenger blue

shape.AnimationData.preset = AnimationPresetType.Pop;
shape.AnimationData.duration = 0.25f;
shape.PlayAnimation();
```

## Ability Cooldown Ring

```csharp
shape.ShapeType = ShapeType.Ring;
shape.ShapeData.ringInnerRadius = 0.75f;
shape.FillColor = Color.gray;

// Animate fill amount over cooldown duration
IEnumerator RunCooldown(float duration)
{
    shape.ShapeType = ShapeType.PieShape;
    float t = 0;
    while (t < duration)
    {
        t += Time.deltaTime;
        shape.ShapeData.pieFill = t / duration;
        shape.MarkDirty(DirtyFlags.Mesh);
        yield return null;
    }
}
```

## Gradient Badge with Outline

```csharp
shape.ShapeType = ShapeType.Badge;
shape.FillData.fillType = FillType.Gradient;
shape.FillData.gradientType = GradientType.Linear;
shape.FillData.gradientAngle = 135f;

shape.OutlineData.enabled = true;
shape.OutlineData.width = 2f;
shape.OutlineData.color = Color.white;
shape.OutlineData.strokeType = StrokeType.Solid;

shape.MarkDirty(DirtyFlags.All);
```

## Theme Switcher with Presets

```csharp
[SerializeField] UIStylePreset lightTheme;
[SerializeField] UIStylePreset darkTheme;
[SerializeField] UIShape[] allShapes;

public void SwitchTheme(bool isDark)
{
    var theme = isDark ? darkTheme : lightTheme;
    foreach (var shape in allShapes)
        shape.ApplyPreset(theme);
}
```
