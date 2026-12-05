---
name: golfverse-kingdom-production
description: Standards and workflow for designing, building, validating and visually polishing Golfverse kingdoms and courses. Use when adding a kingdom, designing holes, implementing obstacles, producing 3D assets or reviewing technical/art quality.
---

# Golfverse Kingdom Production

## Mission and non-negotiable rules

Produce new kingdoms and holes at the same visual and technical quality as the existing game, reusing the shared engine rather than creating a separate game mode.

Before every task:
1. Read `docs/ROADMAP.md`, `README.md`, this guide, current content schemas and at least three implemented holes.
2. Inspect the actual code and tests. The repository implementation takes precedence over illustrative examples in this guide.
3. Identify existing conventions for coordinate axes, world scale, camera, physics, materials, asset loading and naming.
4. Keep game rules, physics, content data, rendering, UI and persistence separate.
5. Never claim a test, device check or deployment occurred unless there is observable evidence.
6. Never mark a hole or milestone complete just because it compiles.
7. No stars, coins, avatars, currencies or extra progression systems.
8. No automatic production deployment. Explicit user approval is required.
9. Update the roadmap after each milestone and PR.
10. Group related changes into a small number of meaningful commits.

## Golfverse product identity

- 3D mobile-first minigolf, portrait-first.
- Pass-and-play for 1-4 players on one device.
- Classic stroke scoring, par per hole, maximum 8 strokes.
- Out-of-bounds returns the ball to its last safe position and adds one penalty stroke.
- Each active player takes one shot per turn. Players who finish the hole stop taking turns.
- Fewest strokes wins. Ties remain ties.
- One shared difficulty, accessible through readable course design and forgiving, predictable physics.
- Drag backwards from the ball and release to shoot. Show direction and power.
- Isometric camera, short full-hole introduction, then smooth ball-follow framing.
- Offline-capable PWA, local save, no backend requirement for the initial release.
- Kingdoms unlock sequentially after all 18 holes of the previous kingdom are completed; completed kingdoms remain replayable.

## Art direction: premium collectible toy diorama

Golfverse must look like a carefully crafted miniature world, not a generic children’s game, a greybox prototype or a realistic sports simulator.

Required qualities:
- Distinct, rounded and readable silhouettes.
- Believable differentiated materials: painted metal, wood, ceramic, stone, water, sand, vegetation and fabric.
- Soft key/fill lighting, contact shadows and controlled atmospheric depth.
- Vivid but disciplined palette and strong visual hierarchy.
- Rich micro-detail around edges and props, without obscuring the play surface.
- Composition reviewed from the actual portrait gameplay camera.
- Consistent scale for ball, walls, tee, cup, obstacles and props.
- Visual polish in seams, bevels, trim, material transitions and contact points.

Reject:
- Raw primitives as final assets.
- Generic identical materials across different objects.
- Clutter that hides the ball or route.
- Decoration that looks like a collider or suggests a false route.
- Arbitrary scale changes between holes.
- Blurry/repeated textures, stretched UVs or unlicensed external assets.
- Expensive effects that do not materially improve the scene.

## Existing kingdom identities

### Floralia
A fantasy garden miniature: giant flowers, mushrooms, little streams, wooden bridges, mills, living vegetation mechanisms, leaf platforms. Palette: greens, turquoise, warm yellow and coral. Materials: polished wood, glazed ceramic, mossy stone, clear water, satin leaves and soft petals.

Potential mechanics: petal windmills, moving leaves, water currents, bridges, springy mushrooms, opening/closing flower gates.

### Bravamar Archipelago
A bright pirate archipelago: small islands, gentle cliffs, harbors, docks, ships, forts and playable sea. Palette: ocean blue, turquoise, weathered wood, coral and gold. Materials: salt-worn timber, painted marine metal, coastal stone, sand, water, rope and canvas.

Potential mechanics: directional cannons, moving ships, rolling barrels, drawbridges, currents, floating platforms, gates and locks.

Future kingdoms must have their own visual identity and mechanics. Do not make a recolored copy of an existing kingdom. All kingdoms share world scale, camera language, lighting quality, material fidelity and UI.

## Kingdom production workflow

### 1. Research and audit
- Read roadmap and this skill.
- Inspect three representative courses: introductory, intermediate and advanced.
- Inspect obstacle behaviors, physics integration, tests and asset loading.
- Record current geometry, texture, draw-call, light and particle budgets.
- Identify reusable components before creating new ones.

### 2. Kingdom visual bible
Write a kingdom bible before final asset production. Include:
- Core fantasy, mood and emotional tone.
- Primary/secondary/accent palette with exact color values.
- Material table with renderer-appropriate roughness/metalness.
- Silhouette, scale and shape language.
- Architecture and recurring forms.
- Vegetation, props and ambient elements.
- Lighting, fog, particles and color grading.
- Obstacle list and expected behavior.
- Explicit differentiation from existing kingdoms.
- Elements to avoid for consistency.

