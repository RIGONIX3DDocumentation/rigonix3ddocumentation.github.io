---
title: "Input"
description: "Which keys are read, and how."
sidebar:
  order: 7
---

![The Input tab](../../../../assets/docs/third-person-controller/core_Input.webp)

### Input Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Control Scheme** | Keyboard Mouse | **Keyboard Mouse** also covers gamepads. **Mobile** shows and reads the touch buttons. |
| **Input Backend** | Legacy Input Manager, *demo: New Input System* | Which input system of Unity is read. Pick the one that is active in **Project Settings > Player > Active Input Handling**. New Input System is a good choice for new projects. |
| **Input Blocked** | Off | Shows if the input is blocked at the moment. From code use `AddInputBlock` instead of this field. |
| **Lock Cursor** | On | Hides the mouse and keeps it in the window when the game starts. Off for games with a visible pointer. |

### Keyboard Bindings

| Field | Default | What it does |
| --- | --- | --- |
| **Sprint Key** | Left Shift | Hold to sprint. |
| **Crouch Key** | C | Crouch and stand up again. |
| **Prone Key** | Z | Lie down and stand up again. |
| **Roll Key** | Q | Roll. |
| **Slide Key** | T | Slide. Works best while running. |
| **Dynamic Dodge Key** | Q | Second dodge button that your own scripts can read (`dynamicDodgeTriggered`). |
| **Emote Menu Key** | B | Opens and closes the emote menu. |
| **Jump Key** | Space | Jump. |
| **Aim Key** | Mouse 1 | Hold to aim. |
| **Interact Key** | E | Uses the object in front of the character. Also picks up items. |
| **Use Item Key** | E | Uses the item in the hand. An interaction in front of the character goes first when both have the same key. |
| **Drop Item Key** | G | Drops the item in the hand. |
| **Teleport Key** | U | Short teleport forward (blink). |

### Gamepad Bindings

| Field | Default | What it does |
| --- | --- | --- |
| **Gamepad Dead Zone** | 0.15 | Stick movement smaller than this is ignored. Good: 0.1 to 0.2. Raise it when the character walks by itself with an old gamepad. |
| **Gp_Jump** | A / Cross | Jump. |
| **Gp_Sprint** | Left Stick Click | Sprint. |
| **Gp_Crouch** | B / Circle | Crouch. |
| **Gp_Prone** | D Pad Down | Prone. |
| **Gp_Roll** | RB / R1 | Roll. |
| **Gp_Slide** | LB / L1 | Slide. |
| **Gp_Dynamic Dodge** | RB / R1 | Second dodge button for your own scripts. |
| **Gp_Emote Menu** | D Pad Up | Emote menu. |
| **Gp_Interact** | X / Square | Interact. |
| **Gp_Use Item** | X / Square | Use the item in the hand. |
| **Gp_Drop Item** | Y / Triangle | Drop the item in the hand. |
| **Gp_Teleport** | Right Stick Click | Blink. |
| **Gp_Inventory Next** | D Pad Right | Next item. |
| **Gp_Inventory Prev** | D Pad Left | Previous item. |
| **Gp_Aim Axis** | 6th axis (Joysticks) | Axis of the left trigger, used for aiming. |
| **Gp_Aim Axis Threshold** | 0.5 | How far the trigger has to be pressed until the character aims. |
| **Gp_Primary Action** | RB / R1 | Main action button for your own scripts (`wasPrimaryActionPressed`). |

### New Input System

| Field | Default | What it does |
| --- | --- | --- |
| **Input Actions** | Empty, *demo: Third_Person_Controller_Input* | The input asset with all keys. The ready one is **Third_Person_Controller_Input**. Empty = a standard set of keys is made when the game starts. |

:::note
The two cards with keys only show up with the **Legacy Input Manager**. With the **New Input System** the keys are in the input asset. See [Controls](../../getting-started/controls/#change-the-keys).
:::

## Touch parts

**Mobile Camera Swipe** turns the camera:

| Field | Default | What it does |
| --- | --- | --- |
| **Sensitivity** | 1 | Speed of looking around. |
| **Invert Y** | Off | Turns up and down around. |
| **Invert X** | Off | Turns left and right around. |
| **Use Smoothing** | On | Softer camera. |
| **Smoothing** | 5 | How soft. |
| **Ignore UI Touches** | On | Fingers on buttons do not move the camera. |
| **Edge Dead Zone** | 0 | Pixels from screen edge to ignore |

**Mobile Joystick** is the stick:

| Field | Default | What it does |
| --- | --- | --- |
| **Handle Range** | 50 | How far the knob moves, in pixels. |
| **Dead Zone** | 0.1 | Small movements that are ignored. |
| **Fixed Position** | On | On = stays where it is. Off = appears where the finger touches. |
| **Background** | Empty | The ring. |
| **Handle** | Empty | The knob. |
| **Fade Speed** | 10 | How quickly it appears and disappears. |

*Reserved, no effect in this version: Canvas Group, Active Alpha, Inactive Alpha.*

## From a script

```csharp
controller.input.AddInputBlock(this);       // for example while a menu is open
controller.input.RemoveInputBlock(this);
controller.input.UnlockCursor();

if (controller.input.wasInteractPressed) { }
```

:::tip
Always use `AddInputBlock` and not the field `inputBlocked`. When two scripts block the input, the character stays blocked until both are done.
:::
