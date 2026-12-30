---
title: "Trigger zones"
description: "Areas with tips, rules and events."
sidebar:
  order: 7
---

A zone can show a tip, make the character crouch, or call your events. One component does it all: **Rgx Trigger Zone**.

![A crouching area with its zone in the Scene view](../../../../assets/docs/third-person-controller/scene_zone.webp)

## Make a zone

1. Create an empty object and add a **Box Collider**. Make it as big as the area.
2. Add **Rigonix > Rigonix Area Trigger Zone**.
3. Leave **Allowed Tags** at `Player`.

The zone is drawn in the Scene view, together with its rule.

## Show a tip

1. Switch **Show Area Tip** on.
2. Type the text into **Area Tip**, for example `Hold <b>Shift</b> to sprint`.
3. **Tip Duration** hides it after some seconds. 0 = as long as the player is inside.

## Make the character crouch

Set **Area Rule** to **Crouch Only**. Good for vents and low tunnels. The character stands up again when it leaves, but only if there is room above the head.

| Area Rule | What happens inside |
| --- | --- |
| **None** | Only tips and events |
| **Walk Only** | The character walks. Good for shops and dialogues |
| **Crouch Only** | The character crouches |
| **Strafe Movement** | The character faces the camera, or never does |

## Call something

The events **On Enter**, **On Exit** and **On Stay** can call every function. Some ideas:

- Open a door: **WalkThroughDoor > OpenByItself ()**
- Start a timeline, music or a light
- Save a checkpoint, see [Death and respawn](../death-and-respawn/)

Switch **One Shot** on when it should happen only once.

## Other small areas

| Component | What it does |
| --- | --- |
| **Health Trigger** | Hurts or heals the character, once or again and again |
| **Teleporter** | Brings the character to another place with the interact key |
| **Focus Area** | The character looks at something while inside |
| **Ragdoll Activator** | Something that throws the character over, like the swinging balls |
| **Boulder Interaction** | The seesaw of the demo |

All fields: [Trigger zones and areas](../../components/trigger-zones/).
