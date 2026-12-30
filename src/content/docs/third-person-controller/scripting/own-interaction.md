---
title: "Write your own interaction"
description: "For everything Universal Interactable cannot do."
sidebar:
  order: 2
---

Try [Universal Interactable](../../guides/interactions/) first. With its event it can call any function. Write your own class when the object has to decide something, for example whether the player has a key.

## The smallest one

```csharp
using Rigonix;
using UnityEngine;

public class GoldChest : RigonixInteractable
{
    public int gold = 50;

    // Press, Hold or Tap.
    public override InteractionType GetInteractionType() => InteractionType.Press;

    // Hold: seconds. Tap: number of presses. Press: 0.
    public override float GetDuration() => 0f;

    protected override void OnInteract(RigonixController player)
    {
        player.inventory.AddMoney(gold);
        interactionAvailable = false;       // only once
        UnlockPlayer(player);               // the player can move again
    }
}
```

:::caution
The player cannot move from the start of an interaction on. **Always call `UnlockPlayer(player)` at the end**, also when nothing happened.
:::

Put it on an object with a collider. The fields for the prompt, the stand point and the sound are there already.

## With a key and an animation

```csharp
using System.Collections;
using Rigonix;
using UnityEngine;

public class KeyLever : RigonixInteractable
{
    public string keyName = "Red Key";
    public WalkThroughDoor door;

    public override InteractionType GetInteractionType() => InteractionType.Press;
    public override float GetDuration() => 0f;

    // The text of the prompt may change.
    public override string GetInteractionPrompt() => door.IsOpen ? "Close The Gate" : "Open The Gate";

    protected override void OnInteract(RigonixController player) => StartCoroutine(Pull(player));

    IEnumerator Pull(RigonixController player)
    {
        if (!player.inventory.HasItem(keyName))
        {
            player.hud.SetTipsText("You need the " + keyName);
            UnlockPlayer(player);
            yield break;
        }

        player.anim.CrossFade("LeverPullDown", 0.1f);
        yield return new WaitForSeconds(0.24f);         // the hand is at the lever
        if (door.IsOpen) door.CloseByItself(); else door.OpenByItself();
        yield return new WaitForSeconds(1f);            // rest of the animation
        UnlockPlayer(player);
    }
}
```

## What you can use

| Member | What it is |
| --- | --- |
| `GetInteractionType()` | You have to write it: `Press`, `Hold` or `Tap` |
| `GetDuration()` | You have to write it: seconds to hold, or number of taps |
| `OnInteract(player)` | You have to write it: what happens. The character already stands at the stand point |
| `GetInteractionPrompt()` | You may write it: the text of the prompt |
| `UnlockPlayer(player)` | Call it at the end |
| `interactionAvailable` | Off = cannot be used |
| `promptMessage`, `standPoint`, `alignmentMode` | The fields of the inspector |
