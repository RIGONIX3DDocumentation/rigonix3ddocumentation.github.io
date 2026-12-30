---
title: "Multi-Select, Search, Themes and Undo"
description: "Work faster with many fields."
sidebar:
  order: 7
---

## Marquee Multi-Select and Bulk Actions

Hold right-click and drag across multiple fields to select them all at once. Selected fields are highlighted with a blue overlay.

![Multiple fields selected with the marquee highlight](../../../assets/docs/inspector-designer-pro/42.png)

### Bulk Actions

Once multiple fields are selected, right-click to apply actions to all of them simultaneously:

- Add all selected fields to a tab group
- Add all selected fields to a foldout group
- Change field type for all selected fields
- Pin or hide all selected fields
- Apply styling (colors, font) to all selected fields

This is extremely useful when organizing a component with many fields — select 10 fields at once and add them all to a tab in one action.

![Bulk right-click menu appearing for multiple selected fields](../../../assets/docs/inspector-designer-pro/43.png)

:::note
Left-clicking anywhere clears the selection without accidentally toggling checkboxes or changing field values.
:::

## Search and Pinned Fields

### Search

Components with many serialized fields can be hard to navigate. The built-in search bar (when enabled) appears at the top of the inspector and filters fields by name as you type.

![Search bar filtering fields by keyword](../../../assets/docs/inspector-designer-pro/44.png)

### Pinned Fields

Pin your most important fields to always appear at the top of the inspector, regardless of grouping or ordering. Pinned fields stay visible even when other fields are hidden by search or tab selection.

Pin a field via right-click > Pin to Top.

![Pinned fields showing at the top of the inspector above grouped content](../../../assets/docs/inspector-designer-pro/45.png)

## Preset Themes

7 professionally designed themes are included. Apply any preset with one click from the Designer Window or right-click menu, then customize further.

| Preset | Style |
| --- | --- |
| Minimal | Clean, neutral grays. Small fonts. No visual clutter. |
| AAA Dark | Deep blue tones on dark backgrounds. Professional studio look. |
| Designer Friendly | Purple accent colors. Large fonts. Generous spacing. |
| Technical | Green-on-dark terminal aesthetic. Compact and data-dense. |
| Mobile UI | Bright blue accents. Large touch-friendly sizing. High contrast. |
| Modern Pro | Subtle blue accents on dark gray. Clean and contemporary. |
| RPG Style | Warm gold and brown tones. Fantasy/medieval theme. |

Each preset configures: global background/font colors, tab group colors (active, inactive, bar, outline, content), foldout header and text colors, and layout element styling.

![Screenshot](../../../assets/docs/inspector-designer-pro/46.png)

:::tip
Presets are a starting point. After applying one, customize individual fields, groups, and colors to match your project's style.
:::

## Undo Support

Every modification you make through Inspector Designer Pro is fully undoable with Ctrl+Z (Windows) or Cmd+Z (Mac).

Over 80 individual undo recording points cover every possible action:

- Changing field display names, tooltips, colors, fonts, bold, italic
- Changing field types and type-specific settings (slider ranges, progress bar colors, etc.)
- Adding/removing fields from tab groups and foldout groups
- Creating, renaming, or deleting groups
- Reordering fields within groups
- Adding/removing layout elements (headers, separators, spaces)
- Adding/removing custom buttons
- Changing global styling
- Applying presets
- Pinning, hiding, and setting read-only state
- Changing validation rules and conditions
- Renaming tabs, foldouts, and headers via right-click

:::note
Undo uses Unity's built-in Undo.RecordObject system, so it integrates seamlessly with Unity's Edit > Undo menu and history.
:::
