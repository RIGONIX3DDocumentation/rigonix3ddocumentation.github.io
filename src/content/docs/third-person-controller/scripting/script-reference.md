---
title: "Script reference"
description: "The most important functions, module by module."
sidebar:
  order: 4
---

All classes are in the namespace `Rigonix`. `controller` is the **Rigonix Controller** of your character.

## Locomotion

`controller.locomotion`

| Member | What it does |
| --- | --- |
| `walkSpeed`, `runSpeed`, `sprintSpeed` | The speeds. Can be changed at any time |
| `currentStance` | `LocomotionModule.Stance`: `Stand`, `Crouch` or `Prone` |
| `ChangeStance(stance, force)` | Changes the stance. With `force` also without room above the head |
| `HasHeadroom(stance)` | Is there room for this stance? |
| `CurrentSpeed` | Real speed in metres per second |
| `IsWalking`, `IsSprinting`, `IsAiming` | What the character does |
| `MovePlayerTo(target, lockInput, ignoreY, stopDistance, onComplete)` | Walks to a Transform and takes over its direction |
| `StopMovingPlayer()` | Ends that |
| `TurnBody(direction, degreesPerSecond)` | Turns the body. Call it in every frame |
| `SnapBody(direction)` | Turns the body at once |
| `AddLock(channel, owner)`, `RemoveLock(channel, owner)` | Locks `Locomotion`, `Movement`, `Rotation` or `Sprint` |
| `RemoveAllLocks(owner)` | Takes away all your locks |
| `DescribeLocks()` | A text with all locks and their owners. Very handy when the character does not move |
| `RemoveVelocity()` | Stops the body at once |
| `HoldCollider(owner, height)`, `ReleaseCollider(owner)` | Makes the capsule lower for your own move |

| Event | When |
| --- | --- |
| `OnStanceChanged(stance, aiming)` | The stance has changed |
| `OnAimingChanged(aiming)` | Aiming begins or ends |
| `OnSprintChanged(sprinting)` | Sprinting begins or ends |

## Airborne

`controller.airborne`

| Member | What it does |
| --- | --- |
| `isGrounded`, `isJumping` | State |
| `lockJumps` | No jumping |
| `steepSlopes.IsSliding` | Slides down a slope |
| `ResetAirborneState()` | Forgets the fall so far. Useful after your own move through the air |
| `OnLanded(metres)` | Event of the landing, with the height of the fall |

## Input

`controller.input`

| Member | What it does |
| --- | --- |
| `AddInputBlock(owner)`, `RemoveInputBlock(owner)` | Blocks all input of this character |
| `IsInputBlocked`, `HasInputBlock(owner)` | Is it blocked? |
| `movementInput`, `lookInput` | The sticks or keys |
| `RawMoveInput` | Movement keys, also while the input is blocked |
| `isSprinting`, `isAiming` | Held keys |
| `wasJumpPressed`, `wasRollPressed`, `wasSlidePressed`, `wasInteractPressed`, `wasUseItemPressed`, `wasDropItemPressed` | True in the frame of the press |
| `LockCursor()`, `UnlockCursor()` | The mouse pointer |
| `OnPolled` | Event right after the keys were read. You can still change values here |

## Health and death

`controller.health`

| Member | What it does |
| --- | --- |
| `CurrentHealth`, `maxHealth`, `IsDead` | State |
| `CurrentStamina`, `StaminaNormalized`, `CanSprint` | State |
| `TakeDamage(amount, clip)` | One hit. `clip` replaces the hurt sound |
| `DrainHealth(amount)` | Damage without sound and flash |
| `Heal(amount)`, `SetHealth(value)` | Adds, or sets |
| `SetStamina(value)`, `ConsumeStaminaInstant(amount)`, `SetInfiniteStamina()` | Stamina |
| `Spawn()` | Brings the character back |
| `OnDeath`, `OnRespawn`, `OnTakeDamage`, `OnHeal`, `OnStaminaDepleted`, `OnStaminaRegenerated` | Unity events, also in the inspector |

`controller.death`

| Member | What it does |
| --- | --- |
| `SetReason(text)` | Text of the game over screen |
| `HoldScreen(seconds)` | The screen comes later |
| `End()` | Ends the death camera at once |
| `IsPlaying`, `PlayerDecides` | Runs right now? Does the button of the screen bring the player back? |

## Dodge, emotes, teleport

| Member | What it does |
| --- | --- |
| `controller.dodge.IsRolling`, `IsSliding`, `IsBusy` | State |
| `controller.emotes.PlayEmoteByName(name)`, `PlayEmoteByIndex(index)`, `StopEmote()` | Emotes |
| `controller.emotes.IsEmoting` | State |
| `controller.emotes.OnEmoteStart`, `OnEmoteStop` | Unity events |
| `controller.teleport.TeleportTo(position, rotation)` | To another place. The rotation can be left out |

