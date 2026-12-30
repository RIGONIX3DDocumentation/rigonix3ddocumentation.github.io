---
title: "Category Analyzers"
description: "What each analyzer looks for."
sidebar:
  order: 4
---

Each category tab shows findings specific to that system area. The toolbar at the top of each tab lets you search, filter by severity, show/hide resolved items, and apply all available auto-fixes at once.

## Textures

The Texture Analyzer scans every Texture2D asset in your project for the following issues:

- **Read/Write enabled**: doubles GPU memory usage. Auto-fixable, Quick Win.
- **Mipmaps enabled on Sprite textures**: adds ~33% memory overhead unnecessarily.
- **Max size above 2048**: large textures cause memory pressure on mobile.
- **Uncompressed textures**: uncompressed formats are 4–8x larger than compressed equivalents.
- **Non-power-of-two (NPOT) dimensions**: may block compression on some platforms.

When you expand a texture finding, a live preview of the texture is shown alongside its dimensions, format, mip count, and estimated raw memory size. A Ping and Select button let you jump to the asset instantly.

![Texture finding expanded — showing 80x80 thumbnail, dimensions, format, Ping/Select buttons](../../../assets/docs/smart-project-optimizer/06.png)

## Audio

The Audio Analyzer scans every AudioClip for import setting problems:

- **Long clips set to DecompressOnLoad**: fully decompressed at load time wastes memory.
- **Stereo clips suitable for mono**: halving channels halves memory for SFX.
- **Sample rate above 44100 Hz**: unnecessary quality for game audio.
- **Preload Audio Data on long clips**: increases startup time and memory.

## Code

The Code Analyzer parses all C# scripts in your project and identifies common Unity performance anti-patterns. Every finding is labelled with a confidence level:

| Pattern | Confidence | Why It Matters |
| --- | --- | --- |
| GetComponent in Update | Confirmed Risk | Expensive call in the hot path. Cache in Awake/Start instead. |
| GameObject.Find at runtime | Likely Risk | O(n) search over all objects. Cache references at startup. |
| Empty Update/LateUpdate | Confirmed Risk | Unity still calls these every frame even when empty. |
| Debug.Log in production | Confirmed Risk | Allocates strings and causes GC pressure. |
| String-based Animator params | Likely Risk | Use Animator.StringToHash() cached IDs instead. |
| String-based Shader properties | Suggestion | Use Shader.PropertyToID() for performance. |
| new WaitForSeconds in coroutine | Likely Risk | Creates heap allocations each coroutine restart. |
| LINQ usage | Educational Tip | Avoid LINQ in Update or other hot paths. |
| Instantiate/Destroy pattern | Likely Risk | Use object pooling to avoid GC spikes. |
| Runtime AddComponent | Suggestion | Pre-attach components and enable/disable instead. |

![Screenshot](../../../assets/docs/smart-project-optimizer/07.png)

## Rendering

- **Too many realtime lights in a scene**: each adds a full per-frame lighting pass.
- **Multiple shadow-casting lights**: each doubles draw calls for shadow receivers.
- **Large objects missing LOD Groups**: renders at full detail regardless of camera distance.
- High pixel light count in Quality Settings.
- **Shadow distance above 50m**: expensive on mobile.
- All shadow types enabled in Quality Settings.

![Screenshot](../../../assets/docs/smart-project-optimizer/08.png)

## UI

- **Large single Canvas with many graphics**: any change triggers a full rebuild.
- **Excessive non-interactive raycast targets**: wastes input system cycles every frame.
- **Nested LayoutGroups**: cascades layout recalculations during UI changes.
- **Deep Mask chains**: compounds stencil buffer operations.
- Invisible full-screen panels hidden via alpha=0 — still causes GPU overdraw.

:::tip
Split your UI Canvas into a static Canvas (never changes) and a dynamic Canvas (changes frequently). This dramatically reduces rebuild cost.
:::

## Physics

- **Fixed Timestep below 0.016s**: runs physics more times per frame.
- **Dense collision matrix**: too many active layer pairs increases solver work.
- **MeshColliders on moving Rigidbodies**: extremely expensive for dynamic objects.
- Large Rigidbody count in a scene.
- **Heavy logic inside FixedUpdate**: amplified cost when frame rate drops.

## Animation

- Animator Controllers with more than 50 states.
- Controllers with more than 5 layers.
- **FBX mesh optimization disabled**: Unity can reduce vertex count on import.
- Animation clips not using Optimal compression.
- More than 20 simultaneously active Animators in one scene.

## Memory

- Oversized textures (above ~8MB uncompressed).
- **Multiple textures with identical dimensions**: potential duplicate or atlas candidates.
- Boxing-prone code patterns.
- String concatenation in potentially hot code paths.
- Incremental GC not enabled in Player Settings.

## Unused Assets

The Unused Asset Analyzer builds a dependency graph from all build-settings scenes, every scene in the project, all prefabs, ScriptableObjects, the active render pipeline asset, Resources folders, and sprite atlases. Assets not reachable through any tracked path are flagged as possibly unused.

:::caution
Unused asset detection can never be 100% certain. Assets loaded dynamically via string paths (Resources.Load, Addressables, AssetBundles) may not appear in the static dependency graph. Always review before deleting — use Quarantine instead of Delete.
:::

The following are never flagged, regardless of dependency status:

- .asset files (ScriptableObjects, render pipeline assets, volume profiles).
- URP/HDRP assets, renderer assets, volume profiles.
- Resources folder contents.
- Addressables, StreamingAssets, Plugins, Packages.
- InputActions, Samples, Gizmos, Editor Default Resources.
- All code and shader files.

![Screenshot](../../../assets/docs/smart-project-optimizer/09.png)

## Missing Scripts

The Missing Script Detector scans all prefabs and build-settings scenes for null MonoBehaviour references (broken script components). These appear as a pink/empty script slot in the Inspector.

For each affected asset it shows the number of broken objects and their names. The Fix button calls GameObjectUtility.RemoveMonoBehavioursWithMissingScript, which is Unity's official API for this operation. Undo support is provided.

![Screenshot](../../../assets/docs/smart-project-optimizer/10.png)

## Build Settings

- Scripting backend set to Mono instead of IL2CPP on mobile — IL2CPP is faster and produces smaller builds.
- **Managed stripping disabled**: includes unused code in the build.
- **Development Build enabled**: adds profiler overhead to a release build.
- **Auto Graphics API selection**: may include unnecessary legacy APIs.
- Unity splash screen enabled (informational).
