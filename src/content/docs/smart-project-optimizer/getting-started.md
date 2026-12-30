---
title: "Getting Started"
description: "Install the tool and run your first scan."
sidebar:
  order: 1
---

## Installation

### Requirements

| Requirement | Details |
| --- | --- |
| Unity Version | Unity 2020.3 LTS or newer (2021 LTS / 2022 LTS recommended) |
| Render Pipeline | Compatible with Built-in, URP, and HDRP |
| Platform | Editor only — Windows, macOS, Linux Editor supported |
| Dependencies | None — no third-party packages required |
| License | Editor-only asset — not included in builds |

### Opening the Tool

After import, open the tool from the Unity menu bar:

Tools > Smart Project Optimizer

The Smart Project Optimizer window will open. You can dock it anywhere in the Unity Editor layout like any other editor window.

![Smart Project Optimizer window — initial state before first scan](../../../assets/docs/smart-project-optimizer/01.png)

## Quick Start

Follow these five steps for your first optimization pass:

1. Open the tool via Tools > Smart Project Optimizer.
2. Click Scan Project in the top-right toolbar. The scan typically takes 5–30 seconds depending on project size.
3. Review your Optimization Health Score on the Overview tab.
4. Click Quick Wins in the toolbar. Review the list of safe improvements and click Apply All.
5. Expand individual category tabs (Textures, Code, Rendering, etc.) to review and fix deeper issues.

:::tip
Run a scan before and after making changes, then save both as Benchmark Snapshots on the Reports tab to track your progress.
:::

![Overview tab showing Health Score 72/100 with category breakdown](../../../assets/docs/smart-project-optimizer/02.png)
