---
title: "Combat Lab"
description: "Add and test attacks, counters and finishers in one window."
sidebar:
  order: 7
---

Open it with **Tools > Rigonix > Melee > Combat Lab**.

## Test a move

The list shows every attack, counter, grapple, finisher, takedown, reaction and smash of the project. Press the play button of a line: the game starts and shows it at once, with the right weapons in the hands. While the game runs, press the button of another line to change over.

| Name | What it does |
| --- | --- |
| **Watch It** | the move plays by itself |
| **Try It Yourself** | you fight as always, but the chosen move is the only one that can come up. For a counter the partner strikes again and again with a blow that fits. |
| **The Partner Does It** | the other way round: the move is done to the player |
| **Again And Again** | repeats it until you switch it off |
| **Speed** | slow motion, to look at hands and feet |

### Keys in the game

| Key | Action |
| --- | --- |
| **F6 / F8** | previous / next move |
| **F7** | show it again |
| **F9** | repeat on or off |
| **F10** | speed |

The text on the screen tells when the blow landed, how far apart the two were, or that it missed. Where > Lab Scene is an empty room that starts fast. This Scene uses the scene that is open. Counters, grapples, finishers and environment attacks also have a "Test In Combat Lab" button in their Inspector.

## Add a new move

You need: a Humanoid clip, for two characters two clips that were animated together.

1. Choose what it is.
2. Drop in the clip, or the two clips.
3. Say when it comes: the button, the attack before it, the kind of blow it answers.
4. Press "Create And Test".

### What happens by itself

- your clip is copied to the folder at the bottom, the original stays as it is
- it is added to every Animator that can fight
- the moment of the blow and the hand or foot are found in the animation
- the move is entered in the moveset or the reactions

### Afterwards

| Name | What it does |
| --- | --- |
| **Attack** | hit window: Combat Animations window, click the name of the state |
| **Two people** | blows, sounds, slow motion and the end: in the move itself, with a preview |
| **Reaction** | the reaction set, for example Human Reactions |
| **Smash** | the environment attack. Give it an object, or put it on one later with Tools > Rigonix > Melee > Make Environment Object |

Take a move out again: the button with the three dots at the end of its line. The files stay.

### Who has which moveset

| Name | What it does |
| --- | --- |
| **Street Fighter** | the player with bare hands |
| **Street Enemies** | the enemies |
| **every weapon** | its own, named like the weapon |

## From your own scripts

```csharp
MeleeTestLab.Get().Show(move)          // shows a move while the game runs
MeleeMoveMaker.Make(...)               // makes a move in an editor script
meleeController.attack.PlayNow(combo)  // plays an attack at once, for a cutscene for example
```
