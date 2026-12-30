---
title: "Death and respawn"
description: "Spawn points, checkpoints and the game over screen."
sidebar:
  order: 13
---

![The game over screen: film bars, the title and the button Play Again](../../../../assets/docs/third-person-controller/gameover.webp)

When the health is empty, the body falls, the camera rises, and after some seconds the game over screen comes up. Nothing has to be set up.

## Where the player comes back

1. Create empty objects at good places.
2. Drag them into **Health & Stamina > Spawn Points**.

One of them is chosen at random. An empty list brings the character back to where it started.

## Checkpoints

This script keeps the last checkpoint. Put it on the character:

```csharp
using Rigonix;
using UnityEngine;

public class Checkpoints : MonoBehaviour
{
    RigonixController player;
    Transform last;

    void Awake() => player = GetComponent<RigonixController>();
    void OnEnable() => player.health.OnRespawn.AddListener(GoToLast);
    void OnDisable() => player.health.OnRespawn.RemoveListener(GoToLast);

    // Call this from "On Enter" of a trigger zone.
    public void Reach(Transform checkpoint) => last = checkpoint;

    void GoToLast()
    {
        if (last != null) player.teleport.TeleportTo(last.position, last.rotation);
    }
}
```

## Say why the player died

Call this right before the damage:

```csharp
player.death.SetReason("The spikes were sharper than you thought.");
player.health.TakeDamage(1000f);
```

## Without a game over screen

1. Switch **Death > Show Game Over** off.
2. Bring the player back yourself:

```csharp
player.health.Spawn();
```

## Change the look

| What | Where |
| --- | --- |
| Way of the camera, slow motion, film bars | Tab **Death** of the character |
| Texts, colours and buttons | **RigonixCanvas > GameOver UI** |
| Sound, and what is hidden meanwhile | **RigonixCanvas > Death Screen** |

Your own HUD should disappear while the camera moves? Add **Rigonix Hide On Death** to its canvas.

:::note
**Slow Motion** changes the speed of the whole game. Switch it off in multiplayer.
:::

All fields: [Death](../../components/death/) and [Health and Stamina](../../components/health-and-stamina/).
