---
title: "Trigger zones and areas"
description: "Rgx Trigger Zone and the small helper areas."
sidebar:
  order: 23
---

Step by step: [Trigger zones](../../guides/trigger-zones/).

## Rgx Trigger Zone

<details>
<summary>See it in the inspector</summary>

![Rgx Trigger Zone with a tip and a rule](../../../../assets/docs/third-person-controller/zone.webp)

</details>

| Field | Default | What it does |
| --- | --- | --- |
| **Detection Mode** | Trigger | **Trigger** for zones people walk into. **Collision** for solid things. **Both** for either. |
| **Auto Configure Collider** | On | Sets **Is Trigger** of the collider to fit the mode. |
| **Use Tag Filter** | On | Only objects with one of the tags below count. |
| **Allowed Tags** | Player | The tags. Usually `Player`. |
| **Allowed Layers** | Everything | Only these layers count. |
| **Require Rigonix Character** | On | Only characters of this asset count. Off for a zone that also reacts to other things. |
| **Local Player Only** | Off | Only the player at this computer counts. |
| **Trigger Enabled** | On | Off = the zone does nothing. |
| **One Shot** | Off | Works once, until `ResetOneShot()` is called. |
| **Enter Delay** | 0 | Seconds until **On Enter** is called. The rule starts at once. |
| **Exit Delay** | 0 | Seconds until **On Exit** is called. The rule ends at once. |
| **Stay Interval** | 0 | Seconds between two calls of **On Stay**. 0 = never. |
| **Area Rule** | None | What the character may do inside: **None**, **Walk Only**, **Crouch Only** or **Strafe Movement**. |
| **Walk Lock Sprint** | On | Walk Only: also no sprint. |
| **Force Crouch Every Frame** | On | Crouch Only: goes down again when the player tries to stand up. |
| **Crouch Lock Jump** | On | Crouch Only: no jumping. |
| **Crouch Lock Sprint** | On | Crouch Only: no sprint. |
| **Stand Up On Exit** | On | Crouch Only: stands up when leaving. |
| **Strafe Mode** | Force Strafe | Strafe Movement: **Force Strafe** or **Force Free**. |
| **Strafe Force Walk** | On | Strafe Movement: also walk. |
| **Enforce Every Frame** | On | Sets the rule again in every frame, because other scripts may change it. Leave it on. |
| **Restore On Exit** | On | Gives the character its old settings back when it leaves. Leave it on. |
| **Show Area Tip** | Off | Shows a text on the screen. |
| **Area Tip** | Empty | The text. Rich text works: `<b>Hold</b> <color=#FFCC00>C</color>`. |
| **Tip For Local Player Only** | On | Only the player at this computer sees the tip. |
| **Tip Delay** | 0 | Seconds until the tip appears. |
| **Tip Duration** | 0 | Seconds until the tip disappears. 0 = when the player leaves. |
| **Clear Tip On Exit** | On | Hides the text when leaving. |
| **Expose Events** | On | Shows the events below. |
| **On Enter** | Event | Something came in. Sends its collider. |
| **On Exit** | Event | Something went out. |
| **On Stay** | Event | Called again and again while something is inside. |
| **On Character Enter** | Event | A character came in. Sends its Core. |
| **On Character Exit** | Event | A character went out. |
| **Draw Gizmos** | On | Draws the zone in the Scene view. |
| **Draw Label** | On | Also writes its rule there. |
| **Gizmo Tint** | Colour | Colour of the drawing. |

| Function | What it does |
| --- | --- |
| `EnableTrigger()`, `DisableTrigger()` | Switches the zone on and off |
| `ResetOneShot()` | A One Shot zone works once more |
| `SetAreaTip(text)` | Changes the tip |

## Health Trigger

![Health Trigger](../../../../assets/docs/third-person-controller/healthtrigger.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Effect Type** | Damage | **Damage** takes health, **Heal** adds it, **Set Health** sets it to the amount. A dead character is not changed. |
| **Amount** | 10 | How much each time. For Set Health the new value. |
| **Continuous Effect** | Off | On = again and again while the character is inside. Off = once. |
| **Animation State Name** | Empty | State in the third animator layer (UpperBody) that plays inside, for example `Sneezing`. |
| **Clip To Play** | Empty | Sound each time. Empty = the hurt sound of the character for damage, no sound for the others. |
| **Effect Rate** | 1 | Seconds between two hits. |

## Teleporter

| Field | Default | What it does |
| --- | --- | --- |
| **Teleportation Location** | Empty | Empty object at the place the character comes out. |

## Focus Area

| Field | Default | What it does |
| --- | --- | --- |
| **Focus Item** | Empty | What the character looks at while inside. |
| **Is In Focus** | Off | Shows if it is active. |

## Walk Only Area Trigger

| Field | Default | What it does |
| --- | --- | --- |
| **Lock Spriniting Too** | On | Also no sprint. |

## Strafe Locomotion Area

No fields. The character strafes inside. **Rgx Trigger Zone** can do the same and more.

## Ragdoll Activator

Put it on something that hits the character, like a swinging ball.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Takes Speed** | 1 | 0 to 3 | How much of the speed of this thing the character gets. 1 = flies off just as fast. |
| **Lift** | 2.5 |  | Metres per second upwards. The character flies instead of being dragged over the floor. |
| **Launch Force** | 100, 500, 300 |  | An extra push, always in the same direction of the world, in newton seconds. 700 throws the character with about 10 metres per second. |
| **Hit Damage** | 20 |  | The most health one hit costs, together with the fall after it. It never kills. |

## Boulder Interaction

The seesaw of the demo: a boulder falls on one end and throws the character up.

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Boulder Object** | Empty |  | The boulder. |
| **Drop Height** | 10 |  | Metres above the seesaw from where the boulder falls. |
| **Seasaw** | Empty |  | The plank. It turns around its middle. |
| **Player Spawn Point** | Empty |  | Where the character stands, on the other end of the seesaw. A child of the plank. |
| **Randomness** | 0.6 | 0 to 1 | How different every flight is: direction, height, distance and spin. 0 = always the same, 1 = very different. Never towards a wall. |
| **Throw Height** | 7 |  | How many metres the character flies up. |
| **Throw Distance** | 4 |  | How many metres away from the seesaw the character lands, about. |
| **Spin** | 200 |  | How fast the body turns over in the air, in degrees per second. 0 = not at all. |
| **Fall Damage** | 15 |  | The most health the whole fall costs. It never kills. |
| **Player** | Empty |  | Optional. Empty = whoever with the Player tag comes here. |

## Cave Area Trigger

Changes the sound inside a cave.

| Field | Default | What it does |
| --- | --- | --- |
| **Cave Audio** | Empty | Sound of the cave. |
| **Fade Speed** | 2 | How quickly it fades in and out. |
| **Heavy Breath Interval** | 6 | Seconds between two scared breaths of the character. |
| **Cave Mask** | Nothing | Layers that count as the roof of the cave. |
| **Ceiling Check Distance** | 50 | How far above the character it looks for a roof, in metres. |
