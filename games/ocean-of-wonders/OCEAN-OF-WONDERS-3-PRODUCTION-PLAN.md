# Ocean of Wonders 3.0 — Professional Production Plan

## Product direction

- Platform: browser game on Amelia Harper Kids (desktop, tablet and mobile).
- Rendering/game engine: Babylon.js.
- Art direction: realistic, welcoming underwater world; premium visual quality without frightening imagery.
- Budget: zero-cost software and asset acquisition. Use only assets whose licences permit the intended website/commercial use.
- Compatibility: preserve the existing Ocean of Wonders 2.0 experience and the current 3.0 engagement additions until the replacement has passed acceptance testing.

## Non-negotiable production rule

Do not replace or remove the existing Three.js game during the Babylon.js prototype phase. Build the Babylon implementation as a parallel, isolated experience (or feature-flagged route) and migrate features only after parity tests pass. Keep the existing local-save keys readable; add versioned migration code rather than resetting player progress.

## Existing functionality to preserve

- Six existing areas/modes: Coral Kingdom, Ocean Rescue, Submarine Quest, Dream Aquarium, Ocean Learning and Deep Ocean.
- Ten creature discovery interactions and discovery/journal book.
- Rubbish clean-up rescue activity and submarine pearl collection.
- Aquarium and decoration/fish features.
- Existing quiz, sound toggle, speech, fullscreen, mouse/keyboard movement and mobile swim pad.
- Existing pearl/progress persistence under ahOceanV2.
- 3.0 engagement additions: Lost Pearls story quest, Sea Creature Match, Ocean Quiz and Daily Ocean Challenge, with ahOceanV3 progression.

## Target experience

### Visual quality
- Realistic stylised-realism rather than photorealism that is too heavy for mobile browsers.
- Physically based materials for rock, sand, coral, shells and creature surfaces.
- Layered water colour, depth fog, directional sun shafts, restrained caustics, bubbles, suspended particles and ambient light.
- A consistent colour grade and readable UI across all worlds.
- Smooth third-person diver/submarine camera with optional sensitivity settings.

### World design
1. Coral Kingdom — reef ecosystem, fish schools, turtles, dolphins and first guided mission.
2. Sunken Treasure — shipwreck exploration, pearl trails and environmental puzzles.
3. Mystic Deep — glowing jellyfish, caves and depth-themed discoveries.
4. Ocean Sanctuary — rescue, clean-up and habitat restoration finale.

### Creature behaviour
- Idle swim, turn, flee/approach, schooling or habitat-specific behaviour as appropriate.
- Click/tap inspection with name, child-friendly facts and audio narration.
- Animation state and interaction must remain performant on mid-range mobile devices.

### Engagement and learning
- Guided onboarding and clear mission objectives.
- Story progression, daily challenges, rewards and achievements.
- Collection journal with discovered creatures and learning facts.
- Aquarium customisation and saved player progress.
- Child-safe UX: no external chat, no manipulative timers, no purchases required to progress.

## Free production toolchain

- Babylon.js: web 3D engine and scene systems.
- Blender: custom modelling, retopology, UVs, rigging and animation.
- Poly Haven: CC0 HDRIs, textures and models; retain source/licence notes.
- Quaternius: optional starter assets; check the licence attached to each pack and retain a local asset register.
- Audacity: edit and normalise original or properly licensed sound effects.
- GitHub: source control, review and deployment workflow.

All third-party assets must be recorded in an asset register with source URL, author, licence, attribution requirements and modifications. Do not assume that an asset is free merely because it is downloadable.

## Technical architecture

