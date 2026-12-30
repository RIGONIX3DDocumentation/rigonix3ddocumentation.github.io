---
title: "Machines"
description: "Fields of the four ready machines."
sidebar:
  order: 24
---

How to use them: [Ready-made machines](../../guides/ready-made-interactions/). Fields that only hold parts of the model, sounds and effects are already filled in.

## Drink Machine

![Drink Machine in the inspector](../../../../assets/docs/third-person-controller/drink-inspector.webp)

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Can** | Empty |  | The can. It is copied, the original stays hidden. |
| **Slot** | Empty |  | The can falls from here ... |
| **Tray** | Empty |  | ... to here. |
| **Lights** | Empty |  | Lights that flicker while it works. |
| **Colour** | Colour |  | Colour of the lights. |
| **Health** | 50 |  | Health it gives. |
| **Stamina** | 1 | 0 to 1 | Part of the full stamina. |
| **Reach** | 2.5 |  | Metres. Only somebody this close gets the drink. |
| **On Drink** | Event |  | The character has got the drink. |

Also there: **Sparkle**, **Sound**, **Drop Sound**, **Drink Sound**. They hold the parts, sounds and effects.

## Lever Cannon

![Lever Cannon in the inspector](../../../../assets/docs/third-person-controller/cannon-inspector.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Carriage** | Empty | Rolls back when it fires. |
| **Muzzle** | Empty | The shot leaves from here, along its blue arrow. |
| **Ball** | Empty | The ball. |
| **Ball Speed** | 24 | Metres per second. |
| **Fuse Time** | 1.1 | Seconds the fuse burns. |
| **Recoil** | 0.45 | Metres it rolls back. |
| **Targets** | Empty | Everything in here with a Rigidbody is a target and is put back later. |
| **Rebuild After** | 6 | Seconds until the targets stand again. |
| **Blast** | 7 | How hard the targets fly apart when the shot hits one of them (metres per second). |
| **Blast Radius** | 2.5 | Metres around the hit that fly apart. |
| **Throw Force** | 450 | Push on a character that is hit. |
| **Hit Damage** | 20 | The most health it costs to be hit by the ball. It never kills. |
| **Impact** | Empty | Plays where the shot hits the targets. |
| **On Fired** | Event | Event of the shot. |

Also there: **Fuse**, **Fire**, **Smoke**, **Flash**, **Sound**, **Fuse Sound**, **Shot Sound**, **Hit Sound**, **Rebuild Sound**. They hold the parts, sounds and effects.

## Symbol Lock

![Symbol Lock in the inspector](../../../../assets/docs/third-person-controller/symbol.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Drums** | Empty list | In the same order as the signs over the door. |
| **Signs** | Empty list | Where the code is shown. One place per drum. |
| **Code** | 3 entries | The code. Numbers of the symbols, 0 is the first one. |
| **New Code Every Time** | On | A new code every time the door has closed. |
| **Door** | Empty | The door that rolls aside. |
| **Roll Aside** | 1.95 | Metres the round door rolls to the side. |
| **Door Radius** | 1 | Half the size of the door, so that it turns the right way. |
| **Seconds To Open** | 2.6 | Seconds the door needs. |
| **Closes After** | 14 | Seconds until it closes again. 0 = stays open. |
| **Treasure** | Empty | Rises and turns when the door is open. |
| **On Opened** | Event | The door is open. |
| **On Closed** | Event | The door is closed. |

Also there: **Sparkle**, **Glow**, **Sound**, **Solved Sound**, **Door Sound**. They hold the parts, sounds and effects.

## Energy Machine

![Energy Machine in the inspector](../../../../assets/docs/third-person-controller/energy.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Rings** | Empty list | From the big one to the small one. |
| **Glowing Slot** | 2 | Which material of a ring glows. |
| **Bolts** | Empty list | Lightning between the core and the rings. |
| **Starts On** | Off | It is on when the game starts. |
| **Height** | 1.75 | Metres above the base in which everything floats. |
| **Seconds To Start** | 2.2 | Seconds until it has its full power. |
| **Brightness** | 2.5 | How bright it glows. |
| **Shows** | 3 entries | The shows. Each one has a movement, a colour and a speed. |

Also there: **Core**, **Lights**, **Glow**, **Sparks**, **Hum**, **Effects**, **Start Sound**, **Stop Sound**, **Change Sound**. They hold the parts, sounds and effects.