### 3. Plan the 18-hole progression
Treat 18 holes as a learning curve, not 18 unrelated scenes.

Suggested rhythm:
- Holes 1-3: teach controls and one simple mechanic at a time.
- Holes 4-6: combine known elements.
- Holes 7-9: introduce spatial variation or another mechanic.
- Holes 10-12: technical challenges with readable solutions.
- Holes 13-15: combine mechanics and more elaborate routes.
- Holes 16-17: showcase challenges without unfair difficulty.
- Hole 18: memorable visual and mechanical finale.

Mix compact rest holes with technical holes. Initial planning target: approximately 12-14 compact holes and 4-6 more elaborate holes per kingdom, adjusted to the final pacing.

Every hole design brief must specify:
- Stable ID, name, number and par.
- Player experience and design intention.
- Top-down sketch with tee, cup, boundaries and obstacles.
- Approximate length and elevation.
- Primary and secondary mechanic.
- Main route and optional alternate routes.
- Frustration risks and mitigations.
- Visual/technical budget.
- Acceptance criteria.

### 4. Greybox first
Do not spend time on final art until the route is playable.
- Build simple geometry and collision.
- Place tee, cup, boundaries and obstacles.
- Validate trajectories, bounce, distance, shot power and cup capture.
- Ensure the hole is completable in a reasonable number of strokes.
- Review portrait camera and readability.
- Tune par and difficulty.

### 5. Visual production
- Build structural modules first: ground, borders, ramps, walls, platforms and obstacle shells.
- Create iconic props and secondary decoration after layout approval.
- Use materials compatible with the renderer actually used by the repository.
- Prefer shared geometry, instancing, atlases and texture reuse.
- Keep silhouettes legible at phone scale.
- Add detail to bevels, seams, trims and camera-near areas.
- Light the scene using the final gameplay camera.
- Do not depend on remote fonts, models or textures at runtime.

### 6. Integration
- Register the kingdom in the content catalog without changing unrelated kingdom behavior.
- Define courses through typed, validated data.
- Connect obstacle instances to registered behaviors.
- Keep collision geometry separate from decorative meshes.
- Configure camera, spawn, cup, par, boundaries and recovery point.
- Add preview art and metadata.
- Add automated tests for new content.

### 7. Polish and approval
- Test physics, gameplay, UI, accessibility and performance.
- Inspect every hole from the target device and camera.
- Fix collision mismatch, clipping, z-fighting, shadow artifacts and transparency sorting.
- Confirm all holes can be completed.
- Review all 18 holes in sequence for visual cohesion and pacing.
- Update roadmap and changelog.
- Open a PR with scope, test evidence and screenshots/video where available.

## Course data contract

The real repository schema takes precedence. If no typed contract exists, propose and validate a typed equivalent before adoption:

```ts
type CourseDefinition = {
  id: string;
  kingdomId: string;
  index: number; // 1..18
  name: string;
  par: number;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  tee: { position: [number, number, number]; direction: [number, number, number] };
  cup: { position: [number, number, number]; radius: number; captureSpeed: number };
  camera: { position: [number, number, number]; target: [number, number, number] };
  maxStrokes: 8;
  recovery: { position: [number, number, number]; penalty: 1 };
  obstacles: ObstacleInstance[];
  decor: DecorInstance[];
  lighting: LightingPresetId;
};
```

Requirements:
- Stable unique IDs.
- Consistent coordinate units and axes.
- Build-time schema validation.
- Physics values constrained to safe ranges.
- Simulation data separated from presentation data.
- Asset provenance and license recorded.
- No arbitrary executable logic inside course JSON.

## Obstacle architecture

Keep each obstacle in three separate layers:
1. **Behavior:** deterministic physics and timing rules, testable without rendering.
2. **Collision:** simplified, stable and optimized colliders.
3. **Skin:** meshes, materials, visual animation and VFX.

Conceptual contract:

```ts
type ObstacleDefinition = {
  id: string;
  behaviorId: string;
  transform: {
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
  };
  parameters: Record<string, number | boolean | string>;
  collisionProfile: string;
  visualVariant: string;
};
```

Rules:
- Behavior must be deterministic and independently testable.
- Visual animation must reflect physical state.
- Avoid unnecessary dynamic colliders.
- Define force and velocity limits.
- Do not teleport the ball except through explicit game rules.
- Timed obstacles need generous, readable windows.
- Show visual cues for movement direction and timing.
- Test low, medium and maximum shot power, repeated impacts and pause/resume.

## Physics and gameplay rules

