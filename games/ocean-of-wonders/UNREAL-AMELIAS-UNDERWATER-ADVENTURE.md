# Ocean of Wonders 3.0 — Unreal Engine Game Design & Web Feasibility Brief

## Product decision

The creative direction is now a story-led underwater exploration game starring Amelia. The Babylon.js visual prototype is not the target art direction and must not be treated as the final game. Keep the existing public Three.js game available as a fallback while a proper Unreal vertical slice is developed and tested.

## Core premise

Amelia is a young white girl and curious ocean explorer. At the beginning of the adventure, she enters a safe, futuristic underwater exploration capsule. She pilots the capsule through a beautiful ocean environment, following a treasure map. The journey takes her through reefs, sea life, underwater landmarks and a hidden route. She eventually discovers a magnificent underwater castle filled with gold and treasure. Reaching and exploring the castle completes the adventure.

The tone is wondrous, safe, age-appropriate and non-violent. The castle discovery is the main victory moment.

## Core gameplay loop

1. Story introduction: meet Amelia and learn that a mysterious map points to a lost underwater castle.
2. Capsule boarding: Amelia enters the exploration capsule; cockpit controls and glass canopy are shown in a cinematic transition.
3. Map briefing: a clear illustrated map shows the route and landmark clues.
4. Ocean navigation: the player pilots the capsule, steers around coral formations, follows glowing map markers and uses a compass/sonar.
5. Discovery stops: interact with selected sea creatures and landmarks to reveal short educational facts and collect map clues.
6. Route challenge: follow the map through a natural underwater passage, using visual landmarks rather than a confusing maze.
7. Castle approach: the environment opens into a grand underwater valley; the golden castle becomes visible in the distance.
8. Treasure discovery: the capsule reaches a safe docking area. Amelia exits or views the treasure chamber through the capsule, discovers the gold-filled castle and receives the completion celebration.
9. Replay: show collected discoveries, pearls and a replay button.

## Main character: Amelia

- Child protagonist, approximately 8 years old.
- White girl, warm and expressive, adventurous and kind.
- Distinctive explorer outfit and child-safe diving equipment.
- She is visible in the capsule cockpit throughout navigation; the player should clearly see her hands on controls and her expressions during story moments.
- Character must be an original licensed project asset or created from assets with verified commercial-use rights. Do not use a real child's likeness.
- Animation beats: idle in cockpit, look at map, grasp controls, steer, react to a discovery, smile at castle reveal and celebrate.

## The underwater capsule

- A believable compact exploration submersible with a large panoramic front canopy.
- Amelia remains seated safely inside.
- Controls: steering, forward/reverse speed, gentle vertical ascent/descent, interact/scan and map toggle.
- Cockpit UI: compass, map, depth, sonar pulse and a simple objective indicator.
- Vehicle motion should feel buoyant and smooth, not like a fast racing car.
- Use collision boundaries and generous clearances so children cannot get stuck.

## Environment and visual target

Aim for a cinematic, realistic underwater world with child-friendly readability:
- Natural turquoise-to-deep-blue water colour, volumetric light shafts and depth haze.
- Detailed reef formations, sand ripples, kelp, coral, rocks and underwater plants.
- Schools of fish, turtles, rays, dolphins and jellyfish with believable movement.
- Suspended particles, bubbles, subtle caustics and ambient underwater sound.
- A distinct golden underwater castle with towers, arches, statues, glowing windows and treasure rooms.
- Do not use primitive placeholder geometry as the final art. Greybox geometry is acceptable only during early blocking.

## Map and mission design

The map is a diegetic adventure object shown in the capsule cockpit and optionally as a larger overlay. It should show:
- Starting point: Ocean Explorer Base.
- Three landmark clues: Coral Gate, Turtle Garden and Sunken Arch.
- Final destination: Golden Castle.
- A clear route line with the next objective highlighted.
- A simple compass pointer and a sonar ping to help children recover the route.

