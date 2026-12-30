---
title: "Fire and explosions"
description: "Barrels that explode and things that burn."
sidebar:
  order: 14
---

![A red barrel explodes and leaves burning ground](../../../../assets/docs/third-person-controller/explosion.webp)

## An explosive barrel

1. Take your barrel. It needs a **collider**, and a **Rigidbody** if it should fly.
2. Add **Rigonix > Fire And Explosions > Explosive**.
3. Drag an explosion from `Locomotion System/Fire And Explosions` into **Explosion**.

| Explosion | For |
| --- | --- |
| **Small Explosion** | A grenade or a small box |
| **Big Explosion** | A gas tank |
| **Oil Burst** | A barrel with oil. Leaves burning ground |

**Health** is the damage it can take. **Fuse Seconds** is the time between catching fire and the bang. Explosives near each other set each other off.

## Something that burns

1. Add **Rigonix > Fire And Explosions > Flammable** to a wooden object with a collider.
2. Drag `Fire` into **Fire**.
3. Choose what is left with **When Burned**.

Fire spreads to other flammable things. People who stand in it lose health, and a roll puts the flames out sooner.

## Start it from a script

```csharp
using Rigonix;
using UnityEngine;

public class Bomb : MonoBehaviour
{
    public RigonixExplosionType type;
    public RigonixFlammable hay;

    public void Boom()
    {
        RigonixExplosion.Explode(type, transform.position);
        hay.Light(null);
    }
}
```

## React to explosions

Any script can listen. Put this on a window, for example:

```csharp
using Rigonix;
using UnityEngine;

public class BreakableWindow : MonoBehaviour, IRigonixBlastTarget
{
    public void OnBlast(RigonixBlast blast) => Destroy(gameObject);
}
```

## Make your own kind

**Create > Rigonix > Fire And Explosions > Explosion Type** or **Fire Type**. Start with a copy of a ready one (**Ctrl+D**), because effects and sounds are already in it.

All fields: [Fire and explosions](../../components/fire-and-explosions/).
