---
title: "Health and Stamina Module"
description: "Health, stamina, and the sprint-gating that ties them together."
sidebar:
  order: 11
  label: "Health and Stamina"
---

## Inspector reference

### Health Settings

| Field                  | Type  | Default | What it does                                    |
| ---------------------- | ----- | ------- | ----------------------------------------------- |
| **Current Health**     | float | `100`   | Live health readout *(read-only)*.              |
| **Max Health**         | float | `100`   | Maximum health.                                 |
| **Infinite Health**    | bool  | `false` | Health never decreases.                         |
| **Health Regen Delay** | float | `3`     | Seconds after damage before health regenerates. |
| **Health Regen Rate**  | float | `5`     | Health restored per second while regenerating.  |

### Fall Damage

| Field                           | Type  | Default | What it does                                           |
| ------------------------------- | ----- | ------- | ------------------------------------------------------ |
| **Enable Fall Damage**          | bool  | `true`  | Turns fall damage on.                                  |
| **Fall Damage Min Distance**    | float | `4`     | Minimum fall (m) before any damage applies.            |
| **Fall Damage Per Meter**       | float | `5`     | Damage per meter beyond the minimum.                   |
| **Max Fall Damage**             | float | `80`    | Cap on a single landing's damage (prevents one-shots). |
| **Instant Death Fall Distance** | float | `20`    | Fall distance (m) that guarantees death.               |

### Spawn Settings

| Field            | Type         | What it does                                                |
| ---------------- | ------------ | ----------------------------------------------------------- |
| **Spawn Points** | Transform\[] | Respawn locations; the nearest to the death spot is chosen. |

### Stamina Settings

| Field                   | Type  | Default | What it does                             |
| ----------------------- | ----- | ------- | ---------------------------------------- |
| **Max Stamina**         | float | `100`   | Maximum stamina.                         |
| **Infinite Stamina**    | bool  | `false` | Stamina never decreases.                 |
| **Sprint Stamina Cost** | float | `15`    | Stamina drained per second of sprinting. |
| **Jump Stamina Cost**   | float | `20`    | Stamina drained per jump.                |
| **Stamina Regen Rate**  | float | `10`    | Stamina restored per second.             |
| **Stamina Regen Delay** | float | `1`     | Delay before stamina regenerates.        |

### Death Settings

| Field                        | Type | Default | What it does                                               |
| ---------------------------- | ---- | ------- | ---------------------------------------------------------- |
| **Trigger Ragdoll On Death** | bool | `true`  | Find and trigger a Ragdoll module when the character dies. |

### Events

| Field                   | Type       | Fires when             |
| ----------------------- | ---------- | ---------------------- |
| **On Death**            | UnityEvent | Health reaches zero.   |
| **On Take Damage**      | UnityEvent | Any damage is applied. |
| **On Heal**             | UnityEvent | Health is restored.    |
| **On Stamina Depleted** | UnityEvent | Stamina hits zero.     |

---

A player-driven module (on the Controller) tracking the character's vitals. Beyond storing numbers, it *gates* abilities — most visibly, whether the character is allowed to sprint.

### The sprint seam

The controller implements `ILocomotionDriver`, and its `CanSprint` simply asks the health module:

```csharp
public bool CanSprint => health != null && health.CanSprint;
```

Locomotion checks `CanSprint` before letting the character sprint, so when stamina runs out, sprinting stops — without locomotion knowing anything about stamina. Swap the health module for your own and sprint-gating still works, as long as you honour the interface.

### Damage and death

Health also implements the base-package damage interface `IDamageableHealth` (declared in the `Rigonix` namespace so the base ships without any melee dependency). When health reaches zero it drives the death flow — the animator's death state and, where set up, the ragdoll collapse.

:::note
Because `IDamageableHealth` lives in the core namespace, add-ons like melee can deal damage to a base character through the interface without the base package ever referencing the add-on. That's the boundary working as intended.
:::

What happens on the screen after a death is explained in [Death and Game Over](../death-and-game-over/).
