---
title: "Quick Wins"
description: "Safe improvements with one click."
sidebar:
  order: 3
---

Quick Wins are automatically identified safe improvements that can be applied in a single click without any risk of breaking your project.

![Quick Wins tab showing 54 safe improvements with Apply All button](../../../assets/docs/smart-project-optimizer/04.png)

![Quick Wins tab showing 54 safe improvements with Apply All button](../../../assets/docs/smart-project-optimizer/05.png)

## What Qualifies as a Quick Win

- Disabling texture Read/Write where it is not needed.
- Removing empty Update, LateUpdate, or FixedUpdate methods.
- Enabling recommended texture compression on uncompressed textures.
- Setting long audio clips to Streaming or CompressedInMemory load type.
- Forcing mono on short SFX clips.
- Removing Missing Script components from prefabs and scenes.
- Disabling Development Build flag in Build Settings.

## What Is Never a Quick Win

- Destructive asset deletion.
- Scene lighting changes that alter visual output.
- Code rewrites or structural refactoring.
- Any change that cannot be reversed or previewed.

If Auto Backup Before Fix is enabled in Settings, a timestamped snapshot is saved before any Quick Win batch is applied.

## Applying Quick Wins

1. Navigate to the Quick Wins tab.
2. Review the list of identified safe improvements.
3. Click Apply All to apply every item, or click Apply next to individual rows.
4. Applied items are marked with a green checkmark.
