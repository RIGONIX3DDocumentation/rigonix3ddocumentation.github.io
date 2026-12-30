---
title: "Ready-made machines"
description: "Four machines you can drag into your level."
sidebar:
  order: 3
---

All four are in `Locomotion System/Prefabs/Interactions`. Drag one into the scene, and its buttons and levers already work.

## Drink Machine

![The character presses the button of a drink machine and a can drops out](../../../../assets/docs/third-person-controller/drink.webp)

Gives back health and stamina. **Health** and **Stamina** set how much, **Reach** how close the player has to be. The event **On Drink** is called at the end.

## Lever Cannon

![A cannon fires and knocks over a stack of crates](../../../../assets/docs/third-person-controller/cannon.webp)

Pull the lever: the fuse burns, the shot knocks over everything inside **Targets** that has a Rigidbody. After **Rebuild After** seconds the targets stand again. A character in the way is thrown over.

## Symbol Lock

![The character turns three drums until they show the right signs and a round door rolls aside](../../../../assets/docs/third-person-controller/symbols.webp)

Three drums have to show the signs above the door. **Code** is the solution, and **New Code Every Time** makes a new one after each round. **Closes After** set to 0 leaves the door open for good.

## Energy Machine

Three rings around a glowing core. One button switches it on, the other one shows the next of its **Shows**. You can add as many shows as you like.

## Use your own button

Every machine has functions that any event can call. Add an entry to **On Interaction Triggered** of your button, drag the machine in and choose one:

| Machine | Functions |
| --- | --- |
| **Drink Machine** | `Dispense` |
| **Lever Cannon** | `Fire` |
| **Symbol Drum** | `Turn` |
| **Energy Machine** | `TogglePower`, `NextShow`, `SetPower` |
| **Button Light** | `Press`, the ring around a button flashes |

All fields: [Machines](../../components/machines/).
