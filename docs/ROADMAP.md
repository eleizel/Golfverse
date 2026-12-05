# Golfverse roadmap

## Milestone 0.1 · First playable Floralia slice
- [x] Public repository and React/TypeScript/Vite foundation
- [x] 3D diorama course and Rapier rigid-body ball
- [x] Mobile portrait layout and drag/release input
- [x] 1-4 player setup and pass-and-play turn shell
- [ ] Verify production build in CI and tune physics on real touch devices
- [ ] Correct max-stroke and out-of-bounds scoring edge cases
- [ ] Add robust cup capture, last-safe-position reset and turn handoff
- [ ] Add sound effects and accessibility feedback

## Milestone 0.2 · Complete practice round
- [ ] 3, 6, 9 and 18-hole round lengths
- [ ] Par and per-hole scorecard
- [ ] Results screen and persistent local progress
- [ ] 3-5 handcrafted Floralia holes

## Milestone 0.3 · Offline-first PWA
- [ ] Service worker with versioned asset cache
- [ ] Installability and offline smoke tests
- [ ] Performance budget for mid-range phones

## Milestone 1 · Floralia kingdom
- [ ] 18-hole progression with gradually introduced mechanics
- [ ] Reusable obstacle behavior library
- [ ] Premium art pass and sound design

## Milestone 2 · Bravamar Archipelago
- [ ] Reusable water, ship, cannon, barrel and drawbridge mechanics
- [ ] 18-hole kingdom
- [ ] Sequential kingdom unlock and replay

## Engineering principles
- Keep the game client-only for the first release.
- Keep course data and obstacle behavior separate from visual skins.
- Optimize for portrait mobile screens and pass-and-play.
- Production deployment is manual and requires explicit user approval.
