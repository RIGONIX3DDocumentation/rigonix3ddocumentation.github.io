---
title: "Write your own module"
description: "Add a new part to the character."
sidebar:
  order: 3
---

Most things are easier as a normal script next to the character, see [Recipes](../recipes/). A module is worth it when it needs its own tab-like block in the inspector and the same start order as the rest.

## 1. Write the module

```csharp
using Rigonix;
using UnityEngine;

[System.Serializable]
public class HungerModule : RigonixModule
{
    [Tooltip("Food at the start.")]
    public float food = 100f;
    [Tooltip("Food that is used up per second.")]
    public float perSecond = 0.5f;
    [Tooltip("Health per second that is lost without food.")]
    public float damage = 2f;

    public override void OnUpdate()
    {
        food = Mathf.Max(0f, food - perSecond * Time.deltaTime);
        if (food <= 0f) controller.health.DrainHealth(damage * Time.deltaTime);
    }

    public void Eat(float amount) => food = Mathf.Min(100f, food + amount);
}
```

## 2. Let a component run it

This way you don't change any file of the asset, and updates are easy.

```csharp
using Rigonix;
using UnityEngine;

[RequireComponent(typeof(RigonixController))]
public class Hunger : MonoBehaviour
{
    public HungerModule hunger = new HungerModule();

    void Start()
    {
        hunger.Initialize(GetComponent<RigonixCharacterCore>());
        hunger.OnStart();
    }

    void Update() => hunger.OnUpdate();
}
```

Put **Hunger** on the character. Done.

## What a module has

| Name | What it is |
| --- | --- |
| `core` | The body with all its modules |
| `controller` | The player. Empty on a character that is not moved by a player |
| `transform`, `rb`, `anim`, `col` | Transform, Rigidbody, Animator and Collider of the character |

| Function | When you call it |
| --- | --- |
| `Initialize(core)` | Once, before everything else |
| `OnAwake`, `OnStart`, `OnEnable` | At the start |
| `OnUpdate`, `OnFixedUpdate`, `OnLateUpdate` | In every frame |

These functions are not called by Unity. Your component calls the ones it needs, like above.