Progress should be saved locally. Provide gentle guidance if the player moves away from the intended route. No fail state, combat, time pressure or punitive timer.

## Learning and rewards

- Short, accurate child-friendly facts for encountered marine life.
- Earn pearls for discoveries and map milestones.
- Completion badge: Golden Castle Explorer.
- A replayable discovery journal.
- No paid unlocks or pressure-based monetisation.

## Recommended Unreal Engine architecture

- Unreal Engine 5.9 project, with a C++-backed project structure and Blueprints for level scripting, UI and designer iteration.
- World Partition or streamed level sections only if needed; keep the first vertical slice as one controlled level.
- Enhanced Input for keyboard, mouse and touch controls.
- UMG for map, cockpit instruments, objectives and discovery cards.
- Sequencer for story introduction, capsule boarding and castle reveal.
- Niagara for bubbles, floating particles, sonar rings and subtle underwater effects.
- Skeletal meshes and animation blueprints for Amelia and creature animation.
- Collision volumes and spline-based route guidance for the map route.
- Data assets for creature facts, discovery rewards and mission objectives.
- SaveGame object for pearls, map progress and discovered creatures.

## Website delivery decision — critical

The target remains the Amelia Harper Kids website. Unreal Engine 5.9 documents an experimental WebAssembly/WebGPU web target. It builds a static website and can be hosted on a normal web server, but it has significant constraints:
- It is an experimental preview, not a mature universal browser target.
- It requires WebGPU, cross-origin isolation, 64-bit WebAssembly memory and supported texture formats.
- Desktop Chrome/Edge are the reference path; mobile devices use the mobile forward renderer and may be blocked or warned by default.
- Safari/iOS has open limitations; browser/device testing is mandatory.
- The documented web workflow uses a C++ Third Person template; the project must be configured and built using the supported UE 5.9 web toolchain.
- The web renderer is based on the mobile renderer. Do not plan the web build around desktop-only Lumen/Nanite quality assumptions.
- Confirm the exact Unreal 5.9 release/build and its WebAssembly platform support before committing production content.

Alternative: Pixel Streaming can deliver a full Unreal-rendered experience through browsers, but it requires a running GPU-capable server and streaming infrastructure. That introduces ongoing hosting and bandwidth costs, so it does not meet a strict zero-running-cost requirement.

## Unreal licence

Epic's current licensing page states that Unreal Engine is free for game developers, with a 5% royalty on lifetime gross product revenue above USD $1 million directly attributable to the Unreal Engine product (Epic Games Store revenue is royalty-free). Re-check the current EULA and release obligations before shipping.

## First vertical slice

Build only the opening 3–5 minutes plus the final castle vista:
1. Amelia's story introduction.
2. Capsule boarding and cockpit camera.
3. One polished reef environment.
4. Controllable capsule with keyboard and touch.
5. In-cockpit treasure map and compass route.
6. Three landmarks with one creature discovery each.
7. A visible distant golden castle as the destination tease.
8. A short completion/arrival sequence at a temporary castle gate.

Do not build all ocean regions before this slice is visually approved.

## Quality gates

- Amelia is visibly inside the capsule and the player can see her while steering.
- The capsule responds smoothly to mouse/keyboard and touch.
- The route map is legible and guides the player to each landmark.
- The world uses real production-quality assets, not primitive placeholder shapes.
- The golden castle reads clearly as the final destination.
- Stable frame rate and acceptable load time on target desktop and mobile devices.
- WebGPU/browser compatibility is checked before choosing the final website deployment path.
- Existing live game remains available until the Unreal build is accepted.

## Honest delivery boundary

A repository change can prepare project source, configuration, gameplay code, level plans and asset manifests. A real Unreal build, lighting bake, asset import, packaged WebAssembly output and performance validation require Unreal Engine 5.9 and its toolchain running on a compatible development machine. Do not claim the game is playable or deployed until that build and browser QA have actually succeeded.
