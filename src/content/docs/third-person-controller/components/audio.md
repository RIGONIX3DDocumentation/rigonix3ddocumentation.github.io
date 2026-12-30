---
title: "Audio"
description: "All sounds of the character."
sidebar:
  order: 12
---

<details>
<summary>See it in the inspector</summary>

![The Audio tab](../../../../assets/docs/third-person-controller/core_Audio.webp)

</details>

### Master Settings

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Master Sound Enabled** | On |  | Off = the character makes no sound at all. |
| **Master Volume** | 1 | 0 to 1 | Volume of everything. |
| **Voice Pool Size** | 4 | 0 to 12 | How many sounds with a changed pitch can play at the same time. 4 is enough for one character. |

### Action Audio

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Action Volume** | 0.6, *demo: 0.5* | 0 to 1 | Volume of the moves. |
| **Jump Sounds** | Sound set |  | Jump. |
| **Land Sounds** | Sound set |  | Landing. |
| **Roll Sounds** | Sound set |  | Roll. |
| **Slide Sounds** | Sound set |  | Slide. |
| **Prone Movement Sounds** | Sound set |  | Crawling. |
| **Teleport Sounds** | Sound set |  | Blink and teleporter. |

*Only from a script in this version:* `enableActionAudio` (On). Sounds of the moves on or off.

### Vitals Audio

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Vitals Volume** | 0.7 | 0 to 1 | Volume of the body. |
| **Hurt Sounds** | Sound set |  | Being hurt. |
| **Death Sounds** | Sound set |  | Dying. |
| **Heavy Breath Sounds** | Sound set |  | Out of breath. |
| **Scared Breath Sounds** | Sound set |  | Afraid. Played by your scripts or a cave area. |

*Only from a script in this version:* `enableVitalsAudio` (On). Sounds of the body on or off.

### Ragdoll & Impact Audio

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Ragdoll Volume** | 0.8 | 0 to 1 | Volume of the falling body. |
| **Bone Impact Sounds** | Sound set |  | The body hits something. |
| **Ragdoll Grunt Sounds** | Sound set |  | Grunts on harder hits. |
| **Min Impact Force** | 2 |  | Softer hits than this are silent. |
| **Grunt Force Threshold** | 8 |  | From this strength on the character also grunts. |
| **Grunt Cooldown** | 0.8 |  | Seconds between two grunts. |
| **Bone Impact Cooldown** | 0.15 |  | Seconds between two sounds of the same body part. |

*Only from a script in this version:* `enableRagdollAudio` (On). Sounds of a falling body on or off.

### Interaction Audio

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Interaction Volume** | 1 | 0 to 1 | Volume of interactions. |

*Only from a script in this version:* `enableInteractionAudio` (On). Sounds of interactions on or off.

## A set of sounds

Every sound field above is a set. Several clips and a little change of the pitch sound much more natural than one clip.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Clips** | Empty list |  | One clip is picked at random each time this sound plays. |
| **Volume Scale** | 1 | 0 to 1 | Extra volume multiplier for this set, on top of the category volume. |
| **Pitch Range** | 1, 1 |  | Random pitch range per playback. Set both to 1 for no variation. 0.95–1.05 is subtle, 0.9–1.1 is noticeable and good for impacts. |
| **Avoid Immediate Repeat** | On |  | Never play the same clip twice in a row (ignored when only one clip exists). |

## From a script

```csharp
controller.audio.PlaySound(RigonixSoundType.Jump);
controller.audio.PlayClip(myClip, 0.8f);
controller.audio.PlayClipAtPosition(myClip, transform.position);
```
