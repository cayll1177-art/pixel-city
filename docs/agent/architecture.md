# Architecture Guide

## 1. Core Architectural Principles

`Pixel City` strictly separates the **city-agnostic shared engine (`engine/`)**, **universal pixel generation kits (`engine/kits/`)**, and **manifest-driven lazy-loaded city world packs (`worlds/<city>/`)**.

```text
pixel-city/
├── index.html                 # Entry point and shared HUD frame
├── assets/                    # Shared static media (favicon.svg, social-preview.png) & per-city folders
│   └── <city_slug>/           # City-specific media (e.g., assets/seoul/, assets/napoli/: overview GIF/PNG/MP4)
├── engine/                    # City-agnostic shared engine (no city-specific names or logic)
│   ├── style.css              # 16-bit pixel UI styles and theme tokens
│   ├── core.js                # PixelCity namespace, Manifest registry, MathUtils, ColorUtils, PathUtils, SoundEngine, InputManager
│   ├── draw-utils.js          # DrawUtils 16-bit geometry, dithering, and clipping primitives
│   ├── composer.js            # SceneComposer (Layer × Pass pipeline) & RegionMask (spatial region masking)
│   ├── kits/                  # 5 reusable universal pixel generation kits
│   │   ├── pixel-font.js      # PixelFont (5-row bitmap font renderer)
│   │   ├── sky-water-kit.js   # SkyWaterKit (sky bands, celestial glow, stars, clouds, water/reflections/embankments)
│   │   ├── terrain-kit.js     # TerrainKit (mountains, cliffs, retaining walls, plaza tiles, stairs, roads, railings, fortress walls, ground details)
│   │   ├── arch-kit.js        # ArchKit (distant skyline, commercial/residential/apartments, 4 bridge styles, stalls, benches, streetlamps)
│   │   └── foliage-kit.js     # FoliageKit (conifers, broadleaf/cherry/autumn, pines, palms, roadside trees + RegionMask scatter)
│   ├── effects-kit.js         # EffectsKit (Strict Zero-GC declarative live effects runner)
│   ├── world.js               # CollisionSystem, Camera, DialogueSystem, Packed SpriteAtlas (baseSheet + extraSheet + disposeWorld)
│   ├── entities.js            # EntityFactory (perspective depth scaling + pluggable NPC traits), EntityPool
│   └── renderer.js            # MapBackdrop/Renderer singleton buffers, Game loop, ?dev=1 inspection mode, O(1) manifest lazy loader
├── worlds/
│   ├── manifest.js            # Lightweight city catalog metadata (keeps initial load O(1))
│   └── <city_slug>/           # Per-city world pack (e.g., worlds/seoul/, worlds/napoli/)
│       ├── map-config.js      # palette, regions, walkableZones, colliders, landmarks, perspective, extraSkins, npcSpawns, effects
│       ├── sprites.js         # City-specific landmark/prop offscreen sprites (world.buildSprites) & optional world.createEntities
│       ├── backdrop.js        # SceneComposer-based Pass 1~3+ backdrop layer drawing
│       └── effects.js         # City-specific signature live effects (Zero-GC)
├── tools/                     # Automated QA, zoomed visual capture & deterministic media scripts
│   ├── _city_runner.py        # Shared localhost server, Playwright & deterministic frame stepper helpers
│   ├── qa-city.py             # Syntax, Zero-GC, geometry, 2x quadrant zoom, motion & switch regression QA
│   └── capture-media.py       # Official 1280x720 PNG, 10s 12fps GIF & deterministic 25s 30fps MP4 generator
└── docs/
    ├── agent/                 # Shared agent/developer guides and city generation playbook
    ├── <city_slug>/           # Optional city-specific documentation folder (named by city slug)
    └── plan/                  # Timestamped plan document sets
```

---

## 2. Module Responsibility Boundaries

| Layer / Module | Allowed Responsibilities | Prohibited Actions |
| --- | --- | --- |
| `engine/core.js`, `draw-utils.js` | Namespace, manifest registry, Zero-GC math/color LUT/path interpolation, timeline audio, input handling, pixel geometry primitives | Hardcoding city-specific coordinates, colors, or names |
| `engine/composer.js` | `RegionMask` (spatial masking for water/roads/plazas/buildings), `SceneComposer` (ordered execution across `L0_SKY`~`L7_MICRO_DETAIL` × `Pass 1..N` with `maxPass` support) | City-specific layer logic |
| `engine/kits/*`, `engine/effects-kit.js` | Parameterized 16-bit pixel generation kits and declarative Zero-GC live effects (traffic, path vehicles, crowds, watercraft, lighting, weather, fireworks) | Hardcoding city-specific names/coordinates; GC-inducing allocations inside the render loop |
| `engine/world.js`, `entities.js`, `renderer.js` | Collision checks, camera, dialogue box, single-sheet packed `SpriteAtlas` (`baseSheet` `256×240` + optional `extraSheet`), `perspective` depth scaling, pluggable NPC traits (`EntityFactory.registerTrait`), singleton buffer reuse, `disposeWorld()`, O(1) lazy loading (`loadWorld` / `switchWorld`), `?dev=1` isolated inspection | Exposing developer UI in the regular user HUD; leaking inactive city canvas memory |
| `worlds/manifest.js` | Registering lightweight metadata (`id`, `name`, `country`, `title`, `scripts`) for all cities | Including heavy coordinate or sprite data |
| `worlds/<city>/` | City-specific palettes, terrain, `regions`, `walkableZones`, landmarks, NPCs, `effects` data, custom sprites, backdrop passes, and signature effects | Direct global DOM manipulation; forcing boot via individual `window.addEventListener('load', ...)` calls |

---

## 3. Memory Management & Extensible Architecture

1. **O(1) Manifest Lazy Loading (`Lazy World Loader`)**:
   - On initial load, only `worlds/manifest.js` is read to populate the full city list in the HUD city selector (`#hud-city-select`). Only the scripts required for the target city are loaded sequentially via dynamic `<script>` tags during boot or switching (`PixelCity.loadWorld(id)` / `PixelCity.switchWorld(id)`).
2. **Single-Sheet Packed Atlas & Explicit Disposal (`PackedSpriteSheet` & `disposeWorld`)**:
   - The 9 shared character skins × 4 directions × 4 frames, shadows, and speech bubbles are packed once at startup into a single `SpriteAtlas.baseSheet` (`256×240`) and reused permanently.
   - If a city defines `cfg.extraSkins`, only one additional auxiliary sheet (`extraSheet`) is allocated.
   - When switching worlds, `SpriteAtlas.disposeWorld()` sets `width = 0; height = 0;` on every canvas in `props`, `worldSprites`, and `extraSheet` to immediately release raster memory, while `EntityPool.dispose()` clears the entity pool.
   - `MapBackdrop.canvas` and `Renderer.bufferCanvas` are reused as singletons and resized only when dimensions change.
3. **Perspective Depth Scaling (`perspective`) & Pluggable NPC Traits (`registerTrait`)**:
   - When `cfg.perspective = { minY, maxY, minScale, maxScale }` is configured, `EntityFactory.getPerspectiveScale(y)` scales character size and movement speed proportionally to `y` depth (fixed at `1.0` when omitted for full backward compatibility).
   - Beyond built-in traits (`photographer`, `busker`, `umbrella`), world packs can inject city-specific NPC behaviors via `EntityFactory.registerTrait(name, { init, update, render })`.
4. **Shared Promotion Rule**:
   - Any pixel drawing or effect logic reusable across two or more cities must be promoted into `engine/kits/` or `engine/effects-kit.js` rather than duplicated inside world packs.
