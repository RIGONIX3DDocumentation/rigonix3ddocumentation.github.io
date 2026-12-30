---
title: "Emotes"
description: "Gestures and dances from a menu."
sidebar:
  order: 9
---

![The Emotes tab](../../../../assets/docs/third-person-controller/ctrl_Emotes.webp)

### Emote List

| Field | Default | What it does |
| --- | --- | --- |
| **Emotes** | Empty list, *demo: 3 entries* | All emotes of this character. Each one becomes a button in the emote menu. |

### Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Lock Movement** | On | The character stands still during an emote. |
| **Lock Camera** | Off | The camera does not react to the mouse during an emote. |
| **Cancel On Move Input** | On | On = pressing movement keys (WASD) will cancel the emote. |
| **Input Grace Period** | 0.3 | Seconds in which keys do not end the emote yet. Good: 0.2 to 0.4. |
| **Default Locomotion State** | Free Locomotion | State of the animator that follows after the emote. |

### Events

| Field | Default | What it does |
| --- | --- | --- |
| **On Emote Start** | Event | An emote begins. Sends its data. |
| **On Emote Stop** | Event | The emote is over. |

**Each emote in the list:**

| Field | Default | What it does |
| --- | --- | --- |
| **Emote Name** | Empty | Name in the menu, and for `PlayEmoteByName`. |
| **Icon** | Empty | Picture on the button. |
| **Animation State Name** | Empty | The exact name of the State in the Animator Controller |
| **Is Looping** | On | On = goes on until the player moves. Off = ends with the animation. |
| **Cross Fade Time** | 0.2 | Seconds the animation blends in. |

How to add one: [Emotes](../../guides/emotes/).

## From a script

```csharp
controller.emotes.PlayEmoteByName("Dance");
controller.emotes.PlayEmoteByIndex(0);
controller.emotes.StopEmote();
if (controller.emotes.IsEmoting) { }
```
