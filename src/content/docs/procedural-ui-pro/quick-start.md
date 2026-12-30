---
title: "Quick Start"
description: "Your first shape in five minutes."
sidebar:
  order: 1
---

## Step 1 — Add the Component

Right-click in your Hierarchy inside a Canvas, then go to UI > Procedural UI Pro > UI Shape. This creates a new GameObject with the UIShape component already attached.

![Screenshot](../../../assets/docs/procedural-ui-pro/01.png)

Alternatively, select any existing RectTransform and use Add Component > UI > Procedural UI Pro > UI Shape.

![Screenshot](../../../assets/docs/procedural-ui-pro/02.png)

## Step 2 — Pick a Shape

In the Inspector, open the Shape dropdown and choose one of the 56 built-in shapes. The preview updates immediately in the Scene view. Each shape type reveals its own set of parameters below the dropdown — corner radius for rectangles, point count for stars, tail size for speech bubbles, and so on.

![Screenshot](../../../assets/docs/procedural-ui-pro/03.png)

## Step 3 — Style It

Expand the Fill section to pick a color, gradient, or texture. Toggle on the Outline to add a border. Flip on Glow or Shadow in the Effects section. Everything is live — tweak sliders and watch the shape update in real time.

## Step 4 — Animate (Optional)

Open the Animation section and pick a preset like Pop, Bounce, or Heartbeat. Check "Play On Enable" and the shape will animate as soon as it appears. Or trigger it from code with shape.PlayAnimation().

:::tip
Hold Alt while dragging a slider to get finer control. Right-click any color field to copy/paste hex values.
:::

![Screenshot](../../../assets/docs/procedural-ui-pro/04.png)
