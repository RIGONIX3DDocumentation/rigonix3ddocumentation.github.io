---
title: "Settings"
description: "What every setting does."
sidebar:
  order: 3
---

All settings are configured in the left panel of the editor window. The right-click context menu uses default values.

| Setting | Default | Description |
| --- | --- | --- |
| Threshold | 0.5 | Controls how aggressively the background is cut. Higher = more removal, lower = preserves more semi-transparent edges. |
| Edge Softness | 0.5 | Feathering on mask edges. 0 = hard binary cutoff, 1 = maximum softness. Only active when Smooth Edges is on. |
| Cleanup | 0.5 | Pushes semi-transparent fringe pixels toward fully transparent. Higher = stronger cleanup of edge artifacts. |
| Preserve Size | On | Output matches original texture dimensions. When off, output is 320×320 (model resolution). |
| Anti Halo | On | Premultiplies RGB by alpha to eliminate bright halos on transparent edges. |
| Smooth Edges | On | Applies a smooth curve to the mask for softer foreground-to-background transitions. |