- Keep game logic independent from rendering where practical (missions, rewards, save data and creature catalogue).
- Babylon.js scene modules: engine/bootstrap, world loader, player controller, camera, creature system, interaction system, mission system, UI bridge, audio and save/migration.
- Use GLB/glTF for production models and animation clips.
- Use WebGL as the broad-compatibility baseline. Feature-detect WebGPU and use it only where supported and verified; never make WebGPU a requirement.
- Load worlds and high-resolution assets on demand. Use compressed textures/meshes where supported, instancing, level of detail, pooled particles and limited real-time shadow casters.
- Provide graphics presets (Low / Balanced / High), reduced-motion and sound controls.
- Keep the game playable if optional audio or model assets fail to load; show a graceful fallback instead of a blank canvas.
- Pin production dependencies to tested versions and bundle/self-host them for production rather than relying on an experimental CDN setup.

## Delivery phases and gates

### Phase 0 — Baseline audit and safety net
- Inventory current HTML, scripts, model/audio assets, storage keys and interactions.
- Record a baseline checklist and capture desktop/mobile behaviour.
- Confirm current production page remains untouched while work happens on the feature branch.
- Gate: every existing mode and save path has a named regression test.

### Phase 1 — Babylon.js vertical-slice prototype
- Add an isolated Babylon.js scene without replacing Three.js.
- Build one polished Coral Kingdom scene, player movement, camera, lighting, water atmosphere and touch controls.
- Load one rigged/animated creature and one interactive discovery.
- Add an engine failure fallback and a way to return to the existing game.
- Gate: playable on desktop and mobile; no regression to existing page; stable frame pacing on representative devices.

### Phase 2 — Art and creature pipeline
- Establish Blender scale, naming, origin, rig, animation and GLB export conventions.
- Produce or adapt a small approved asset set: diver/submarine, 5–8 core creatures, coral/rocks/plants, treasure and rescue props.
- Optimise meshes, texture sizes and animation clips.
- Gate: all assets have documented licences and load within performance budgets.

### Phase 3 — Gameplay and feature parity
- Port existing six areas/modes and all discovery, rescue, pearl, quiz, aquarium, journal, sound and control features into the Babylon experience.
- Integrate Story Quest, Sea Creature Match, Ocean Quiz and Daily Ocean Challenge.
- Migrate and validate ahOceanV2 and ahOceanV3 data without loss.
- Gate: parity checklist passes, including save/reload and daily rollover.

### Phase 4 — World expansion and premium polish
- Build the four distinct worlds, mission progression, creature AI, achievements and aquarium upgrades.
- Add original/cleared sound effects, ambient beds, UI feedback, particles and environmental storytelling.
- Gate: all worlds are complete, accessible and understandable to the target age group.

### Phase 5 — Performance, accessibility and QA
- Test current Chrome, Edge, Firefox and Safari where available; test Android and iOS browsers on real devices.
- Test keyboard, mouse, touch, screen sizes, reduced motion, muted audio, failed assets, offline/slow network and save recovery.
- Performance targets: 30 FPS minimum on the agreed low-end reference device, with 60 FPS on capable devices; avoid long blocking loads and monitor memory.
- Gate: no critical console errors, no lost progress, no blocking control issues, and documented device test results.

### Phase 6 — Release
- Keep the current public game as the fallback until sign-off.
- Deploy the Babylon build to a preview URL first; run regression tests against the production page and website navigation.
- Release only after explicit approval and verified rollback plan.

## Acceptance checklist

- [ ] Existing public game remains available throughout development.
- [ ] Babylon prototype is isolated and can be exited safely.
- [ ] Six original modes and all existing interactions have feature parity.
- [ ] 3.0 story, match, quiz and daily challenge work and persist correctly.
- [ ] Existing player pearls and discoveries survive migration.
- [ ] All asset licences are recorded and suitable for website/commercial use.
- [ ] Desktop, tablet and mobile browser testing completed.
- [ ] Touch, keyboard, sound, fullscreen and accessibility controls verified.
- [ ] Performance and loading targets met on agreed reference devices.
- [ ] Preview deployment reviewed and rollback tested before production release.

## Current repository status

The current feature branch already contains the first engagement-layer milestone and a draft PR. That work is not a production release. The next implementation milestone is Phase 0 audit followed by the isolated Babylon.js Coral Kingdom vertical slice. No production replacement should occur until the acceptance gates above are met.
