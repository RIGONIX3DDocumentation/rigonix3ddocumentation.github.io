---
title: "Movement Feel"
description: "Starts, stops, turns, curves, planted feet and random idles."
sidebar:
  order: 4
---

Makes walking, running and standing look natural: feet that fit the speed, real starts, stops and turns, a body that leans into curves, and random idles. It is part of the controller and already switched on. Every part can be switched off by itself.

Find it here: **Player > Rigonix Controller > Movement Feel**.

## The speed of your character

Set Walk Speed, Run Speed and Sprint Speed on the Locomotion tab to whatever your game needs. The animations adapt to it:

- The steps get quicker or slower with the real speed of the character, also against a wall.
- A speed between two animations mixes them. Walking at 3 m/s looks like an easy jog.
- Far away from every animation you decide what happens, with "Slowest" and "Fastest". High value: the feet always fit, but the legs move very fast. Low value: calm legs, the feet slide a little.
- A note in the inspector tells you when a speed is far from the animation. It is only a hint.

"Speed Up Time" and "Slow Down Time" on the Locomotion tab set how heavy the character is while moving.

Feet Match Speed > Enabled off = every animation plays at its own speed, like before.

## Planted feet

A foot on the ground stays where it is until it is lifted, also while two animations blend.

| Name | What it does |
| --- | --- |
| **Reach** | the most metres a foot is held back. After that it takes a small step |
| **Let Go Time** | seconds until a lifted foot is back in the animation. Higher = softer |
| **While Fighting** | also in attacks, hits and finishers, when an enemy or a wall holds the body back |
| **Fighters Who Use It** | only the player, or everyone |

## Curves

On a curve the character runs a real curve animation: the outer foot reaches farther, the body leans in. How much of it plays follows the path, from a wide bend to a tight one.

| Name | What it does |
| --- | --- |
| **Most Turn Speed** | the most degrees per second a moving character turns. Lower = wider curves, higher = quicker answer, 0 = no limit |
| **Quickest Steps** | curve animations take shorter steps, so the legs move faster. This is the limit |
| **Softness** | seconds until the animation follows the path |

At a full sprint only a part of the curve animation fits, the rest is lean. Curves are for free walking and running. Aiming and strafing have their own animations.

Your own curve clips: select the clip set, "Curves". Use loops that bend to the RIGHT, the left side is mirrored. "Wide" is needed, "tight" is optional. Then press "Measure All Clips". Both feet should step at the same moment as in the straight loop. If not, change "Cycle Offset" in the import settings of the clip. Empty fields = no curve animations, the body only leans.

## Starts, stops and turns

While one of them plays, the body moves with the steps of the animation. Any new input ends it at once.

| Name | What it does |
| --- | --- |
| **Starts, Stops** | on or off. Off = the character only gets faster and slower, see "Speed Up Time" and "Slow Down Time" on the Locomotion tab |
| **Run Start Time** | seconds from standing until almost full walk or run speed. Lower = quicker answer |
| **Sprint Start Time** | the same for a sprint. Lower = a stronger boost |
| **Stop Time** | seconds of brake steps until the character stands. Higher = also a longer way |
| **Sprint Rolls On** | metres a sprinter still runs on before the brake steps |
| **Settle Time** | seconds the end of a stop melts into the standing pose |
| **Stop From Speed** | a slower character simply stands still |
| **Turns** | plants a foot and turns, when you suddenly go the other way |
| **Walk / Run Turn Angle** | from which angle on. Smaller changes are normal curves |
| **Turn Time** | seconds for a half turn. Lower = quicker answer |
| **Turn On The Spot** | steps around instead of sliding, when you look elsewhere while aiming or strafing |

## Random idles

When nothing is pressed for a while, the character shifts their weight or looks around.

| Name | What it does |
| --- | --- |
| **Wait At Least / Most** | seconds of standing still before the next one, chosen by chance in between |
| **Order** | random, or one after the other |
| **Never Twice** | not the same one two times in a row |
| **Also With Item** | also while something is held |

Your own idles: press +, drag a humanoid clip in, done. Nothing to do in the animator. For every idle you can set:

| Name | What it does |
| --- | --- |
| **Chance** | 2 = twice as often as an idle with 1 |
| **Play For** | the whole clip, or a number of seconds between two values. A short clip repeats until the time is over, a long one ends early |
| **Speed** | how fast it plays |
| **From / Until** | uses only this part of the clip |
| **Fade In / Fade Out** | seconds of the blend |

An empty list uses the idles of the clip set. "Copy The Idles Here" copies them into the list, so you can change them for this character.

## Your own walk and run animations

1. Put your clips into the blend trees of your animator, as usual.
2. Project window: Create > Rigonix > Movement Clip Set. Drag the same clips in. Starts, stops and turns are optional.
3. Press "Measure All Clips". It finds out how fast each animation really walks.
4. Drag the set into "Clip Set" on the Movement Feel tab.

Clips without root motion cannot be measured. Type their speed in.

## Your own animator controller

The animators of the kit are ready. For another one the tab shows the button "Set Up The Animator". It adds a small group of states and a few parameters. The walk and the run get their curves when the blend tree is built like the one of the kit. If it is not, the body leans in curves. To take them out again, select the animator controller and use Tools > Rigonix > Movement Feel > Remove From Selected Animator Controller.

## Rolls

Tab "Dodge". While you strafe or aim, the character rolls to where you press, in eight directions, and gets up looking ahead again. While running freely it turns into the roll.

| Setting | What it does |
| --- | --- |
| **Roll In All Directions** | off = always rolls to where the body looks |
| **Turn Back Time** | strafing and aiming: seconds at the end of the roll to look ahead again |

An animator with a single roll clip works, too: the body turns into the roll instead.

## From your own scripts

```csharp
var feel = controller.core.movementFeel;

feel.idles.Play(0);              // plays an idle of the list now
feel.idles.Play(myIdle);         // or any other one
feel.idles.Stop();
feel.idles.Block(this);          // no idles, for example during a dialogue
feel.idles.Unblock(this);
feel.idles.onPlay += idle => { };
feel.moves.onPlay += kind => { };
feel.moves.End();                // ends a start, stop or turn
```

## Good to know

- Characters of an AI get matching feet too. Starts, stops, turns and idles are for the player only. Change it with "Used By".
- Fights, parkour, swimming and everything else have their own animations and are left alone.
