---
title: "Ready-Made Interactions"
description: "Energy machine, lever cannon, symbol lock and drink machine."
sidebar:
  order: 3
---

Ready to use in `Prefabs/Interactions`. You can try them in both playground scenes.

| Name | What it does |
| --- | --- |
| **Energy Machine** | three rings around a core, with three shows. Two buttons use it in the playground |
| **Lever Cannon** | pull the lever: the shot knocks over the crates, later they stand again |
| **Symbol Lock** | turn three drums until they show the signs over the door, then the door rolls aside |
| **Drink Machine** | press the button: a can drops out and gives back health and stamina |

Drag one into the scene. The buttons and levers in it already work.

## How they are built

All of them are the same two parts:

1. "Universal Interactable" on the button or lever: the character walks there and presses or pulls
2. its event "On Interaction Triggered", which calls one method of the machine

Your own button for one of them, or an old button for something new: add an entry to that event, drag the object in and choose the method.

| Machine | Methods |
| --- | --- |
| **Energy Machine** | TogglePower, NextShow, SetPower |
| **Lever Cannon** | Fire |
| **Symbol Drum** | Turn |
| **Drink Machine** | Dispense |
| **Button Light** | Press (the lit ring around a button flashes) |

## Settings that are worth a look

| Name | What it does |
| --- | --- |
| **Universal Interactable** | Stand Precision: smaller = the hand meets a small button better |
| **Energy Machine** | Shows: movement, colour and speed of each one. Add as many as you like |
| **Lever Cannon** | Ball Speed, Fuse Time, Blast, Rebuild After, Throw Force (somebody in the way) |
| **Symbol Lock** | Code, New Code Every Time, Closes After (0 = stays open) |
| **Drink Machine** | Health, Stamina, Reach |

Events for your own game: On Fired (cannon), On Opened and On Closed (lock), On Drink (drink machine). For example: On Opened can give a key or start a cutscene.

All sounds of these machines were made for this asset.
