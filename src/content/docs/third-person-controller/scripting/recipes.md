---
title: "Recipes"
description: "Short scripts for common tasks. Copy and change them."
sidebar:
  order: 1
---

Every script here is complete. Create a script with the same name, paste it and put it into the scene.

## Stop the player while a menu is open

```csharp
using Rigonix;
using UnityEngine;

public class MenuPause : MonoBehaviour
{
    public RigonixController player;

    void OnEnable()
    {
        player.input.AddInputBlock(this);
        player.cameraRig.InputLocked = true;
        player.input.UnlockCursor();
    }

    void OnDisable()
    {
        player.input.RemoveInputBlock(this);
        player.cameraRig.InputLocked = false;
        player.input.LockCursor();
    }
}
```

Put it on the panel of the menu. It works whenever the panel is switched on and off.

## Walk to a place in a cutscene

```csharp
using Rigonix;
using UnityEngine;

public class WalkToMark : MonoBehaviour
{
    public RigonixController player;
    public Transform mark;

    public void Go()
    {
        player.locomotion.MovePlayerTo(mark, onComplete: Arrived);
    }

    void Arrived()
    {
        player.emotes.PlayEmoteByName("Wave");
    }
}
```

The character also takes over the direction of the mark. It walks in a straight line and does not go around walls.

## Slow the player down in mud

```csharp
using Rigonix;
using UnityEngine;

public class Mud : MonoBehaviour
{
    public float factor = 0.5f;

    void OnTriggerEnter(Collider other) => Change(other, factor);
    void OnTriggerExit(Collider other) => Change(other, 1f / factor);

    void Change(Collider other, float by)
    {
        var player = other.GetComponent<RigonixController>();
        if (player == null) return;
        player.locomotion.walkSpeed *= by;
        player.locomotion.runSpeed *= by;
        player.locomotion.sprintSpeed *= by;
    }
}
```

## A trampoline that throws the body

```csharp
using Rigonix;
using UnityEngine;

public class Launcher : MonoBehaviour
{
    public Vector3 speed = new Vector3(0f, 9f, 4f);

    void OnTriggerEnter(Collider other)
    {
        var player = other.GetComponent<RigonixController>();
        if (player == null || player.ragdoll.IsBusy) return;
        player.ragdoll.TriggerRagdoll(Vector3.zero, other.bounds.center);
        player.ragdoll.SetVelocity(transform.TransformDirection(speed));
        player.ragdoll.LimitImpactDamage(10f);      // after TriggerRagdoll: the fall costs no more
    }
}
```

## Look at somebody who speaks

```csharp
using Rigonix;
using UnityEngine;

public class Speaker : MonoBehaviour
{
    public RigonixController player;
    public Transform face;

    public void Begin() => player.headIK.SetLookTarget(face);
    public void End() => player.headIK.ClearLookTarget();
}
```

## Show the health in your own UI

```csharp
using Rigonix;
using UnityEngine;
using UnityEngine.UI;

public class MyHealthBar : MonoBehaviour
{
    public RigonixController player;
    public Image fill;

    void Update()
    {
        fill.fillAmount = player.health.CurrentHealth / player.health.maxHealth;
    }
}
```

## Save and load the position

```csharp
using Rigonix;
using UnityEngine;

public class SavePlace : MonoBehaviour
{
    public RigonixController player;

    public void Save()
    {
        Vector3 p = player.transform.position;
        PlayerPrefs.SetString("place", JsonUtility.ToJson(p));
        PlayerPrefs.SetFloat("health", player.health.CurrentHealth);
    }

    public void Load()
    {
        if (!PlayerPrefs.HasKey("place")) return;
        player.teleport.TeleportTo(JsonUtility.FromJson<Vector3>(PlayerPrefs.GetString("place")));
        player.health.SetHealth(PlayerPrefs.GetFloat("health"));
    }
}
```

## Something different for every landing

```csharp
using Rigonix;
using UnityEngine;

public class LandingDust : MonoBehaviour
{
    public RigonixController player;
    public ParticleSystem dust;

    void Start() => player.airborne.OnLanded += Landed;
    void OnDestroy() => player.airborne.OnLanded -= Landed;

    void Landed(float metres)
    {
        if (metres < 2f) return;
        dust.transform.position = player.transform.position;
        dust.Play();
    }
}
```
