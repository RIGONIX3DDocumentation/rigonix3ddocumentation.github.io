---
title: "Audio Module"
description: "Categorised character audio — actions, vitals, ragdoll impacts, interactions."
sidebar:
  order: 10
  label: "Audio"
---

## Inspector reference

### Master Settings

| Field                    | Type        | Default | What it does                                   |
| ------------------------ | ----------- | ------- | ---------------------------------------------- |
| **Master Sound Enabled** | bool        | `true`  | Global toggle — if off, no sound plays at all. |
| **Master Volume**        | float `0-1` | `1.0`   | Scales every category.                         |

A **sound set** is a list of clips. One of them is picked at random each time.

### Action Audio

| Field                    | Type        | Default | What it does                 |
| ------------------------ | ----------- | ------- | ---------------------------- |
| **Enable Action Audio**  | bool        | `true`  | Toggle for action sounds.    |
| **Action Volume**        | float `0-1` | `0.6`   | Volume for this category.    |
| **Jump Sounds** | Sound set   | —       | Played on jump.              |
| **Land Sounds** | Sound set   | —       | Played on landing.           |
| **Roll Sounds** | Sound set   | —       | Played on roll.              |
| **Slide Sounds** | Sound set   | —       | Played on slide.             |
| **Prone Movement Sounds** | Sound set   | —       | Looped while crawling prone. |
| **Teleport Sounds** | Sound set   | —       | Played on blink/teleport.    |

### Vitals Audio

| Field                   | Type        | Default | What it does               |
| ----------------------- | ----------- | ------- | -------------------------- |
| **Enable Vitals Audio** | bool        | `true`  | Toggle for vitals sounds.  |
| **Vitals Volume**       | float `0-1` | `0.7`   | Volume for this category.  |
| **Hurt Sounds** | Sound set   | —       | Played when taking damage. |
| **Death Sounds** | Sound set   | —       | Played on death.           |
| **Heavy Breath Sounds** | Sound set   | —       | Exhaustion breathing.      |
| **Scared Breath Sounds** | Sound set   | —       | Fear breathing.            |

### Ragdoll and Impact Audio

| Field                     | Type        | Default | What it does                                      |
| ------------------------- | ----------- | ------- | ------------------------------------------------- |
| **Enable Ragdoll Audio**  | bool        | `true`  | Toggle for impact sounds.                         |
| **Ragdoll Volume**        | float `0-1` | `0.8`   | Volume for this category.                         |
| **Bone Impact Sounds** | Sound set  | —       | Played when ragdoll bones hit surfaces.           |
| **Ragdoll Grunt Sounds** | Sound set  | —       | Pain grunts layered onto heavier impacts.         |
| **Min Impact Force**      | float       | `2`     | Minimum collision force to play any impact sound. |
| **Grunt Force Threshold** | float       | `8`     | Force at which grunts start playing.              |
| **Grunt Cooldown**        | float       | `0.8`   | Minimum time between grunts.                      |
| **Bone Impact Cooldown**  | float       | `0.15`  | Minimum time between impacts on the same bone.    |

### Interaction Audio

| Field                        | Type        | Default | What it does                              |
| ---------------------------- | ----------- | ------- | ----------------------------------------- |
| **Enable Interaction Audio** | bool        | `true`  | Toggle for interaction sounds.            |
| **Interaction Volume**       | float `0-1` | `1.0`   | Volume for interactable-triggered sounds. |

---

The **Audio module** centralises the character's sounds so no other module has to touch an `AudioSource`. It lives on the Core and groups audio into categories, each with its own enable flag and volume under a single master.

### Categories

| Category        | Covers                                             |
| --------------- | -------------------------------------------------- |
| **Action**      | Jump, land, roll, slide, dodge.                    |
| **Vitals**      | Hurt and effort vocalisations tied to health.      |
| **Ragdoll**     | Bone impacts and grunts when the body hits things. |
| **Interaction** | Sounds fired by interactables.                     |

Each has `enableXAudio` + `xVolume`, all scaled by `masterVolume` and gated by `masterSoundEnabled`.

### Playing sounds

```csharp
core.audio.PlayJump();
core.audio.PlayLand();
core.audio.PlayRoll();
core.audio.PlaySlide();
core.audio.PlayInteractionSound(clip);
```

### Impact-aware ragdoll audio

Ragdoll audio isn't just one thud. `minImpactForce` gates out tiny taps, `gruntForceThreshold` decides when an impact is hard enough to earn a vocal grunt, and cooldowns (`gruntCooldown`, `boneImpactCooldown`) stop a tumbling body from machine-gunning impact sounds.

:::note
Surface-specific footstep sounds are handled by the [Footstep system](../../systems/footsteps/), which picks clips from a surface profile — the Audio module handles everything *else*.
:::
