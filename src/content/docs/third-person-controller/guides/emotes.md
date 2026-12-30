---
title: "Emotes"
description: "Dances, waves and other gestures."
sidebar:
  order: 10
---

![The character dances](../../../../assets/docs/third-person-controller/emote.webp)

The player opens the menu with **B** and chooses an emote. Moving ends it.

![The emote menu with three buttons in the Game view](../../../../assets/docs/third-person-controller/emotemenu.webp)

## Add an emote

1. Open the animator of the character. Go to **Base Layer > Emotes**.
2. Drag your clip in. It becomes a state. Remember its name, for example `Salute`.
3. Select the character and open the tab **Emotes**.
4. Press **+** at **Emotes** and fill it in:

| Field | Value |
| --- | --- |
| **Emote Name** | `Salute`, the text in the menu |
| **Icon** | A sprite for the button |
| **Animation State Name** | `Salute`, exactly the name of the state |
| **Is Looping** | Off = ends by itself, On = until the player moves |
| **Cross Fade Time** | `0.2` |

The button in the menu is made for you.

## Start an emote from a script

```csharp
controller.emotes.PlayEmoteByName("Wave");
controller.emotes.StopEmote();
```

All fields: [Emotes](../../components/emotes/).
