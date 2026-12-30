---
title: "Update to a new version"
description: "Keep your own changes when you update."
sidebar:
  order: 1
---

An import replaces all files of the asset. Keep your work outside of its folder and nothing gets lost.

## Before you start working

| What you change | Do this |
| --- | --- |
| The character or the canvas | Make a **Prefab Variant** in your own folder |
| The animator | Work with a copy |
| Sounds, surfaces, explosion types | Make copies in your own folder |
| Scripts | Write your own next to it, see [Recipes](../../scripting/recipes/) |

## The update

1. Make a backup of your project.
2. Close all scenes of the asset.
3. Open **Window > Package Manager > My Assets**, download the new version and import it.
4. Read [What's new](../../whats-new/).
5. Play your own scene for some minutes.

:::caution
Did you change files inside the folder of the asset? Then untick them in the import window, or copy them to another place first.
:::
