---
title: "Technical Details"
description: "Compatibility, builds and performance."
sidebar:
  order: 9
---

## Compatibility

- Unity 2021.3 LTS and newer (all LTS and Tech Stream versions)
- Compatible with Unity 6 and all current Unity versions
- Works with all render pipelines: Built-in, URP, and HDRP
- **All target platforms**: the package is editor-only and excluded from builds

## Zero Build Impact

This is a critical feature for production projects:

- The entire package is editor-only (Assembly Definition with includePlatforms: ["Editor"])
- No runtime scripts or assemblies are included in builds
- Zero increase in build size
- Zero risk of build failures
- Zero runtime performance impact
- Safe to include in any project regardless of target platform (PC, Mobile, Console, WebGL, VR)

## Architecture

- Built on Unity's IMGUI system using EditorWindow, SerializedObject, and SerializedProperty
- ScriptableObject-based profile system for data persistence
- Modular field drawer architecture: FieldDrawerBase abstract class with FieldDrawerRegistry for type discovery
- AudioClip preview uses reflection on Unity's internal AudioUtil class with safe try/catch fallbacks

## Performance

Inspector Designer Pro is designed for zero editor lag:

- **No per-frame texture allocations**: uses a cached Dictionary&lt;int, Texture2D> for color textures
- Rounded button corners rendered via Handles.DrawSolidDisc (no texture generation or GC pressure)
- Custom dropdown arrows via Handles.DrawAAConvexPolygon (zero allocation per frame)
- Style overrides use temporary GUIStyle modifications, restored immediately after drawing
- Lightweight IMGUI drawing with minimal overhead

## Package Contents

- ~35 editor-only C# scripts organized in Editor/ subdirectory
- 7 built-in preset themes
- 4 demo MonoBehaviour scripts for testing (RPGCharacter, WeaponSystem, EnvironmentSettings, AIBehavior)
- Built-in Unity icon library integration
- Clean namespace: InspectorDesignerPro
- Single Assembly Definition scoped to Editor platform
- No third-party dependencies
