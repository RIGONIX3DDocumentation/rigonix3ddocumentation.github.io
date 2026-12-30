---
title: "Parkour System"
description: "Vaulting, climbing, wall running, ropes, beams and flips."
sidebar:
  order: 1
---

Addon for the Rigonix Third Person Controller. Nothing else is needed.

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/Parkour_Showcase** | a practice yard with a sign at every station, and a run over the roofs. R brings you back to the last station. |
| **Scenes/Parkour_Level** | one way through a town in the water, from start to finish, with every move, checkpoints, hints and a clock. R = last checkpoint, T = from the start. Falling into the water brings you back to the last checkpoint. Its script (ParkourLevel) is a good start for a level of your own. |

## Add it to your character

Tools > Rigonix > Parkour > Setup, choose the character, press "Add Parkour". Done. It adds one component. The Animator Controller and all settings of the character stay as they are. "Remove Parkour" in the same window, or removing the component, takes it away again.

## Keys

They are the keys of the character's Input tab.

| Key | Action |
| --- | --- |
| **Jump** | vault, climb up, grab an edge, run along or up a wall, hop to the next edge, jump over a gap, flip in the air (pull the stick back for a back flip) |
| **Sprint** | run at something: low obstacles are taken without pressing anything. On a rope it means swinging: hold it, push the stick, JUMP when it swings forwards. |
| **Crouch** | let go, climb down from a brink or onto a ladder, spin off a wall |
| **Stick** | along the edge and around corners. Hold it up to pull yourself up. Away from the wall + Jump leaps to the wall behind you. |

## Your level

Everything with a collider can be vaulted, climbed and run along. No tags, layers or markers. Only these need an object, from the Setup window or GameObject > Rigonix Parkour: Ladder, Rope, Climbing Wall, Zip Line, Swing Bar, Narrow Ledge and Beam.

"Build Model" on them makes a simple model that fits, or use your own. Something must not be climbed? General > the layers of the parkour component.

A rope bends and swings by itself. Its length, how hard it swings and how soon it rests are on the object. A zip line has a handle that rolls along. Without "Handle" the hands hold the line itself. Bars and ropes one after the other: up to 6 m apart, a jump aims for the next one.

## Beams

Walk onto the end of a beam and the character walks along it, one foot in front of the other. It also lands on a beam out of a jump. Pull back to turn round, JUMP leaves it, CROUCH hangs from it.

Now and then it loses its balance. Who saves it is your choice (Beams tab, or on a single beam):

| Name | What it does |
| --- | --- |
| **By Itself** | it only looks dangerous, the character always catches itself |
| **Player** | push the stick to the other side in time (an arrow shows it), or it falls and catches the beam with its hands. "Catch The Beam" off: it falls all the way down. |
| **Never** | no wobbling at all |

Your own model, a pipe, a plank, a rail: put the Parkour Line component on it, choose Beam and press "Fit To My Model". The line then runs along the middle of its top. Beams may go up and down.

## Hands and feet

They are not part of the animations. After the animation has played, every hand closes around the rung, rope, bar or edge it holds, finger by finger, and every foot stands on what is there. They go from hold to hold in steps. So your own ladder with other distances fits without a new animation. General > Hands And Feet On The Level: how fast they take hold, how tight the fingers close, how much the body sways, how far the head looks around. It needs a humanoid with finger bones for the fingers, everything else works without.

## Sounds

They are in Sounds/Default Parkour Sounds and linked in the Move Set, so every character that uses the moves has them. Hands and feet are heard when they really touch something, also with your own animations. Stone, metal and wood are told apart by the names of material, texture and tag; the words are in the same asset. Ladders, lines and bars can also be set by hand ("Surface"). Use your own clips: duplicate the asset, change it and link it in your Move Set. All sounds are free for commercial use (CC0), see Sounds/Third-Party Notices.txt.

## Settings

Tabs of the component.

| Setting | What it does |
| --- | --- |
| **General** | speed of all moves, how early a press counts, how fast the hands take hold |
| **Vault** | heights and reach, vaulting by itself while sprinting |
| **Ledges** | reach, shimmy speed, hops |
| **Climbing** | ladders, ropes and climbing walls |
| **Wall Run** | speed, how long, jumping off |
| **Beams** | speed, balance, time to react, the arrow, catching the beam |
| **Tricks** | gap jumps, help from bar to bar, landing roll, flips and how fast they turn |
| **Sounds** | how loud: hands and feet, body, voice, ropes and lines, wind |

Every group can be switched off. All heights grow and shrink with the size of the character.

## Your own animations

Create > Rigonix > Parkour > Move, drop in a humanoid clip and press "Read Clip". It finds the path of the body and the moment the hands touch. The preview shows both and lets you correct them. Then put the move into the list of a Move Set (Moves/Default Parkour Moves is a good start: duplicate it, so an update never overwrites yours). A vault says for which heights, depths, speeds and angles it is meant. If several fit, one of them is taken, not the same one twice in a row.

## From your scripts

```csharp
using Rigonix.Parkour;
var parkour = GetComponent<RigonixParkour>();
parkour.State, parkour.IsBusy             // what the character is doing
parkour.OnStateChanged                    // called when that changes, for sounds or effects
parkour.lines.SwingAngle                  // how far it swings on a bar
parkour.beam.OnWobble, beam.OnFall         // when the balance goes, -1 = left, 1 = right
parkour.beam.Push()                       // a gust of wind: it wobbles at the next step
parkour.BringTo(position, rotation)       // to a checkpoint, also out of a ragdoll or after death
parkour.sounds.OnPlayed                   // called with every clip that is played
parkour.Finish(Vector3.zero)              // lets go at once, for example when it is hit
```

Cameras follow the root of the character. It stays calm in every move, only the body goes up and down.
