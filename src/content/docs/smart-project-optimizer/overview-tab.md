---
title: "Overview Tab"
description: "The health score, the category cards and the estimated gains."
sidebar:
  order: 2
---

The Overview tab is the main dashboard. It is the first thing you see after a scan.

![Overview tab — full view with Health Score, category breakdown, and top issues](../../../assets/docs/smart-project-optimizer/03.png)

## Optimization Health Score

The Health Score converts the entire scan result into a single number from 0 to 100. A colour-coded status label appears below the score:

| Range | Status Label | Meaning |
| --- | --- | --- |
| 95 – 100 | Excellent | Project is in excellent health. Very few or no significant issues. |
| 85 – 94 | Great | Strong project health. Minor improvements available. |
| 70 – 84 | Good | Good overall but some areas need attention. |
| 55 – 69 | Needs Optimization | Several medium-to-high issues identified. Optimization is recommended. |
| 40 – 54 | Needs Attention | Significant issues present. Performance impact is likely. |
| 25 – 39 | Poor | Multiple critical or high issues detected. Requires immediate review. |
| 0 – 24 | Critical | Serious optimization problems across multiple categories. |

## Category Breakdown

A score card for each analysis category is shown below the main score. Each card shows the category name, score out of 100, and issue count. Cards use the same colour coding as the main score.

Categories: Textures, Audio, Code, Rendering, UI, Physics, Animation, Memory, Unused Assets, Missing Scripts and Build Settings.

## Estimated Gains

Three gain estimates are displayed based on the findings:

- **Build Size Reduction**: estimated MB saved if all auto-fixable asset issues are resolved.
- **Memory Saving**: estimated runtime memory reduction from texture and audio fixes.
- **Optimization Impact**: potential FPS improvement from rendering, physics, and code fixes.

:::caution
Estimated gains are approximate and based on heuristics. Always measure real performance on target hardware.
:::

## Top Issues

The bottom of the Overview tab lists the highest-severity open findings across all categories, ordered by severity. Each row shows the severity badge, category, and title. Findings with an available auto-fix show a Fix button inline.
