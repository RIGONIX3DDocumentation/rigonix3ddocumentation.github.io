---
title: "Getting Started"
description: "Install the tool and design your first inspector."
sidebar:
  order: 1
---

## Installation

### From the Unity Asset Store

1. Open Unity and go to Window > Package Manager.
2. Click My Assets and find Inspector Designer Pro.
3. Click Download, then Import.
4. Accept all files in the import dialog and click Import.

### Verifying Installation

After importing, verify the installation:

- **Go to Window menu**: you should see Inspector Designer Pro listed.
- **Select any GameObject with a MonoBehaviour**: right-click any field in the inspector. You should see the Inspector Designer Pro context menu.
- Check that the folder Assets/Inspector Designer Pro/Editor exists.

![The Window menu showing Inspector Designer Pro entry](../../../assets/docs/inspector-designer-pro/03.png)

:::note
Inspector Designer Pro is editor-only. It will not appear in builds or affect runtime performance in any way.
:::

## Quick Start

Let's customize a component inspector in under 60 seconds.

### Step 1: Select a GameObject

Select any GameObject in your scene that has a MonoBehaviour component with serialized fields.

![A default Unity inspector showing a MonoBehaviour with several fields](../../../assets/docs/inspector-designer-pro/04.png)

### Step 2: Right-Click a Field

Right-click on any field label in the inspector. The Inspector Designer Pro context menu appears with all available options.

![The right-click context menu showing all available options](../../../assets/docs/inspector-designer-pro/05.png)

### Step 3: Make Changes

Try any of these quick actions:

- Click Style to give the field a custom style, like bold, italic, font color or font size.
- Click Open Mini Popup for a compact settings panel.

![The inspector after changing font color, size, style, and highlighting](../../../assets/docs/inspector-designer-pro/06.png)

### Step 4: Changes Save Automatically

Every change is automatically saved to a ScriptableObject profile asset in your project. The profile is created the first time you customize any field on that MonoBehaviour type. You can find profiles in your project using the Search bar — they are named after the target component type.

:::tip
All changes support full Undo (Ctrl+Z). Don't worry about experimenting — you can always undo.
:::
