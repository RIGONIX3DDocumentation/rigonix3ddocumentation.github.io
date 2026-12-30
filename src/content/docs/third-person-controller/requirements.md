---
title: "Requirements and install"
description: "Unity version, render pipeline, layers and import."
sidebar:
  order: 1
---

## What you need

| What | You need |
| --- | --- |
| **Unity** | Unity 6. This version was made with Unity 6000.6 |
| **Render pipeline** | Universal Render Pipeline (URP) |
| **Input** | The old Input Manager or the new Input System |
| **Your character** | A model with the Animation Type **Humanoid** |
| **TextMeshPro** | For the texts on the screen. Unity asks to import its essentials the first time |
| **Cinemachine 3** | Optional, see [Use Cinemachine](../guides/cinemachine/) |

## Install

1. Create a project with Unity's **Universal 3D** template, or open your own URP project.
2. Open **Window > Package Manager > My Assets**.
3. Choose **Rigonix Third Person Controller**, press **Download**, then **Import**.
4. Import everything. Demo scenes you don't need can be deleted later.

## Check the layers

Two layers are needed. Look in **Edit > Project Settings > Tags and Layers** and add the ones that are missing.

| Layer | Why |
| --- | --- |
| **Player** | The character goes on this layer, so that its own body never counts as ground |
| **Stairs** | Steps on this layer can be climbed |

:::caution
Is the layer **Player** missing when you create a character? Then Unity shows an error and the character stays on no valid layer. Add it first.
:::

## My project uses the Built-in Render Pipeline

A window opens after the import and offers to switch the project to URP. You can open it again with **Tools > Rigonix > Third Person Controller > Render Pipeline Check**.

:::caution
Switching changes the whole project, not only this asset. Make a backup first.
:::

1. Press the button in the window. It installs URP if it is missing and sets the URP asset.
2. Are your own materials pink now? Convert them with **Window > Rendering > Render Pipeline Converter**. The materials of this asset are done already.

Do you have to stay with Built-in? Then keep the version of this asset you had before.

**Next:** [Play the demo](../getting-started/quickstart/)
