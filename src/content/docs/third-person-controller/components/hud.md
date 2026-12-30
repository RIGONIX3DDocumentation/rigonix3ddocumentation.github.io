---
title: "Screen and HUD"
description: "Health bar, tips, menus and touch buttons."
sidebar:
  order: 18
---

Everything on the screen is in the prefab **RigonixCanvas**. It is normal Unity UI, so you can move and recolour all of it.

<details>
<summary>See it in the inspector</summary>

![The HUD controller](../../../../assets/docs/third-person-controller/hud.webp)

</details>

## HUD controller

### HUD Settings


*Reserved, no effect in this version: Hud Canvas Group, Fade Duration, Fade Out Delay.*

### Health Bar Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Health Slider** | Empty | The health bar. |
| **Stamina Slider** | Empty | The stamina bar. |
| **Hit Effect Panel** | Empty | The red flash when the character is hurt. |
| **Hit Effect Duration** | 0.5 | Seconds of the flash. |

### Mobile Controls

| Field | Default | What it does |
| --- | --- | --- |
| **Mobile Input Module** | Empty | The touch controls. |
| **Mobile Controls Canvas Group** | Empty | The group with all touch controls. |

### Game Over UI

| Field | Default | What it does |
| --- | --- | --- |
| **Game Over UI** | Empty | The game over panel. |
| **Death Screen** | Empty | Film bars and the way the game over panel comes up. May stay empty. |

### References

| Field | Default | What it does |
| --- | --- | --- |
| **Emote UI Manager** | Empty | The emote menu. |

### Tips Controller

| Field | Default | What it does |
| --- | --- | --- |
| **Tips Object** | Empty | The box for tips. |
| **Tips Text** | Empty | The text in it. |

### Demo Settings

| Field | Default | What it does |
| --- | --- | --- |
| **Show Controls** | Off | Shows the list of keys at the start. |
| **Controls Panel** | Empty | That list. |

## List of keys

The component **Rigonix Controls Panel** writes the list of keys in the corner. It changes by itself when a gamepad is used.

### References

| Field | Default | What it does |
| --- | --- | --- |
| **Target Text** | Empty | Left empty, the first TMP_Text in children is used. |
| **Controller** | Empty | Left empty, the local player is found automatically. |

### Layout

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Title** | CONTROLS |  | Headline of the list. |
| **Show Device Name** | On |  | Show which device the list is currently describing. |
| **Action Column Percent** | 46 | 25 to 70 | Horizontal position of the action column, as a percentage of line width. |

### Colours

| Field | Default | What it does |
| --- | --- | --- |
| **Title Color** | Colour | Colour of the headline. |
| **Key Color** | Colour | Colour of the keys. |
| **Action Color** | Colour | Colour of the actions. |
| **Device Color** | Colour | Colour of the device name. |

### Controls

| Field | Default | What it does |
| --- | --- | --- |
| **Entries** | 13 entries | The lines of the list. Each one has an action and a text. |

## Interaction prompt

The component **Interaction UI Manager** moves the prompt to the object. **Vertical Offset** is the height above the object, **Hide If Behind Camera** hides it when the object is not in view.

## From a script

```csharp
controller.hud.SetTipsText("Find the red key");
controller.hud.ResetTipsText("");
controller.hud.ShowBars(false);

string key = RigonixControlHints.GetLabel(RigonixInputAction.Jump, controller.input);
controller.hud.SetTipsText("Press " + key + " to jump");
```
