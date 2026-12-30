---
title: "Fire and explosions"
description: "Explosive, Flammable and their types."
sidebar:
  order: 25
---

Step by step: [Fire and explosions](../../guides/fire-and-explosions/).

## Explosive

![Rigonix Explosive](../../../../assets/docs/third-person-controller/explosive.webp)

| Field | Default | What it does |
| --- | --- | --- |
| **Explosion** | Empty | What kind of explosion. Ready ones: Small Explosion, Big Explosion, Oil Burst. |
| **Health** | 45 | Damage it takes until it goes off. 0 = only fire and other explosions set it off. |
| **Fuse Seconds** | 1.6 | Seconds between catching fire and the bang. |
| **Chain Delay** | 0.08, 0.25 | Seconds until another explosion sets it off. A little is what makes a chain. |
| **Centre** | 0.5 | Height of the explosion above the origin. |
| **Fuse Effect** | Empty | Shown while the fuse burns. |
| **Fuse Sound** | Empty | Sound while the fuse burns. |
| **Returns After** | 0 | Comes back after this many seconds. 0 = never. Handy for training areas. |
| **On Exploded** | Event | Event of the bang. |

## Flammable

![Rigonix Flammable](../../../../assets/docs/third-person-controller/flammable.webp)

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Fire** | Empty |  | What kind of fire it makes. |
| **Catch Seconds** | 1.2 |  | Seconds next to a fire until it burns. |
| **Burn Seconds** | 14 |  | Seconds it burns. |
| **Burns Forever** | Off |  | Never goes out, like a fire bowl. |
| **Starts Burning** | Off |  | Burns from the start. |
| **When Burned** | Stays Black |  | What happens at the end: it stays black, burns away, or can be lit again. |
| **Burnt Color** | Colour |  | Colour of the burnt surface. |
| **Gets Black** | On |  | The surface gets black. Off for iron and stone. |
| **Flame Points** | Empty list |  | Where the flames sit. Empty = spread over the thing by itself. |
| **Flames** | 6 | 1 to 14 | How many flames, if no points are given. |
| **Flame Size** | 1 |  | Size of the flames. |
| **Spreads** | On |  | Sets other flammable things and people next to it on fire. |
| **Reach** | 0.25 |  | People this close to it catch fire, in metres. |
| **On Lit** | Event |  | It caught fire. |
| **On Burned Out** | Event |  | The fire is over. |

## Explosion Type

**Create > Rigonix > Fire And Explosions > Explosion Type**

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Damage** | 90 |  | Damage in the middle. |
| **Radius** | 5 |  | Nobody farther away than this is hurt, in metres. |
| **Full Damage Radius** | 1.4 |  | Up to here the damage is full, then it drops towards the edge. |
| **Damage At Edge** | 0.12 | 0 to 1 | Part of the damage that is left at the edge. |
| **Damage To Owner** | 0.7 | 0 to 1 | Damage for the one who caused it. 1 = like everybody else. |
| **Through Walls** | 0.15 | 0 to 1 | Part of the damage that gets through when a wall stands in between. |
| **Throw Within** | 0.75 | 0 to 1 | People inside this part of the radius are thrown off their feet. |
| **Throw Speed** | 9 |  | Speed people are thrown with at the centre, in metres per second. |
| **Push Speed** | 12 |  | Speed loose things get at the centre. Heavy ones get less. |
| **Fire** | Empty |  | Leaves burning ground behind. Empty = no fire. |
| **Fires** | 3 | 0 to 8 | How many small fires are thrown around the centre. |
| **Fire Scatter** | 2.6 |  | How far, in metres. |
| **Burns From** | 0.3 | 0 to 1.1 | People who are hit burn, when there is a fire type above. 0 = everybody in the radius, 0.5 = only the closer ones, 1.1 = nobody. |
| **Effect** | Empty |  | The visible effect. |
| **Effect Seconds** | 8 |  | Seconds until the effect is removed. |
| **Scorch** | Empty |  | Material of the burnt mark. |
| **Scorch Size** | 3.4 |  | Size of the burnt mark, in metres. |
| **Scorch Seconds** | 40 |  | Seconds the mark stays. |
| **Shake** | 0.9 | 0 to 2 | How much the camera shakes. 0 = not at all. |
| **Shake Distance** | 28 |  | The shaking is felt this far away. |
| **Sounds** | Empty list |  | Sounds of the bang. |
| **Debris Sounds** | Empty list |  | Stones and splinters coming down. |
| **Volume** | 1 | 0 to 1 | Volume. |
| **Hearing Distance** | 120 |  | The explosion can be heard this far. |

| Kind | Damage | Radius | Throw Speed |
| --- | --- | --- | --- |
| Grenade | 60 to 90 | 4 to 5 | 7 to 9 |
| Barrel | 80 to 110 | 5 to 7 | 9 to 11 |
| Gas tank | 120 and more | 8 to 10 | 12 to 14 |

## Fire Type

**Create > Rigonix > Fire And Explosions > Fire Type**

| Field | Default | Range | What it does |
| --- | --- | --- | --- |
| **Standing Damage** | 10 |  | Damage per second for everybody who stands in burning ground. |
| **Burn Damage** | 6 |  | Damage per second while the clothes burn. |
| **Burn Seconds** | 4 |  | Seconds the clothes keep burning after leaving the fire. Rolling puts them out sooner. |
| **Beaten Burn Seconds** | 9 |  | Seconds the body of somebody who was beaten keeps burning. Only for the eye. |
| **Hurts Who Lit It** | On |  | The one who lit the fire can burn in it, too. |
| **Ground Radius** | 1.7 |  | How far the fire runs over the ground, in metres. 0 = the ground does not burn. |
| **Grow Seconds** | 1.5 |  | Seconds until it has reached that size. |
| **Ground Seconds** | 8 |  | Seconds it burns. |
| **Fade Seconds** | 2 |  | Seconds to die down at the end. |
| **Flames Apart** | 0.62 | 0.3 to 2 | Metres between two flames. Smaller looks denser and costs more. |
| **Spread Distance** | 0.7 |  | Things with a Rigonix Flammable this close to the fire start to burn after a moment. |
| **Ground Flame** | Empty |  | One flame of the burning ground. |
| **Thing Flame** | Empty |  | One flame on a burning thing. |
| **Body Flame** | Empty |  | One flame on a burning person. |
| **Body Flame Size** | 1.15 | 0.3 to 2.5 | Size of the flames on a person. 1 = as the flame was made. |
| **Scorch** | Empty |  | Mark that stays on the ground. |
| **Scorch Seconds** | 25 |  | Seconds the mark stays. |
| **Light Color** | Colour |  | Colour of the light. |
| **Light Range** | 7 |  | How far the light reaches. |
| **Light Strength** | 2.4 | 0 to 8 | How bright it is. |
| **Ignite Sounds** | Empty list |  | Catching fire. |
| **Burning Sound** | Empty |  | Loops while it burns. |
| **Put Out Sounds** | Empty list |  | Going out. |
| **Volume** | 0.8 | 0 to 1 | Volume. |
