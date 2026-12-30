---
title: "Requirements"
description: "Unity version, render pipeline and input."
sidebar:
  order: 1
---

| What | You need |
| --- | --- |
| **Unity** | Unity 6. This version was made with Unity 6000.6 |
| **Render pipeline** | Universal Render Pipeline (URP) |
| **Input** | The old Input Manager and the new Input System both work |
| **Your character** | Any model with the Animation Type **Humanoid** |
| **Cinemachine** | Optional. See [Cinemachine](../integrations/cinemachine/) |

## My project uses the Built-in Render Pipeline

A window opens after the import and offers to switch your project to URP. You can open it again with **Tools > Rigonix > Third Person Controller > Render Pipeline Check**.

:::caution
Switching changes the whole project, not only this asset. Make a backup first.
:::

1. Press the button in the window. It installs URP if it is missing, and sets the Rigonix URP Asset in **Project Settings > Graphics**.
2. Are your own materials pink now? Open **Window > Rendering > Render Pipeline Converter** and convert them. The materials of this asset are done already.

Is it a new project? Then it is easier to create it with Unity's URP template.

Do you have to stay with Built-in? Then keep using the version of this asset you had before.