- The ball has one authoritative physics state.
- Never accept another shot while the ball is moving or resolving a state.
- Detect rest using velocity thresholds over a stable frame window, not a single frame.
- Cup capture requires entering the cup volume under its capture-speed threshold.
- Prevent tunneling through the cup and accidental bounce-outs.
- Out-of-bounds returns to the last safe position and adds exactly one penalty stroke.
- Eight strokes maximum per hole. At eight, record eight and finish that player's hole.
- A player who holes out or reaches the cap is removed from the active turn order for that hole.
- Score equals real shots plus penalties. Never add UI-only or synthetic strokes.
- Game state must not depend on React component mount/unmount timing.
- Make cup, rest, penalty and hole-complete events idempotent.
- Reset body type, velocity, angular velocity, safe position and terminal flags between players/holes.

## Visual quality checklist

### Composition
- Course silhouette reads on a portrait screen.
- Tee and cup are immediately identifiable.
- Main obstacles contrast with the ground in both hue and value.
- Negative space keeps the ball visible.
- Play surface dominates; props frame the route.

### Modeling
- Consistent bevel radii on manufactured objects.
- Plausible thickness on edges, trim and joins.
- Controlled shape variation, not random noise.
- Consistent scale across ball, walls, props and obstacles.
- Collision shapes match functional silhouette without unnecessary complexity.

### Materials and lighting
- No arbitrary extreme roughness/metalness.
- Soft key light, fill and moderate ambient occlusion.
- Contact shadows ground the objects.
- Use transparency sparingly due to sorting and performance costs.
- Water must not hide the ball.
- Review at both high and low screen brightness.

### Per-hole visual inspection
Inspect the overview, actual gameplay camera, ball at tee/mid-route/cup, ball next to each obstacle, shadows/occlusion, UI overlap and smallest supported viewport.

## Performance budget

Measure on real target devices; do not assume editor performance is representative.
- Share geometry and instance repeated vegetation/props.
- Limit dynamic lights and shadow casters.
- Keep particle counts purposeful and bounded.
- Load assets per kingdom/course rather than all at startup.
- Compress textures and scale resolution to screen-space use.
- Use LOD or simplified geometry for distant decoration.
- Dispose geometries, materials and textures when scenes unload.
- Avoid unjustified FPS regressions.
- Record startup time, memory, download size and frame rate during milestone reviews.

## Required tests

### Unit
- Scoring, par, penalty, stroke cap and ties.
- Turn order and removal of finished players.
- Cup capture and out-of-bounds recovery.
- Sequential kingdom unlock.
- Schema validation and asset references.
- Every obstacle behavior.

### Integration
- Full tee-to-cup hole.
- Out-of-bounds shot and penalty.
- Eight-stroke finish.
- Player handoff without moving previous ball.
- Pause/resume during obstacle animation.
- Save and restore active round.

### E2E/manual
- Android Chrome portrait on a mid-range device.
- Desktop mouse.
- 1, 2, 3 and 4 players.
- 3, 6, 9 and 18-hole rounds.
- Offline session.
- Reload and resume.
- Visual inspection of all 18 holes in sequence.

Never report tests as executed without a CI result or an actual run.

## Git and PR workflow

- One branch per coherent objective: `feat/kingdom-<id>`, `feat/course-<id>`, `fix/physics-<issue>`.
- Keep PRs focused and group related files.
- Avoid dozens of commits for one task.
- CI must cover reproducible install, lint/typecheck, tests and build.
- PR description includes scope, decisions, risks, executed tests and visual evidence.
- Do not merge failing CI or known critical physics defects.
- Update roadmap only when acceptance criteria are actually met.
- No automatic production deploy on push or merge.
- Explicit user approval is required for production deployment.

## Kingdom acceptance checklist

- [ ] Visual bible approved.
- [ ] All 18 course briefs documented.
- [ ] Difficulty curve reviewed.
- [ ] Reusable mechanics registered and tested.
- [ ] All 18 holes playable and completable.
- [ ] Par and stroke cap configured.
- [ ] Collisions verified.
- [ ] Portrait camera validated.
- [ ] Distinct, cohesive visual identity.
- [ ] Performance budget met.
- [ ] Offline and persistence verified.
- [ ] Automated tests green.
- [ ] Manual QA complete.
- [ ] Roadmap and changelog updated.

## Procedure for future kingdom requests

1. Read this skill and the roadmap from the repository.
2. Audit current engine and existing kingdoms.
3. Draft the visual bible and 18-hole progression.
4. Ask only for product decisions that are not already defined.
5. Greybox one representative hole and validate gameplay.
6. Produce one fully polished vertical slice with a signature obstacle.
7. Validate before scaling production to the remaining 17 holes.
8. Implement in batches with tests per batch.
9. Run the full acceptance checklist and update roadmap.
10. Open a PR and wait for CI before merge.

If a tool or piece of evidence is unavailable, state the limitation and use a verifiable alternative. Never pretend to have inspected a device, run a test or deployed a build.
