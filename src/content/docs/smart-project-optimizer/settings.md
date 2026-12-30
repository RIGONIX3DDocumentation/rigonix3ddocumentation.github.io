---
title: "Settings"
description: "Scan scope, backups, presets and excluded folders."
sidebar:
  order: 7
---

Access Settings via the Settings tab in the tab bar. All settings are stored in memory for the current Editor session.

![Screenshot](../../../assets/docs/smart-project-optimizer/11.png)

## Scan Scope

Toggle individual analyzers on or off. Disabling a category speeds up the scan and removes it from the Health Score calculation. Use this when you want a focused scan of specific areas.

Include Packages Folder — disabled by default. Enable only to audit third-party package assets. This can add significant noise from assets you do not own.

## Fix Behavior

- **Auto Backup Before Fix**: creates a timestamped folder snapshot before any fix is applied. Strongly recommended to keep this enabled.
- **Backup Folder**: where backup snapshots are saved. Default: Assets/_SPO_Backups.
- **Quarantine Folder**: where assets are moved when using Quarantine mode. Default: Assets/_SPO_Quarantine.

## Display

- **Show Educational Tips**: include low-confidence informational findings. Good for learning but noisy for production audits.
- **Show Low Severity**: toggle Low findings in the issue lists. Hiding them focuses the view on High and Medium issues.

## Default Presets

These presets are used by the Texture and Audio optimizers when you click a batch apply action. They can be changed per-session.

Texture Presets:

- **Low-End Mobile**: 512px max, compressed, no mipmaps, Read/Write off.
- **Mid-Range Mobile**: 1024px max, compressed, mipmaps enabled (default).
- **High-End**: 2048px max, compressed.
- **UI Pack**: Sprite type, 2048px, no mipmaps.
- **Sprite Pack**: Sprite type, 1024px, no mipmaps.

Audio Presets:

- **Mobile**: Vorbis, Streaming for music/ambience, CompressedInMemory + mono for SFX (default).
- **Desktop**: Moderate quality Vorbis.
- **High Quality**: PCM uncompressed, DecompressOnLoad.

## Excluded Folders

Add any project-relative paths here to exclude them from all scans. The following are excluded by default:

- Assets/Plugins
- Assets/StreamingAssets
- Assets/Smart Project Optimizer

:::tip
Add your third-party asset folders here to keep scan results focused on your own code and content.
:::
