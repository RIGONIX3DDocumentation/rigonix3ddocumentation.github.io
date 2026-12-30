---
title: "Field Types"
description: "Sliders, knobs, progress bars and more."
sidebar:
  order: 4
---

Inspector Designer Pro provides 12 field type overrides that change how a property renders in the inspector. Each override is designed for specific property types — the UI automatically filters to show only compatible options.

## Slider

Converts a numeric field (int or float) into a horizontal slider with min/max range. Fully stylable with custom colors for the fill bar, background track, and drag thumb.

- **Min Value**: The minimum value of the slider range
- **Max Value**: The maximum value of the slider range
- **Fill Color**: Color of the filled portion of the slider
- **Track Color**: Background color of the slider track
- **Thumb Color**: Color of the draggable handle

![A float field displayed as a styled slider with custom fill and thumb colors](../../../assets/docs/inspector-designer-pro/22.png)

## Min-Max Slider

A dual-handle range slider for selecting a range between two values. Useful for random ranges (e.g., spawn delay between 0.5 and 2.0 seconds).

- **Lower / Upper**: The current selected range
- **Limit**: The maximum allowed range

![A min-max slider showing a selected range](../../../assets/docs/inspector-designer-pro/23.png)

## Progress Bar

Displays a numeric value as a visual progress bar. Read-only display ideal for health, mana, loading progress, or any 0-to-max value.

- **Bar Color**: Fill color of the progress bar
- **Background Color**: Track color behind the bar
- **Label Format**: Printf-style format string (default: "{0:P0}" for percentage)

![A health value displayed as a green progress bar with percentage label](../../../assets/docs/inspector-designer-pro/24.png)

## Knob

A rotary dial control for numeric values. Provides an intuitive, compact way to adjust values by rotating.

![A knob control for adjusting a rotation angle value](../../../assets/docs/inspector-designer-pro/25.png)

## Percentage Field

Displays a float value (0.0 to 1.0) as a percentage (0% to 100%). The underlying value stays as a float for code use, but appears as a percentage in the inspector.

![A float field displayed as a percentage](../../../assets/docs/inspector-designer-pro/26.png)

## Toggle Button

Replaces the default checkbox with a stylized on/off toggle switch button. Provides a cleaner, more visible boolean toggle.

![A boolean field displayed as a toggle button](../../../assets/docs/inspector-designer-pro/27.png)

## Dropdown

A styled enum popup with custom background and text colors. When you change the background color, Inspector Designer Pro automatically draws a custom dropdown arrow triangle to ensure it remains visible regardless of color choice.

![An enum field with custom dark blue dropdown background and white text](../../../assets/docs/inspector-designer-pro/28.png)

## Button Tabs

Converts an enum or integer into a toolbar-style tab selector. Each option appears as a clickable tab button instead of a dropdown. Fully stylable with active/inactive colors for both background and text.

- **Active Background Color**: Background of the selected tab
- **Inactive Background Color**: Background of unselected tabs
- **Active Text Color**: Text color of the selected tab
- **Inactive Text Color**: Text color of unselected tabs
- **Custom Labels**: Override the display text for each tab option

![Screenshot](../../../assets/docs/inspector-designer-pro/29.png)

## Image Preview

Displays a Texture2D or Sprite field as an inline image preview below the object field. The preview height is adjustable.

- **Preview Height**: Height in pixels for the image preview area

![A sprite field with inline image preview showing the texture](../../../assets/docs/inspector-designer-pro/30.png)
