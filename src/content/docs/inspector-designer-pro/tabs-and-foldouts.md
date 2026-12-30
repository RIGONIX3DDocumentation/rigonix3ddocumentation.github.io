---
title: "Tabs and Foldouts"
description: "Bring order into long inspectors."
sidebar:
  order: 5
---

## Tab Groups

Tab Groups let you organize fields into a tabbed interface. Only the fields in the currently selected tab are visible, keeping the inspector clean and navigable.

![A tab group with four tabs: Time & Weather,Lightning, Sky&Water and Visuals](../../../assets/docs/inspector-designer-pro/31.png)

### Creating a Tab Group

1. Right-click any field and choose Add to Tab Group > New Tab Group.
2. Enter a name for the group and the first tab.
3. Right-click more fields and add them to the same group under different tabs.
4. Alternatively, use the Designer Window Groups tab to create and manage everything.

![Creating a new tab group from the right-click context menu](../../../assets/docs/inspector-designer-pro/32.png)

### Tab Orientation Modes

Two layout modes for tab buttons:

#### Horizontal Tabs

Standard tabs arranged in a row across the top. Best for 2-5 tabs with text labels.

![Horizontal tab layout with text labels](../../../assets/docs/inspector-designer-pro/33.png)

#### Vertical Tabs

Sidebar-style tabs stacked vertically on the left side. Good for many tabs or longer tab names.

![Vertical tab layout as a sidebar](../../../assets/docs/inspector-designer-pro/34.png)

### Tab Styling Options

Every visual detail of tab groups is customizable:

| Property | Description |
| --- | --- |
| Tab Color | Background color of inactive tabs |
| Active Tab Color | Background color of the currently selected tab |
| Tab Text Color | Text color of inactive tab labels |
| Active Tab Text Color | Text color of the selected tab label |
| Tab Bar Background | Background color of the entire tab bar area |
| Selected Outline Color | Outline/border color around the active tab |
| Selected Outline Width | Thickness of the active tab outline in pixels |
| Tab Height | Height of tab buttons in pixels |
| Tab Font Size | Font size of tab labels |
| Content Background | Background color of the tab content area |
| Content Border Color | Border color around the content area |
| Content Border Width | Border thickness in pixels |
| Content Padding | Inner padding of the content area in pixels |
| Use Gradient | Enable gradient background for the content area |
| Gradient Start / End | Start and end colors when gradient is enabled |

![Tab styling options in the Designer Window](../../../assets/docs/inspector-designer-pro/35.png)

### Per-Tab Overrides

Each individual tab can override the group's content background with its own color or gradient. This lets you visually distinguish different tab sections.

- Per-tab content background color
- Per-tab gradient toggle with custom start and end colors
- Per-tab icon (Unity built-in icon name or custom Texture2D)

## Foldout Groups

Foldout Groups create collapsible sections in the inspector. Click the header to expand or collapse the group. Useful for organizing related fields that don't need to be visible all the time.

![Multiple foldout groups, one expanded and one collapsed](../../../assets/docs/inspector-designer-pro/36.png)

### Creating a Foldout Group

1. Right-click a field and choose Designer Pro > Layout> New Foldout Group
2. Enter a name for the foldout.
3. Add more fields to the same foldout from the context menu.

![Adding fields to a foldout group via right-click menu](../../../assets/docs/inspector-designer-pro/37.png)

### Foldout Styling

Complete visual control over both the header and content area:

#### Header Styling

- Background color
- Text color
- Font size
- Bold toggle
- **Icon**: select from Unity's built-in icon library via the icon picker popup

![Foldout headers with custom colors and icons](../../../assets/docs/inspector-designer-pro/38.png)

#### Content Area Styling

- Content background color
- Content border color
- Content border width (in pixels)
- Content padding (inner spacing in pixels)

![A foldout with styled content area: dark background, blue border, generous padding](../../../assets/docs/inspector-designer-pro/39.png)

### Additional Options

- Default expanded/collapsed state
- Column position: full width, left column, or right column (for side-by-side layouts)
