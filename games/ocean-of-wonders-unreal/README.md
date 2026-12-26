# Ocean of Wonders — Unreal Engine 5.9 Starter Project

This is the separate Unreal Engine project foundation for **Amelia's Underwater Adventure**. It does not replace the existing website game.

## Confirmed game concept

Amelia, a young white girl ocean explorer, boards a glass-domed underwater exploration capsule. The player pilots the capsule, follows a treasure map, discovers marine life and gathers clues and gold, then reaches a beautiful underwater castle. The castle treasure chamber triggers the successful completion sequence.

## Project contents

- `OceanWonders.uproject`: Unreal Engine 5.9 project descriptor.
- `AOceanSubmersiblePawn`: third-person follow-camera submarine pawn with forward, strafe, vertical and turn controls.
- `AOceanAdventureGameMode`: discovery tracking, gold score and completion event.
- `AOceanAdventurePickup`: overlap-driven discovery and gold pickup actor.
- `AOceanCastleGoal`: castle arrival trigger and completion condition.
- `Config/DefaultInput.ini`: keyboard and basic gamepad axis mappings.
- `Config/DefaultEngine.ini`: game mode and rendering defaults.

## Open and build

1. Install Epic Games Launcher and Unreal Engine **5.9** on a Windows or macOS development computer supported by Epic.
2. Install the matching C++ toolchain (Visual Studio 2022 with the Game development with C++ workload on Windows, or Xcode on macOS).
3. Open `OceanWonders.uproject`; allow Unreal to generate IDE project files and compile the module.
4. Create a Blueprint child of `OceanSubmersiblePawn` and assign the final capsule skeletal/static mesh, materials, collision and camera framing.
5. Create a Blueprint child of `OceanAdventureGameMode` and implement `OnAdventureProgressChanged` and `OnAdventureCompleted` with a UMG HUD and victory screen.
6. Place three `OceanAdventurePickup` actors with PickupKind=Discovery and unique DiscoveryId values. Place gold pickups with PickupKind=Gold.
7. Place an `OceanCastleGoal` at the final treasure chamber. Set bRequireAllDiscoveries according to the level design.
8. Build the underwater level, import the approved assets, add lighting/fog/volumetric effects, ambient audio, route markers and treasure map UI.
9. Compile and test in Unreal Editor before attempting the experimental browser target.

## Controls

- W / S or Up / Down: forward / reverse
- A / D or Left / Right: strafe
- E / Q: rise / descend
- Gamepad left stick: turn axis (axis mapping is provided; configure the pawn input to suit your controller scheme)
- Mouse Y: camera pitch

## Important implementation boundary

This repository scaffold is source code, not a compiled Unreal game. It does not yet contain the finished Amelia character, capsule art, underwater environment, map UI, castle meshes, animation, sound, level files or a packaged browser build. Those require Unreal Editor, licensed/created 3D assets, compilation and device testing. The pawn's visible mesh and all level visuals are intentionally assigned in Unreal Editor; no primitive cartoon character is being presented as the finished art.

## Browser delivery

Unreal Engine 5.9 introduced an **experimental** WebAssembly/WebGPU browser target. Epic's announcement says this currently requires a source build and C++ project, with Chrome offering the best experience. Treat this as a technology evaluation, not a production guarantee. Test browser/device compatibility and performance before selecting it for the website. A streamed Unreal deployment is an alternative but requires GPU server infrastructure and recurring operating costs.

## Existing game safety

Keep `games/ocean-of-wonders/index.html` and its existing Three.js assets untouched. This Unreal project is a separate implementation. Do not replace the live experience until the Unreal build has been compiled, tested, approved and has a rollback plan.
