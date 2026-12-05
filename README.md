# Golfverse

Mobile-first 3D minigolf, built around tiny handcrafted worlds and pass-and-play sessions.

## Stack
- React + TypeScript + Vite
- Three.js via React Three Fiber
- Rapier 3D physics
- PWA foundation (manifest; offline caching is next milestone)

## Run locally
```bash
npm install
npm run dev
npm run build
```

## First playable slice: Floralia
- Player setup for 1-4 players with editable names and color-coded balls
- One 3D practice hole, isometric camera, flower garden diorama
- Drag backwards and release to putt
- Rapier rigid-body ball physics and collision geometry
- Pass-and-play turn sequence and local best-score persistence

## Known prototype limitations
- One practice hole only. The 18-hole kingdom progression is not yet wired.
- Current scoring stores a single-hole result; max-stroke handling, out-of-bounds penalty, hole reset and robust turn edge cases are in the next iteration.
- Audio toggle is visual only in this slice.
- Offline service-worker caching and install testing remain to be added.

Production deployment is manual and requires explicit approval. No push-triggered production deployment is configured.
