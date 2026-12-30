---
title: "Mini Popup and Full Editor"
description: "The two popups for a single field."
sidebar:
  order: 2
---

## Mini Property Popup

The Mini Property Popup is a compact, single-click settings panel. Right-click (then choose Designer Pro > Edit Properties) on any field label to open it.

![The Mini Property Popup showing field settings](../../../assets/docs/inspector-designer-pro/07.png)

### What You Can Configure

The Mini Popup shows the most commonly used settings in a compact layout:

- **Styling**: Custom styling for the field
- **Field Type**: Override how the field renders (with smart type filtering)
- **Tab Group Membership**: Toggle checkboxes to add/remove the field from any tab group. Can also create a new tab group.
- **Foldout Group Membership**: Toggle checkboxes to add/remove the field from any foldout group. Can also create a new foldout group.
- **Pin To Top**: Pins the property at the top of the inspector.

### Foldout Styling from Mini Popup

Each foldout group row has a small "S" (Style) button. Click it to expand inline styling options for that foldout:

- Header background and text color
- Font size and bold toggle
- **Icon picker**: click to browse and select from Unity's built-in icon library
- Content area background color
- Content border color, border width, and padding

![Foldout styling expanded within the Mini Popup, showing icon picker and color fields](../../../assets/docs/inspector-designer-pro/08.png)

### Opening the Full Editor

At the bottom of the Mini Popup, click Full Editor... to open the complete Field Customization Popup with all available options.

## Full Editor Popup

The Full Editor Popup (Field Customization Popup) gives you complete control over every aspect of a field. Access it via right-click > Designer Pro > Full Editor... or the button at the bottom of the Mini Popup.

![The Full Editor Popup with all tabs visible](../../../assets/docs/inspector-designer-pro/09.png)

### Tabs in the Full Editor

The popup is organized into tabs:

#### Appearance Tab

Controls how the field looks:

- Display name and tooltip
- Font color, font size, bold, and italic toggles
- Background color
- Text alignment (Left, Center, Right)
- Icon selection from Unity built-in icons

![Appearance tab showing font color, size, bold/italic, and background color settings](../../../assets/docs/inspector-designer-pro/10.png)

#### Field Type Tab

Override the field's rendering type. The dropdown shows only compatible types based on the property's data type. When you select a type, additional configuration options appear:

- **Slider**: Min/max values and fill/track/thumb colors
- **Min-Max Slider**: Lower/upper values and range limit
- **Progress Bar**: Color, background color, and label format string
- **Knob**: Min/max values
- **Button Tabs**: Custom tab labels, active/inactive background and text colors
- **Image Preview**: Preview height in pixels
- **Dropdown**: Background and text color

![Field Type tab with Slider selected, showing min/max, fill color, track color, and thumb color](../../../assets/docs/inspector-designer-pro/11.png)

#### Conditions Tab

Set up conditional visibility — show or hide this field based on another field's value.

![Conditions tab showing field-based conditional visibility setup](../../../assets/docs/inspector-designer-pro/12.png)

#### Validation Tab

Add validation rules with custom error messages.

![Validation tab showing Range validation with min/max and error message](../../../assets/docs/inspector-designer-pro/13.png)

![Validation tab showing Range validation with min/max and error message](../../../assets/docs/inspector-designer-pro/14.png)

#### Layout Tab

Manage headers and layout elements that appear above this field. You can add headers with icons, separators, and spaces.

![Layout tab showing a header element with icon field and color settings](../../../assets/docs/inspector-designer-pro/15.png)
