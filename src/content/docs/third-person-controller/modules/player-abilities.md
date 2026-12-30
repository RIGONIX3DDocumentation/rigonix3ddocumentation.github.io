---
title: "Player Abilities"
description: "Dodge, inventory, emotes, and teleport — the player-facing extras."
sidebar:
  order: 12
---

These four modules live on the **Controller** — they're things a *player* does. On a pure-AI character they simply don't run. Each has its own inspector tab.

## Dodge

### Inspector reference

| Field                     | Type  | Default | What it does                                                                                        |
| ------------------------- | ----- | ------- | --------------------------------------------------------------------------------------------------- |
| **Dodge Type**            | enum  | `All`   | Which dodges are enabled — `Roll`, `Slide`, `Dynamic`, or `All`. Controls which cards below appear. |
| **Standing Distance** | float | `3.2` | How far a roll from standing goes, in metres. |
| **Walking Distance** | float | `4` | The same out of a walk. |
| **Running Distance** | float | `5` | The same out of a run. |
| **Sprinting Distance** | float | `6.2` | The same out of a sprint. |
| **Roll Duration** | float | `1.4` | How long the roll lasts. |
| **Roll Cooldown** | float | `0.8` | Time before rolling again. |
| **Roll In All Directions** | bool | `true` | While strafing or aiming, the character rolls to where you press. |
| **Slide Force** | float | `9` | Speed of the slide. |
| **Slide Duration** | float | `1.07` | How long the slide lasts. |
| **Slide Cooldown** | float | `2` | Time before sliding again. |
| **Slide Get Up Time** | float | `0.3` | Seconds to get up after the slide. |
| **Slide Height** | float | `0.9` | Height of the character while sliding, in metres. |

Triggered from the `wasRollPressed` / `dynamicDodgeTriggered` input flags, so it stays device-agnostic.

## Inventory

### Inspector reference

| Field                    | Type    | Default      | What it does                                            |
| ------------------------ | ------- | ------------ | ------------------------------------------------------- |
| **Max Slots**            | int     | `20`         | Inventory capacity.                                     |
| **Starting Money**       | int     | `0`          | Money the character starts with.                        |
| **Empty Hands Trigger**  | string  | `EmptyHands` | Animator trigger played when returning to bare hands.   |
| **Scroll Threshold**     | float   | `0.05`       | Mouse-scroll magnitude needed to change slot.           |
| **Use Key**              | KeyCode | `E`          | Use equipped item.                                      |
| **Drop Key**             | KeyCode | `G`          | Drop equipped item.                                     |
| **Use Equip Animations** | bool    | `true`       | If off, items snap to hand instantly with no animation. |
| **Debug Log**            | bool    | `false`      | Verbose inventory logging.                              |

```csharp
controller.inventory.AddItem(item);
controller.inventory.RemoveItem(item);
controller.inventory.HasItem("Torch");
controller.inventory.AddMoney(50);
controller.inventory.SpendMoney(20);
controller.inventory.HasEnoughMoney(20);
```

The controller's `HasEquippedItem` reads from here, which is how aiming can be gated to "only when something's equipped."

## Emotes

### Inspector reference

**Emote List** — a list of emote entries, each with:

| Field                    | Type   | What it does                                  |
| ------------------------ | ------ | --------------------------------------------- |
| **Emote Name**           | string | Label shown on the UI.                        |
| **Animation State Name** | string | Exact Animator state to play.                 |
| **Is Looping**           | bool   | Loops until you move (dances) vs. plays once. |
| **Cross Fade Time**      | float  | Blend time into the emote.                    |

**Settings**

| Field                        | Type   | Default      | What it does                                                   |
| ---------------------------- | ------ | ------------ | -------------------------------------------------------------- |
| **Lock Movement**            | bool   | `true`       | Freeze movement while emoting.                                 |
| **Lock Camera**              | bool   | `false`      | Freeze camera while emoting.                                   |
| **Cancel On Move Input**     | bool   | `true`       | WASD cancels the emote.                                        |
| **Input Grace Period**       | float  | `0.3`        | Ignore input briefly after starting (prevents instant cancel). |
| **Default Locomotion State** | string | `Free Locomotion` | Animator state to return to when the emote stops.              |

```csharp
controller.emotes.PlayEmoteByIndex(2);
controller.emotes.IsEmoting; // true while an emote plays
```

## Teleport

### Inspector reference

| Field               | Type       | Default    | What it does                          |
| ------------------- | ---------- | ---------- | ------------------------------------- |
| **Enable Blink**    | bool       | `true`     | Toggle the blink/teleport ability.    |
| **Blink Distance**  | float      | `10`       | How far forward the blink travels.    |
| **Blink Cooldown**  | float      | `2.0`      | Time between blinks.                  |
| **Obstacle Layers** | LayerMask  | Everything | Walls that block/clip the teleport.   |
| **Start VFX**       | GameObject | —          | Prefab spawned at the start position. |
| **End VFX**         | GameObject | —          | Prefab spawned at the destination.    |

For scripted teleports (checkpoints, doors, cutscenes) call it directly:

```csharp
controller.teleport.TeleportTo(targetPosition, targetRotation);
```
