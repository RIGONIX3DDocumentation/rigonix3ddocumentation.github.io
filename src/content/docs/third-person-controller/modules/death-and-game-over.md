---
title: "Death and Game Over"
description: "The camera move after a death and the game over screen."
sidebar:
  order: 13
---

When the player dies, the camera rises and circles above the body for some seconds, and only then the game over screen comes up. It is part of the controller, so every death gets it by itself: falls, fights, fire, drowning, and whatever an add-on brings along. Nothing has to be set up.

## Settings

### Player > Rigonix Controller > tab "Death"

| Setting | What it does |
| --- | --- |
| **Death Camera** | how high, how far, how fast, and how much it circles |
| **Slow Motion** | speed and length, or off |
| **Look** | film bars and dark edges |
| **Game Over Screen** | seconds until it comes up (0 = at once), or no screen at all |

### RigonixCanvas prefab

| Object | What it holds |
| --- | --- |
| **Death Screen** | the sound, what is hidden meanwhile, and how the panel comes up |
| **GameOver UI** | the panel itself: texts, colours, buttons. Normal UI objects, change what you like |

## From your own scripts

```csharp
controller.death.SetReason("You were eaten.");     // small text below the title. Call it right before the damage
controller.health.OnRespawn                        // event, the player is back. Bring them to a checkpoint here
controller.health.Spawn();                         // brings the player back without the button
controller.death.HoldScreen(2f);                   // the screen waits at least two more seconds
controller.death.PlayerDecides                     // true if the button of the screen brings the player back
```

Your own HUD should disappear during the camera move? Add the component "Rigonix Hide On Death" to its canvas.

## Good to know

- Works with the camera of the controller and with Cinemachine.
- Only the local player gets it, never an AI or a remote player.
- Slow motion changes the speed of the whole game. Switch it off for multiplayer.
- The sound "Death Hit" and all pictures of the screen were made for this asset.
