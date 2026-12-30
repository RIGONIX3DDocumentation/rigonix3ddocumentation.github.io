---
title: "Inventory"
description: "Slots, money and places on the body."
sidebar:
  order: 16
---

<details>
<summary>See it in the inspector</summary>

![The Inventory tab](../../../../assets/docs/third-person-controller/ctrl_Inventory.webp)

</details>

### Inventory Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Max Slots** | 20 | How many different items fit in. |
| **Starting Money** | 0 | Money at the beginning. |
| **Scroll Threshold** | 0.05 | How far the mouse wheel has to turn for the next item. |
| **Use Equip Animations** | On | Off = items are in the hand at once, without an animation. |
| **Debug Log** | Off | Writes every action into the Console. Handy while setting up. |

*Only from a script in this version:* `items` (Empty list). Everything the character carries at the moment.

*Reserved, no effect in this version: Empty Hands Trigger, Use Key, Drop Key.*

### Equip Points

| Field | Default | What it does |
| --- | --- | --- |
| **New Point Target** | Right Hand | The bone for the new point. |
| **New Point Name** | Empty | Name of the new point. Empty = the name of the bone. |
| **Equip Points** | Empty list, *demo: 3 entries* | All places of the body that can hold an item. Change a name and press **Apply Names**. |

The keys are on the [Input](../input/) tab: **Use Item Key**, **Drop Item Key**, **Inventory Next** and **Inventory Prev**.

## Equip point

A place on the body that holds an item. The buttons on the tab create them for you. The component is called **Rigonix Equip Point** and has one field, **Point Name**. Items use this name.

## From a script

```csharp
var bag = controller.inventory;

if (bag.HasItem("Red Key")) { }
bag.Equip(bag.GetItem("Flashlight"));
bag.PutAway();
bag.AddMoney(50);
if (bag.SpendMoney(30)) { }
```

Step by step: [Items and inventory](../../guides/items-and-inventory/).
