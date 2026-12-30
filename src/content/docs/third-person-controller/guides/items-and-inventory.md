---
title: "Items and inventory"
description: "Pickups, things to carry, equipping and money."
sidebar:
  order: 5
---

![The character picks up a flashlight from a table and holds it](../../../../assets/docs/third-person-controller/pickup.webp)

There are two kinds of items:

| Component | For |
| --- | --- |
| **Rigonix Item** | Things that work at once: health, stamina, money |
| **Rigonix Inventory Item** | Things the character keeps: keys, bandages, a flashlight |

## A health pickup

1. Create an empty object. Put your model in as a child.
2. Add **Rigonix Item** to the empty object.
3. Fill it in:

| Field | Value |
| --- | --- |
| **Description** | `Take The Medkit`, the text of the prompt |
| **Item Mesh** | Your model |
| **Category** | **Stat** |
| **Stat Type** | **Health** |
| **Stat Amount** | `100` |

:::note
Health and stamina are **set to** Stat Amount. With 100 the health is full, with 25 it is 25 afterwards. Money is added. To add health, use `controller.health.Heal(25)` in a script.
:::

The player picks it up with the interact key. A collider on the item is not needed.

## A key

1. Add **Rigonix Inventory Item** to your object.
2. Give it an **Item Name**, for example `Red Key`. Scripts look for this name.
3. Set **Category** to **Inventory**, and leave **Is Equippable** off.

Check it with `controller.inventory.HasItem("Red Key")`.

## Something for the hand

1. Add **Rigonix Inventory Item** and switch **Is Equippable** on.
2. Set **Equipped Attach Point** to `RightHand`. That is where it goes when it is in the hand.
3. Set **Holstered Attach Point** to `Holster`, or switch **Visible When Holstered** off.
4. Press Play and pick it up. Change **Equipped Position Offset** and **Equipped Rotation Offset** until it fits.
5. Copy the values, stop the game and type them in.

The mouse wheel changes between items, **E** uses the item, **G** drops it.

### More places on the body

1. Select the character and open **Inventory > Equip Points**.
2. Choose a bone in **New Point Target**, type a name such as `Back`.
3. Press the button that creates the point. Now items can use the name `Back`.

## A bandage

Take a normal inventory item and set:

| Field | Value |
| --- | --- |
| **Is Equippable** | On |
| **Applies Stat On Use** | On |
| **Use Stat Type** | **Health** |
| **Use Stat Amount** | `100` |
| **Consume On Use** | On, one is gone after each use |
| **Use Delay** | Seconds until the effect, so that it fits the animation |

## An item with your own effect

The category **Ability** only reports itself in the Console, so that you can write the effect yourself. This example makes the player faster for some seconds:

```csharp
using System.Collections;
using Rigonix;
using UnityEngine;

public class SpeedPotion : RigonixItem
{
    public float factor = 1.5f;
    public float seconds = 8f;

    protected override void OnInteract()
    {
        // The item disappears, so the player runs the timer.
        _player.StartCoroutine(Boost(_player.core.locomotion));
        _player.interactionUIManager.HidePrompt();
        Destroy(gameObject);
    }

    IEnumerator Boost(LocomotionModule move)
    {
        move.runSpeed *= factor;
        yield return new WaitForSeconds(seconds);
        move.runSpeed /= factor;
    }
}
```

## Money

Give an item the **Stat Type** **Money**, or use a script:

```csharp
controller.inventory.AddMoney(50);
if (controller.inventory.SpendMoney(30)) OpenShopDoor();   // false = not enough money
```

All fields: [Items](../../components/items/) and [Inventory](../../components/inventory/).
