---
title: "Items"
description: "Pickups and things to carry."
sidebar:
  order: 21
---

Step by step: [Items and inventory](../../guides/items-and-inventory/).

## Rigonix Item

![Rigonix Item](../../../../assets/docs/third-person-controller/item.webp)

### Identity

| Field | Default | What it does |
| --- | --- | --- |
| **Item Name** | New Item | Name of the item. `HasItem` and `GetItem` look for this name. |
| **Description** | Empty | Text of the prompt when the player is close. |
| **Icon** | Empty | Picture in the inventory. |

### World Display

| Field | Default | What it does |
| --- | --- | --- |
| **Item Mesh** | Empty | The visible part. |
| **Rotate Object** | Off | Turns the visible part, so that it is easy to find. |
| **Rotation Speed** | 0, 5, 0 | How it turns, in degrees per frame for each axis. |

### Category

| Field | Default | What it does |
| --- | --- | --- |
| **Category** | Stat | **Stat** and **Ability** are used at once. **Inventory** is kept. |

### Pickup Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Pickup Mode** | Instant | **Instant** or **Animated** with a pick up animation. |
| **Interact Radius** | 1.5 | How close the player has to be, in metres. |
| **Pickup Sound** | Empty | Sound of picking it up. |

*Reserved, no effect in this version: Interact Key.*

### Pickup Animation

| Field | Default | What it does |
| --- | --- | --- |
| **Pickup Animation Trigger** | PickUp | Animated: the trigger of the animator that starts the pick up animation. |
| **Pickup Animation Delay** | 0.6 | Animated: seconds until the item is taken. |

### Stat Effect

| Field | Default | What it does |
| --- | --- | --- |
| **Stat Type** | Health | **Health**, **Stamina** or **Money**. The others only write a line into the Console, so that you can add your own. |
| **Stat Amount** | 25 | Health and stamina are **set to** this value. Money is added. |
| **Infinite** | Off | Stamina: it never runs out again. |

*Reserved, no effect in this version: Is Stat Over Time, Stat Duration.*

### Ability Effect

| Field | Default | What it does |
| --- | --- | --- |
| **Ability Type** | Speed Boost | Which ability it is. The item only reports it in the Console. Write your own effect, see [Items](../../guides/items-and-inventory/#an-item-with-your-own-effect). |

*Reserved, no effect in this version: Ability Duration, Ability Magnitude, Ability Cooldown, Custom Ability Key.*

## Rigonix Inventory Item

Has all fields from above and these:

### Stacking

| Field | Default | What it does |
| --- | --- | --- |
| **Is Stackable** | On | Several of the same item share one slot. |
| **Max Stack Size** | 5 | How many fit into one slot. |

### Equip Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Is Equippable** | Off | On = it can be taken in the hand, like a flashlight. Off = it is only carried, like a key. |
| **Supports Aiming** | Off | Shows the aim button on mobile while this item is in the hand. |
| **Item To Equipped** | Empty | A script on the item that reacts to drawing and putting away, for example the flashlight. |

*Reserved, no effect in this version: Hand Side.*

### Equipped Attach Point

| Field | Default | What it does |
| --- | --- | --- |
| **Equipped Attach Point** | RightHand | Name of the equip point it goes to when it is in the hand. |
| **Equipped Position Offset** | 0, 0, 0 | Moves it in the hand. |
| **Equipped Rotation Offset** | 0, 0, 0 | Turns it in the hand. |

### Holster

| Field | Default | What it does |
| --- | --- | --- |
| **Holstered Attach Point** | Waist | Name of the equip point it goes to when it is put away. |
| **Visible When Holstered** | On | Off = nobody sees it while it is not in the hand. |
| **Holstered Position Offset** | 0, 0, 0 | Moves it at the holster. |
| **Holstered Rotation Offset** | 0, 0, 0 | Turns it at the holster. |
| **Show When Carried** | Off | Shows the item on the body as soon as it is in the inventory, also when it was never in the hand. |

### Draw And Put Away

| Field | Default | What it does |
| --- | --- | --- |
| **Draw Delay** | 0 | Seconds between the start of the draw and the moment the item is in the hand. Set it to the frame of the animation where the hand closes around the item. 0 = at once. |
| **Holster Delay** | 0 | Seconds until the item goes back to the holster when it is put away. |
| **Draw Recovery** | 0 | Seconds the rest of the draw needs. No other item can be taken during that time. |

### Quick Pickup

| Field | Default | What it does |
| --- | --- | --- |
| **Auto Equip On Pickup** | Off | It goes into the hand as soon as it is picked up. |

### Equip Animation

| Field | Default | What it does |
| --- | --- | --- |
| **Equip Anim Mode** | Trigger Only | **None**, **Trigger Only** (starts an animation) or **Layer Weight** (switches a layer on). |
| **Equip Trigger** | Empty | Animator trigger on the character when this item is drawn. |
| **Unequip Trigger** | Empty | Animator trigger on the character when this item is put away. |
| **Use Trigger** | Empty | Animator trigger on the character when this item is used (drink, bandage etc). |

### Animator Layer

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Anim Layer Index** | -1 |  | Animator layer index to drive when this item is equipped. -1 = none. |
| **Anim Layer Weight** | 1 | 0 to 1 | Weight applied to that layer when equipped. |

### Use Behaviour

| Field | Default | What it does |
| --- | --- | --- |
| **Use Mode** | Animated | **Instant** or **Animated**: the effect waits for the animation. |
| **Use Delay** | 0.8 | Animated: seconds until the effect. |
| **Consume On Use** | On | One of them is gone after each use. |

### On-Use Stat Effect

| Field | Default | What it does |
| --- | --- | --- |
| **Applies Stat On Use** | Off | Using it changes health or stamina. |
| **Use Stat Type** | Health | What changes when it is used. |
| **Use Stat Amount** | 0 | Health and stamina are **set to** this value. |

### Hand IK Weights


*Reserved, no effect in this version: Left Hand IK Weight, Right Hand IK Weight.*

## Flashlight

An example of an item for the hand. While aiming the light follows the camera.

| Field | Default | What it does |
| --- | --- | --- |
| **Light Source** | Empty | The light. |
| **Toggle Sound** | Empty | Click of the switch. |
| **Is Equipped** | Off | Shows if it is in the hand. |
| **Max Distance** | 15 | How far the point lies it is aimed at. |
| **Aim Smooth Speed** | 5 | How quickly the hand follows the aim. |
| **Hand Bone** | Empty | Bone of the hand. |
| **Hand Smooth Speed** | 10 | How quickly the hand turns. |
| **Layer Mask** | Everything | What the light can be aimed at. |

*Reserved, no effect in this version: Item Animation Id, Hand Aim Strength.*
