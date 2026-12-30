---
title: "Profiles"
description: "Where your designs are saved."
sidebar:
  order: 8
---

All customization in Inspector Designer Pro is stored in ScriptableObject profiles — standard Unity assets that live in your project.

## How Profiles Work

- One profile per MonoBehaviour type (identified by class name).
- Profiles are created automatically the first time you customize a field.
- Stored as .asset files in your project's Assets folder.
- Profiles contain all field metadata, groups, layout elements, buttons, and styling.

## Version Control

Profiles are standard Unity ScriptableObject assets. They work seamlessly with all version control systems:

- Git (with .meta files)
- Perforce
- PlasticSCM / Unity Version Control
- Any system that handles Unity .asset and .meta files

## Team Sharing

Since profiles are project assets, they are shared automatically when the project is shared. All team members see the same customized inspectors.

:::tip
Profiles are independent of scenes — they apply project-wide to any instance of the MonoBehaviour type.
:::
