---
title: "Stealth and Counters"
description: "Takedowns, hiding places, counters and the kick-up."
sidebar:
  order: 6
---

## Try it

| Scene | What is in it |
| --- | --- |
| **Scenes/Stealth_NightCamp** | 4 levels: one guard, two patrols, swords, a whole camp |

## Keys

All of them can be changed.

| Key | Action |
| --- | --- |
| **C** | crouch: slower, lower, hard to hear. Tall grass hides you completely |
| **F** | take down the enemy in front of you, from behind. A small sign shows when it works. Gamepad: the grapple button |
| **H** | whistle: whoever hears it comes to look |
| **Middle Mouse** | counter, when an enemy flashes red. Kicks and punches have their own answers |

## Where everything is

### Melee Controller > Stealth

| Name | What it does |
| --- | --- |
| **Stealth Takedowns** | only crouched or always, distance, angle, how much they may have noticed |
| **Buttons** | the grapple button, the attack button, or a key of its own |
| **Hard To See** | how far a crouched character is seen, and how fast enemies become sure |
| **Noise** | crouching, walking, running, landing, taking somebody down, whistling |
| **On The Screen** | the sign, the rings over enemies, their colours |
| **Film Camera** | never, sometimes, only for the last enemy, always. Make your own shots |
| **Slow Motion** | the same choices. How slow is set in each move |
| **Picture And Sound** | black bars, dark edges, the held breath with its heartbeat |
| **Events** | started, done, seen |

Turn off 'Use Stealth' and nothing of it is left.

### AI Controller > Sensors

| Name | What it does |
| --- | --- |
| **View Distance, View Angle** | how far and how wide they see |
| **Hearing Radius** | how far they hear |
| **Time To Detect** | how long until they are sure |
| **Bodies** | whoever finds a beaten friend searches and stays on guard for a while |

| Name | What it does |
| --- | --- |
| **Impact Set (Presets/Impacts) > Stealth** | heartbeat, whistles, muffled voices |

## Kick-up

Lying on the floor, press light or heavy attack: the character swings the legs up, kicks whoever stands in front of the feet and lands standing. A press that comes a little too early is remembered. It works from the back and from the stomach.

| What | Where |
| --- | --- |
| **On or off, timing, turn towards the enemy, protection** | Hurt tab of the character > Kick-Up |
| **Damage and the moment of the kick** | "Kick Up" state on the Full Body layer of the Animator |
| **Enemies** | "Kick Up Chance" in their AI Combat Profile. 0 = never |
| **From your own code** | `melee.hurt.TryKickUp()` |

## Add your own takedown or counter

You need two clips that were animated together: one for the attacker, one for the victim.

1. Tools > Rigonix > Melee > New Move For Two
2. Drop in both clips, choose Stealth or Counter and the moveset, press Create. The states, the distance and the way both bodies walk are read from the clips.
3. The new move opens with a preview. Move the slider to the moment of the blow and press 'Blow Here'. Tick 'Slow Here' on the moment the camera shall enjoy.

A move belongs to a Moveset (Presets/Movesets), so every weapon has its own takedowns: open the moveset, tab 'Stealth'. Several moves are picked at random, by weight. The greatsword and the bow have no takedown of their own yet.

Counters can be limited to punches, kicks or weapons, and to the left or right arm or leg. Clips made for one side are mirrored for the other: 'Caught Side' says which one they show.

## Hiding places

Prefabs/Stealth/Tall Grass, or add 'Melee Hiding Place' to anything with a trigger collider.

## From code

```csharp
melee.stealth.Target                       // who can be taken out right now, or null
melee.stealth.TryTakedown()                // do it
melee.stealth.noiseFactor = 0.5f           // soft shoes
melee.stealth.TakedownStarted, TakedownDone
AISoundSystem.Emit(position, 0.6f, source) // a noise that enemies hear
```
