---
title: "Health and Stamina"
description: "Life, damage, healing and the strength to sprint."
sidebar:
  order: 5
---

<details>
<summary>See it in the inspector</summary>

![The Health and Stamina tab](../../../../assets/docs/third-person-controller/ctrl_HealthStamina.webp)

</details>

### Health Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Current Health** | 100 | The health at this moment. |
| **Max Health** | 100 | Full health. |
| **Infinite Health** | Off | The health never gets less. |
| **Health Regen Delay** | 3 | Seconds after the last hit until the health comes back. Good: 3 to 6. |
| **Health Regen Rate** | 5 | Health per second that comes back. 0 = no healing by itself. |

### Fall Damage

| Field | Default | What it does |
| --- | --- | --- |
| **Enable Fall Damage** | On | A deep fall costs health. |
| **Fall Damage Min Distance** | 4 | Falls shorter than this do no harm, in metres. |
| **Fall Damage Per Meter** | 5 | Damage for every metre more. |
| **Max Fall Damage** | 80 | The most damage of one fall. |
| **Instant Death Fall Distance** | 20 | A fall of this many metres kills at once. 0 = never. |

### Spawn Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Spawn Points** | Empty | Where the character comes back after dying. One of them is chosen at random. Empty = where the character stood at the start. |

### Stamina Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Max Stamina** | 100 | Full stamina. |
| **Infinite Stamina** | Off | The stamina never gets less. |
| **Sprint Stamina Cost** | 15 | Stamina per second while sprinting. 100 stamina and a cost of 15 last almost 7 seconds. |
| **Stamina Regen Rate** | 10 | Stamina per second that comes back. |
| **Stamina Regen Delay** | 1 | Seconds after sprinting until it comes back. |

*Reserved, no effect in this version: Jump Stamina Cost.*

### Death Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Trigger Ragdoll On Death** | On | On = the body falls as a ragdoll. Off = the death animation plays. |

### Events

| Field | Default | What it does |
| --- | --- | --- |
| **On Death** | Event | The character has died. |
| **On Respawn** | Event | The character is back after a death. The place to bring it to a checkpoint. |
| **On Take Damage** | Event | The character was hurt. |
| **On Heal** | Event | `Heal` was called. |
| **On Stamina Depleted** | Event | The stamina is empty. |
| **On Stamina Regenerated** | Event | The character can sprint again. |

## Good combinations

| Kind of game | Max Health | Health Regen Rate | Sprint Stamina Cost | Stamina Regen Rate |
| --- | --- | --- | --- | --- |
| Adventure | 100 | 5 | 15 | 10 |
| Survival | 100 | 0 | 20 | 8 |
| Platformer | 100 | 10 | 0 | 10 |

## From a script

```csharp
controller.health.TakeDamage(25f);
controller.health.Heal(10f);
controller.health.ConsumeStaminaInstant(20f);
if (controller.health.IsDead) { }

controller.health.OnDeath.AddListener(() => Debug.Log("Dead"));
```

| Function | Difference |
| --- | --- |
| `TakeDamage` | One hit, with sound and the red flash |
| `DrainHealth` | Many small steps, without sound. Good for hunger, poison and drowning |
| `Heal` | Adds health |
| `SetHealth` | Sets health to this value |
