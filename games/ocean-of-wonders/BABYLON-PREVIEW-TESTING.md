# Babylon.js Coral Kingdom Preview — Test Guide

## Preview entry point
- File: `games/ocean-of-wonders/babylon-preview.html`
- Script: `games/ocean-of-wonders/ocean-babylon-vertical-slice.js`
- Branch: `feature/ocean-of-wonders-3`
- This is an isolated prototype. It is not linked from the public game and does not replace the Three.js experience.

After the feature branch is deployed to a Cloudflare Pages preview, open:
`/games/ocean-of-wonders/babylon-preview.html`

A branch deployment URL depends on the Cloudflare Pages preview configuration; do not assume the production domain serves branch files before deployment.

## Manual test checklist

### Startup and visual rendering
- [ ] Start screen appears and Start exploring enters the 3D scene.
- [ ] Reef floor, coral, rocks, kelp, sun shafts, suspended particles and fish render.
- [ ] No missing Babylon.js dependency or blocking console error.
- [ ] If WebGL/Babylon fails, the fallback message is visible.

### Player controls
- [ ] W/A/S/D and arrow keys move the diver in the expected direction.
- [ ] E and Q move the diver vertically.
- [ ] Camera follows the diver smoothly.
- [ ] Mouse drag changes camera angle without trapping the pointer.
- [ ] Mobile joystick moves the diver and recentres after release.
- [ ] Reset view restores the camera.

### Discoveries and rewards
- [ ] Tap/click each of the three featured creatures.
- [ ] Each creature opens the correct fact card and awards its pearls once.
- [ ] Reopening a discovered creature does not award duplicate pearls.
- [ ] Walk/swim into pearls to collect them; clicking a pearl also collects it.
- [ ] Refresh and confirm Babylon prototype pearls/discoveries persist under `ahOceanV3Babylon`.
- [ ] Confirm the existing `ahOceanV2` game save is not overwritten or reset.

### Responsive and browser QA
- [ ] Test desktop Chrome and Edge.
- [ ] Test Android Chrome and iOS Safari on real devices.
- [ ] Test portrait and landscape phone orientations.
- [ ] Check readable UI, touch target sizes, performance and thermal behaviour.
- [ ] Test reduced network speed and failed CDN load.

## Known prototype limitations
- The current diver, fish, coral and reef dressing are procedural geometry for the first vertical slice, not the final custom Blender/GLB production art.
- Only Coral Kingdom is represented; the other worlds and the original six modes are not yet ported into Babylon.js.
- The prototype has not yet passed real-device or automated browser testing.
- Babylon.js is loaded from its public CDN for this prototype only. Before production, pin and self-host/bundle tested engine packages and any required loader/decoder assets.
- This prototype stores its own progress in `ahOceanV3Babylon` and intentionally does not write into the existing `ahOceanV2` save.

## Release gate
Do not merge this prototype into the live route or remove Three.js until the complete feature-parity checklist, save migration tests, performance tests and manual device QA have passed.
