---
title: "Feature Matrix"
description: "All features at a glance."
sidebar:
  order: 6
---

| Feature | Incl. | Risk | Description |
| --- | --- | --- | --- |
| Optimization Health Score | Yes | Safe | Converts scan results into a score out of 100 with category breakdowns and estimated gains. |
| Quick Wins Mode | Yes | Safe | Surfaces only safe one-click improvements. Never includes destructive changes. |
| Texture Optimizer | Yes | Low | Batch-applies compression, max size, mipmaps, and Read/Write settings via Unity reimport. |
| Audio Optimizer | Yes | Low | Reimports audio by category using load type, compression, mono, and sample rate presets. |
| Code Analyzer | Yes | Low | Parses scripts for 10 anti-patterns with confidence labelling. |
| Rendering Diagnostics | Yes | Medium | Warns about lights, shadows, LOD, and quality settings. Partial auto-fix. |
| UI Analyzer | Yes | Medium | Detects Canvas rebuild risks, raycast overhead, and layout group issues. |
| Physics Audit | Yes | Medium | Flags mesh colliders, Rigidbody counts, collision matrix, and FixedUpdate weight. |
| Animation Audit | Yes | Low | Reviews controller complexity, FBX settings, and active Animator counts. |
| Memory Assistant | Yes | Medium | Flags oversized textures, duplicates, and GC-prone code. Recommends Incremental GC. |
| Unused Asset Cleaner | Yes | Medium | Dependency-graph detection. Never hard-deletes. Quarantine and restore workflow. |
| Missing Script Detector | Yes | Safe | One-click removal of null MonoBehaviour references. Undo supported. |
| Build Settings Optimizer | Yes | Low | IL2CPP, stripping, Development Build, and Graphics API checks. |
| Benchmark Snapshots | Yes | Safe | Save before/after snapshots with notes. Visual score comparison in history table. |
| Report Export | Yes | Safe | Export findings as Markdown, CSV, or HTML to Assets/_SPO_Reports/. |
