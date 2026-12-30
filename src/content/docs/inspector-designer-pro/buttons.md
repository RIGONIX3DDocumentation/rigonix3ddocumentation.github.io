---
title: "Custom Buttons"
description: "Buttons that call your methods."
sidebar:
  order: 6
---

Add clickable buttons to your inspector that invoke public methods on your MonoBehaviour at edit time. Useful for editor utilities like "Reset Values", "Generate Data", "Randomize", etc.

![Creating Custom Button With Right Click Context Menu](../../../assets/docs/inspector-designer-pro/40.png)

## Button Properties

| Property | Description |
| --- | --- |
| Button Label | The text displayed on the button |
| Method Name | The name of a public method on the MonoBehaviour to call |
| Background Color | Button background color |
| Text Color | Button text color |
| Outline Color | Border/outline color |
| Outline Width | Border thickness in pixels |
| Corner Radius | Rounded corner radius in pixels (0 = sharp corners) |
| Width | Button width in pixels (0 = full width) |
| Height | Button height in pixels |
| Font Size | Font size of the button label |
| Bold | Bold toggle for the label |
| Position | Insert before a specific field, or leave empty for bottom of inspector |

![Button configuration in the Designer Window](../../../assets/docs/inspector-designer-pro/41.png)

:::tip
The method must be public and take no parameters. It is called using reflection at edit time.
:::
