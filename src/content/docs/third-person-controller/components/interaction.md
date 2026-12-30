---
title: "Interaction"
description: "How the character finds things to use."
sidebar:
  order: 8
---

Looks for things in front of the character and shows the prompt. What an object does is set on the object, see [Interactable objects](../interactable-objects/).

![The Interaction tab](../../../../assets/docs/third-person-controller/ctrl_Interaction.webp)

### Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Interaction Range** | 2 | How far away an object can be used, in metres. Measured from the chest. Good: 1.5 to 2.5. |
| **Interaction Layer** | Everything | Layers with things to use. Choosing one own layer saves a little time in big scenes. |
| **Can Interact** | On | Off = nothing can be used. |

### State

| Field | Default | What it does |
| --- | --- | --- |
| **Current Target Obj** | Empty | The object in front of the character right now. |

## When is something found?

All of this has to be true:

- It has a collider on one of the layers of **Interaction Layer**.
- It is closer than **Interaction Range**, measured from the chest.
- It is in front of the character, not behind.
- Nothing is between the chest and the object.
- **Interaction Available** of the object is on.

## From a script

```csharp
controller.interaction.canInteract = false;     // nothing can be used
if (controller.interaction.HasFocusedInteractable) { }
```