## Interaction

| Member | What it does |
| --- | --- |
| `controller.interaction.canInteract` | Off = nothing can be used |
| `controller.interaction.HasFocusedInteractable` | Is there something in front? |
| `controller.interactionUIManager.ShowPrompt(target, text, key)`, `HidePrompt()` | Your own prompt |

## Inventory

`controller.inventory`

| Member | What it does |
| --- | --- |
| `items`, `CurrentEquipped`, `Money` | State |
| `AddItem(item)`, `RemoveItem(item)` | Puts in and takes out |
| `HasItem(name)`, `GetItem(name)` | Looks for a name |
| `Equip(item)`, `PutAway()` | Into the hand, and away |
| `AddMoney(amount)`, `SpendMoney(amount)`, `HasEnoughMoney(amount)` | Money |

For scripts on items for the hand, derive from `EquipableItem`. It has `OnEquip`, `OnUnequip`, `OnDrawStarted`, `OnHolsterStarted` and `OnHolstered`.

## Ragdoll

`controller.ragdoll`

| Member | What it does |
| --- | --- |
| `TriggerRagdoll(force, hitPoint)` | Falls over |
| `SetVelocity(velocity, spin)` | Gives the falling body a speed |
| `Blow(force, point)` | Pushes a body that already lies there |
| `LimitImpactDamage(most)` | This fall costs that much health at most. Call it after `TriggerRagdoll` |
| `StandUpFromFloor()` | Gets up now |
| `StandUpWith(state, startAt, blend)` | Gets up with your own animation |
| `ResetRagdoll()` | Back to normal at once |
| `stayDown` | Does not get up by itself |
| `IsRagdollActive`, `IsBusy`, `HipsBone` | State |
| `OnStandUpStarted` | Event |

## Body and head

| Member | What it does |
| --- | --- |
| `controller.ik.SetFootWeight(0 to 1)`, `SetBodyWeight(0 to 1)` | Strength of the foot IK |
| `controller.headIK.SetLookTarget(target)`, `ClearLookTarget()` | Looks at something |
| `controller.headIK.LookAt(point, seconds)`, `LookStraight(seconds)` | For a moment |
| `controller.core.movementFeel.idles.Play(index)`, `Stop()`, `Block(owner)`, `Unblock(owner)` | Random idles |
| `controller.core.movementFeel.moves.End()` | Ends a start, stop or turn |

## Sound

`controller.audio`

| Member | What it does |
| --- | --- |
| `PlaySound(type)` | A sound of the Audio tab, for example `RigonixSoundType.Jump` |
| `PlayClip(clip, volume, pitch)` | Your own clip |
| `PlayClipAtPosition(clip, position, volume)` | Your own clip at a place |
| `StopAll()` | Silence |

## Camera

`controller.cameraRig`

| Member | What it does |
| --- | --- |
| `PushState(key, priority)`, `PopState(key)` | Your own camera state on and off |
| `HasState(key)`, `ActiveState` | State |
| `InputLocked` | The camera does not react to the player |
| `SetTarget(target)` | Follows something else |
| `AddRotation(yaw, pitch)` | Turns the view a little |
| `ResetBehindTarget()` | Goes behind the character |

## Directions

`controller.core`

| Member | What it does |
| --- | --- |
| `GetReferenceForward()`, `GetReferenceRight()` | Directions of the camera on the ground |
| `GetAimForward()`, `GetAimPoint(distance)` | Where the player looks |
| `IsLocalPlayer` | Is this the player at this computer? |

## Screen

| Member | What it does |
| --- | --- |
| `controller.hud.SetTipsText(text)`, `ResetTipsText(text)` | Tips |
| `controller.hud.ShowBars(bool)` | Health and stamina bars |
| `RigonixControlHints.GetLabel(action, input)` | Name of the key of an action |
| `RigonixControlHints.OnDeviceChanged` | Event: keyboard, gamepad or touch |

## World

| Member | What it does |
| --- | --- |
| `WalkThroughDoor.Lock()`, `Unlock()`, `OpenByItself()`, `CloseByItself()`, `IsOpen` | Doors |
| `MovingPlatform.HasRider`, `IsTravelling`, `Velocity` | Platforms |
| `RgxTriggerZone.EnableTrigger()`, `DisableTrigger()`, `ResetOneShot()`, `Contains(core)` | Zones |
| `RigonixExplosion.Explode(type, point, source)` | An explosion |
| `RigonixExplosion.Exploded` | Event of every explosion |
| `RigonixExplosive.Hit(damage, source)`, `Trigger(delay, source)` | A barrel |
| `RigonixFlammable.Light(source)`, `PutOut()`, `Restore()`, `IsBurning` | Things that burn |
| `RigonixFirePatch.Light(type, point, normal, source)` | Burning ground |
