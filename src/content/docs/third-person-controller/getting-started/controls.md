---
title: "Controls"
description: "All keys for keyboard, mouse, gamepad and touch."
sidebar:
  order: 3
---

## Keyboard, mouse and gamepad

| Action | Keyboard and mouse | Xbox | PlayStation |
| --- | --- | --- | --- |
| Move | W A S D or arrows | Left stick | Left stick |
| Look | Mouse | Right stick | Right stick |
| Sprint | Left Shift | Press left stick | L3 |
| Jump | Space | A | Cross |
| Crouch | C | B | Circle |
| Prone | Z | D-pad down | D-pad down |
| Roll | Q | RB | R1 |
| Slide | T | LB | L1 |
| Aim | Right mouse button | LT | L2 |
| Interact | E | X | Square |
| Use item | E | X | Square |
| Drop item | G | Y | Triangle |
| Next or previous item | Mouse wheel | D-pad right or left | D-pad right or left |
| Blink (short teleport) | U | Press right stick | R3 |
| Emote menu | B | D-pad up | D-pad up |

![A gamepad with the names of all actions](../../../../assets/docs/third-person-controller/gamepad.webp)

A light push on the stick walks, a full push runs. The point in between is **Locomotion > Analog Walk Threshold**.

## Touch

![The touch controls: a stick on the left, buttons for moves on the right](../../../../assets/docs/third-person-controller/mobile.webp)

The touch buttons show up when **Input > Control Scheme** is set to **Mobile**. See [Mobile controls](../../guides/mobile-controls/).

## Change the keys

**With the new Input System** (the ready character uses it):

1. Open the asset `Third_Person_Controller_Input` in `Locomotion System/Input System`.
2. Choose an action, then its key, and pick another one under **Path**.
3. Press **Save Asset**.

**With the old Input Manager:**

1. Set **Input > Input Backend** to **Legacy Input Manager**.
2. The cards **Keyboard Bindings** and **Gamepad Bindings** show all keys. Choose others there.

The names in prompts and in the list of keys change by themselves.
