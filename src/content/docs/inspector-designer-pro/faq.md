---
title: "FAQ and Troubleshooting"
description: "Questions and answers."
sidebar:
  order: 10
---

## I customized my inspector but changes don't appear.

Make sure you have a GameObject selected with the MonoBehaviour component that matches the profile. Changes are type-specific — they apply to all instances of that MonoBehaviour type, not just one GameObject.

## Can I use this alongside existing custom editors?

Inspector Designer Pro registers its own custom editor for MonoBehaviour types that have profiles. If you already have a custom Editor class for a specific type, both may conflict. Remove or disable the custom Editor class to use Inspector Designer Pro for that type.

## Will this affect my builds?

No. The entire package is editor-only. It is excluded from all builds automatically through Assembly Definition platform settings. There is zero risk of build failures.

## How do I reset a field to default?

Use Ctrl+Z to undo recent changes. To fully reset a field, delete the profile asset from your project (it will be recreated fresh the next time you customize a field).

## Which field types can I use with which properties?

The UI automatically shows only compatible field types for each property. For example:

- int/float: Slider, Knob, ProgressBar, PercentageField, ButtonTabs, Dropdown
- bool: ToggleButton
- Enum: Dropdown, ButtonTabs
- string: Default only
- Texture2D/Sprite: ImagePreview
- AnimationCurve: CurveEditor
- Arrays/Lists: ReorderableList

## Can I export/share profiles between projects?

Yes. Profile assets are standard .asset files. Copy them between projects, making sure to also copy the .meta files.

## Does this work in Unity 2020?

We recommend Unity 2021.3 LTS or later for the best experience. Older versions may work but are not officially supported.
