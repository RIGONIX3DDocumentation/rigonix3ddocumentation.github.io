---
title: "FAQ and Troubleshooting"
description: "Questions and answers."
sidebar:
  order: 9
---

## Frequently Asked Questions

### Will this tool automatically fix everything?

No. Smart Project Optimizer is a guided optimization suite, not a magic button. Auto-fixes are provided only for clearly safe, reversible changes. Higher-risk improvements are surfaced as suggestions with explanations so you can make an informed decision.

### Can I run a scan on just one category?

Yes. In the Settings tab, disable all categories except the one you want, then run a scan. The Health Score will only reflect enabled categories.

### The scan flagged a file I know is used. What do I do?

Click Skip on that finding. It will be crossed out and excluded from the score. The most common cause is an asset loaded dynamically at runtime via Resources.Load, Addressables, or a custom asset bundle system. You can also add the folder to the Excluded Folders list in Settings to prevent it appearing in future scans.

### Are changes reversible?

All import-setting changes (textures, audio) are reversible through Unity's own reimport workflow. With Auto Backup Before Fix enabled, a snapshot is created before any batch operation. For unused asset quarantine, assets are moved (not deleted) and can be restored from the quarantine folder.

### Does this work with URP and HDRP?

Yes. The tool is render-pipeline agnostic. URP and HDRP-specific assets (renderer assets, volume profiles, pipeline assets) are automatically whitelisted and will never be flagged as unused.

### Does it slow down the Unity Editor?

The scan runs on demand only — it does not add any runtime overhead or Editor update loops. The scan duration depends on project size, typically 5–30 seconds. The window uses standard IMGUI and has no persistent performance cost.

## Troubleshooting

### The window shows no results after scanning

- Ensure at least one scene is added to Build Settings (File > Build Settings).
- Check that the scan categories are enabled in Settings.
- Check the Unity Console for any SPO-prefixed error messages.

### A fix was applied but nothing changed in the project

- Some import-setting changes require Unity to reimport the asset. This happens automatically but may take a moment in large projects.
- If the issue reappears on re-scan, the importer may have reverted the setting. Check if a .meta file override is in version control.

### Compilation errors after import

- Ensure your project is on Unity 2020.3 LTS or newer.
- If you have a custom Assembly Definition that excludes Editor assemblies, check that SmartProjectOptimizer.Editor.asmdef is being included.
- Try Assets > Reimport All if errors persist after a clean import
