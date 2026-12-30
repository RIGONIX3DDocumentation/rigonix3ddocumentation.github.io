---
title: "Cinemachine Integration"
description: "Drive framing with a Cinemachine rig while keeping Rigonix's stance and aim flow."
sidebar:
  order: 1
  label: "Cinemachine"
---

Rigonix ships its own third-person camera (`rCameraController`), but you can drive framing through **Cinemachine 3.x or newer** instead — and keep every stance, aim, and sprint transition working exactly as before. The integration is built on a camera *seam*, so the core never depends on Cinemachine being installed.

## How the seam works

Camera behaviour hides behind an interface, `IRigonixCameraRig`, with a shared base, `RigonixCameraRigBase`. The controller talks to the rig in **named states** ("Normal", "Crouch", "Aim", "Sprint", …) pushed onto a small **priority stack**, rather than commanding a specific camera. `rCameraController` is just one implementation of that interface; a Cinemachine rig is another. Whoever's on top of the stack wins.

1. Locomotion fires an event, for example `OnAimingChanged`.
2. `RigonixController` pushes or pops the state on `IRigonixCameraRig`.
3. The built-in camera or your Cinemachine rig frames that state.

Because the controller only ever speaks in state keys, swapping the built-in camera for Cinemachine changes *nothing* upstream — locomotion still just fires `OnStanceChanged`, `OnAimingChanged`, `OnSprintChanged`.

## It's optional by construction

The integration compiles only when Cinemachine is present. Rigonix auto-detects the package (via `RigonixCinemachineDefines`) and sets a scripting define; all Cinemachine-specific code sits behind `#if` guards. No Cinemachine in the project? Everything still builds and the built-in camera is used.

## Setup

### 1. Install Cinemachine

Window → Package Manager → install **Cinemachine** (3.x or newer). Rigonix detects it and enables the integration define automatically — give Unity a moment to recompile.

### 2. Add a CinemachineCamera per state

Create a `CinemachineCamera` for each framing you want — typically Normal, Crouch, Prone, Aim, and Sprint. Frame each one the way that state should look (distance, shoulder offset, FOV).

### 3. Add the Rigonix Cinemachine rig

Add the Rigonix Cinemachine rig component (the `RigonixCameraRigBase` implementation for Cinemachine) and map each **state key** to its `CinemachineCamera`. This is what teaches the rig which vcam represents "Aim," "Crouch," and so on.

### 4. Point the controller at the rig

Assign the Cinemachine rig as the character's camera rig instead of `rCameraController`. Since both implement `IRigonixCameraRig`, the controller doesn't know or care which one it's driving.

### 5. Press Play

Crouch, aim, and sprint — Cinemachine now blends between your vcams, driven by the same Rigonix state changes. Tune the blends in Cinemachine's Blend settings.

:::tip
Because framing lives in Cinemachine now, you get its whole toolbox for free — noise/shake, custom blends, dolly tracks, impulse sources — without Rigonix having to reimplement any of it.
:::

:::note
**State priority:** camera states are a stack. A transient state (like Aim) pushed on top overrides the base stance state and pops cleanly when it ends, returning to whatever was underneath. This is why aiming while crouched returns you to the crouch framing, not the standing one.
:::
