---
title: "All components"
description: "What each tab and each component is for."
sidebar:
  order: 0
  label: "Overview"
---

A character has two components that belong together:

| Component | What it is |
| --- | --- |
| **Rigonix Character Core** | The body: moving, jumping, sounds, ragdoll, feet |
| **Rigonix Controller** | The player: health, camera, interactions, items. It also shows the Core below itself |

![The complete Rigonix Controller in the inspector. The tabs of the player are above, those of the body below](../../../../assets/docs/third-person-controller/full_controller.webp)

## Find your way

- Each **tab** is one part of the character. Each **card** in it can be folded.
- The little **book** on a card opens the matching page of this documentation.
- Hold the mouse over the name of a field to read what it does.

## Tabs of the player

| Tab | Page |
| --- | --- |
| Other | [Owner and camera](#the-tab-other) |
| Health & Stamina | [Health and Stamina](../health-and-stamina/) |
| Death | [Death](../death/) |
| Dodge | [Dodge](../dodge/) |
| Footsteps | [Footsteps](../footsteps/) |
| Interaction | [Interaction](../interaction/) |
| Emotes | [Emotes](../emotes/) |
| Teleport | [Teleport](../teleport/) |
| Inventory | [Inventory](../inventory/) |
| IK System | [Head and torso IK](../head-and-torso-ik/) |

## Tabs of the body

| Tab | Page |
| --- | --- |
| Input | [Input](../input/) |
| Locomotion | [Locomotion](../locomotion/) |
| Airborne | [Airborne](../airborne/) |
| Movement Feel | [Movement Feel](../movement-feel/) |
| Audio | [Audio](../audio/) |
| Ragdoll | [Ragdoll](../ragdoll/) |
| IK System | [Foot IK](../foot-ik/) |

## The tab Other

| Field | Default | What it does |
| --- | --- | --- |
| **Owner** | Player | Who drives this character. Only **Player** uses the camera, the screen and the mouse. **AI** and **Remote** are for your own scripts |
| **Camera Rig** | Found by itself | The camera of this character. Drag it in, otherwise a yellow note appears in the Console |

## How to read the tables

- **Default** is the value of a new character. *Demo* is the value of the ready character, when it is a different one.
- **Range** is what the slider allows.
- Values are in metres, seconds and degrees.
- **Reserved** fields are visible in the inspector but have no effect in this version.
