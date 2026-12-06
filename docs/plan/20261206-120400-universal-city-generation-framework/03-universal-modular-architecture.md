# 03. Universal Modular Architecture Design for City Generation

This document defines a **universal modular architecture** capable of composing and extending any city reference image—regardless of terrain, architectural style, time of day, or climate—without modifying the core engine.

---

## 1. Target Directory & Module Structure

```text
pixel-city/
├── engine/
│   ├── core.js              # PixelCity namespace, MathUtils, ColorUtils, PathUtils, Sound, Input
│   ├── draw-utils.js        # Core pixel geometry primitives (polygons, lines, ellipses/discs, Bayer dithering, clipping)
│   ├── composer.js          # [NEW] SceneComposer (Layer × Pass pipeline) & RegionMask (spatial region masking)
│   ├── kits/                # [NEW] Reusable universal pixel generation kits
│   │   ├── pixel-font.js    # 3x5 / 5x5 bitmap font renderer (shared by signs, billboards, firework text)
│   │   ├── sky-water-kit.js # Time-of-day sky bands, clouds/stars, water (river/sea/canal) ripples & reflections
│   │   ├── terrain-kit.js   # Mountain ridges, hills, cliffs, roads (lanes/crosswalks), retaining walls, stairs, tiled plazas
│   │   ├── arch-kit.js      # Distant skylines, 3/4 commercial buildings, low-rise housing, apartments, bridges, stalls/awnings/lamps
│   │   └── foliage-kit.js   # Conifers, broadleaf, pines, palms, cherry blossoms/autumn trees, planters + RegionMask forest scatter
│   ├── effects-kit.js       # [NEW] Zero-GC universal live effects (path traffic, crowd streams, watercraft, lighting, weather)
│   ├── world.js             # CollisionSystem, Camera (zoom/bounds), DialogueSystem, PackedSpriteSheet
│   ├── entities.js          # EntityFactory (perspective scaling + pluggable NPC traits) & EntityPool
│   └── renderer.js          # MapBackdrop, Renderer, Game loop, manifest lazy loader & theme application
└── worlds/
    ├── manifest.js          # [NEW] Registered city catalog metadata
    └── <city_slug>/         # Per-city world pack (multi-pass structure)
        ├── map-config.js    # Spatial blueprint, palette, region mask zones, walkable zones, colliders, landmarks, effect configs
        ├── sprites.js       # City-unique landmark and prop offscreen sprites
        ├── backdrop.js      # SceneComposer Pass 1 ~ Pass 3+ layer registrations
        └── effects.js       # EffectsKit preset bindings + city-unique signature effects
```

---

## 2. Support for 5 Urban Spatial Archetypes

Generalize camera, terrain, and perspective settings so any reference image composition maps cleanly onto one of five standard spatial archetypes (or a hybrid of them).

| Archetype | Representative Cities | Composition Characteristics | Key Kits Used |
| --- | --- | --- | --- |
| **A. Overlook Panorama** | Seoul Namsan, Florence Piazzale Michelangelo, Rio Corcovado | Foreground elevated plaza/promenade + midground river/downtown + distant horizon | `TerrainKit` (retaining walls/stairs), `SkyWaterKit`, distant `ArchKit` |
| **B. Waterfront & Canal** | Venice, Amsterdam, Paris Seine, Singapore Marina Bay | Waterway cuts across center/diagonal, linked by bridges and dual-bank pedestrian decks | `SkyWaterKit` (water reflections), `ArchKit` (arch/truss bridges), watercraft |
| **C. Urban Canyon & Crossing** | Tokyo Shibuya/Shinjuku, NYC Times Square, Seoul Myeongdong | Low sky ratio; dominated by 3/4 building clusters, neon signage, and major crosswalks | `ArchKit` (high-rise/commercial/neon), `PixelFont`, `EffectsKit` (crowds/traffic/media facades) |
| **D. Coastal & Terraced Cliff** | Santorini, Amalfi, Busan Gamcheon/Haeundae, Sydney Harbour | Ocean waves/beach/harbor + stepped hillside terraced architecture | `SkyWaterKit` (waves/shoreline), `TerrainKit` (stepped terraces), ships/seagulls |
| **E. Historic Plaza & Citadel** | Kyoto Gion, Prague Old Town, Rome Colosseum area | Traditional stone/timber architecture, ramparts, spires/domes, cobblestone plazas, outdoor cafes | `ArchKit` (gables/domes/spires/arcades), `TerrainKit` (cobblestone patterns) |

---

## 3. Core Shared Module Specifications

### 3.1 `SceneComposer` & `RegionMask` (`engine/composer.js`)
- **`RegionMask` (Spatial Zone Registry)**:
  - World packs register polygon/rectangle zones for `water`, `road`, `plaza`, and `buildingFootprint`; any generator can query `mask.isBlocked(x, y, ['water', 'road'])` immediately.
  - Foliage clusters (`FoliageKit.scatterTrees`), grass/rock scatterers, and static crowd placers automatically consult `RegionMask`, **eliminating trees spawning on water or roadways at the architectural level**.
- **`SceneComposer` (Layer × Pass Pipeline)**:
  - Sorts and executes drawing tasks in standard depth-layer order (`L0_SKY`, `L1_HORIZON`, `L2_WATER_TERRAIN`, `L3_DISTRICTS`, `L4_ROADS_PLAZAS`, `L5_LANDMARKS`, `L6_FOLIAGE_LIGHTING`, `L7_MICRO_DETAIL`).
  - Tags each step with `pass: 1 | 2 | 3` to support cumulative pass-by-pass rendering and debug verification.

### 3.2 Universal Pixel Generation Kits (`engine/kits/*`)
Every kit function must be a **pure parameterized function accepting `palette` and an options object, never hardcoding city-specific colors**.

1. **`SkyWaterKit`**:
   - `drawSkyBands(ctx, width, bands, ditherHeight)`: Generate arbitrary sky bands with Bayer-dithered transitions for daytime, sunset, night, or dawn.
   - `drawCelestialGlow(ctx, cx, cy, rings)` / `drawStars(ctx, rect, density, seed)` / `drawClouds(ctx, clouds, palette)`.
   - `drawWaterBody(ctx, region, bands, rippleOpts)` & `drawWaterReflection(ctx, x, y, w, h, color, seed)`: Render river/sea/canal depth gradients, ripples, and building/neon water reflections.
2. **`TerrainKit`**:
   - `drawMountainRidge`, `drawRockCliff`, `drawRetainingWall`, `drawPavedPlaza` (polygon clipping + isometric/orthogonal/cobblestone tile patterns), `drawParapetStairs`, `drawRoadPath` (curbs + asphalt/stone road + centerlines/crosswalks).
3. **`ArchKit`**:
   - `drawDistantSkyline(ctx, range, baseY, styleOpts)`: Auto-generate distant building silhouettes and lit windows.
   - `drawCommercialBuilding(ctx, spec)`: 3/4 commercial/office buildings (facade, shaded right extrusion, roof style, window grid, awnings, front/projecting sign slots).
   - `drawResidentialBlock(ctx, spec)`: Low-rise townhouses, villas, traditional houses, and mid-rise apartment variants.
   - `drawBridge(ctx, spec)`: Parameterized girder, truss, arch, and suspension bridge styles.
   - `drawStreetFurniture(ctx, type, x, y, style)`: Benches, streetlights, stone lanterns, bus/tram stops, market stalls, parasol tables.
4. **`FoliageKit`**:
   - Species presets: `conifer`, `broadleaf`, `autumnOak`, `redPine`, `cherryBlossom`, `palm`, `cypress`, `shrub`.
   - `scatterCluster(ctx, bounds, count, speciesMix, regionMask, seed)`: Y-sorted placement that automatically avoids forbidden zones (`water`, `road`, `plaza`).
5. **`PixelFont`**:
   - Unified `3×5` and `5×5` bitmap glyphs for alphanumeric characters and basic symbols, supporting outlines, scaling, and letter spacing.

### 3.3 Declarative Live Effects Kit (`engine/effects-kit.js`)
Provides a Zero-GC effect runner that works automatically by declaring data inside `MAP_CONFIG.effects`, requiring zero boilerplate code:
- `trafficRoutes`: Polyline routes + vehicle styles (`car`, `bus`, `tram`, `train`) + stop zones (`stopRange`).
- `crowdStreams`: Horizontal/vertical/polyline pedestrian streams + headcount + clothing palette + walk speed.
- `watercraftRoutes`: Shuttle/loop paths for cruise boats, yachts, gondolas, ferries, and barges.
- `blinkingBeacons` & `streetlamps`: Aviation obstruction lights, lighthouses, streetlight glows, neon blinking, media facade waves.
- `weather`: `none | rain | snow | petals | mist | fireflies` particle and wet-pavement reflection presets.
- `skyShows`: Fireworks (`bursts`), pixel-text fireworks (`wordBursts`), aircraft, and hot-air balloons.

### 3.4 Entity Generalization Extensions (`engine/entities.js`)
- **Perspective Depth Scaling (`depthScale`)**:
  - When `config.perspective = { minY, maxY, minScale, maxScale }` is defined, subtly scale player and NPC render dimensions and walk speed proportionally to `y` depth (defaults to fixed `1.0` for 100% backward compatibility).
- **Pluggable NPC Traits (`EntityFactory.registerTrait`)**:
  - Extract existing `cameraFlash` and `isBusker` behaviors into built-in traits (`photographer`, `busker`), and open registration so world packs can add custom traits (e.g., `umbrella`, `cafeSeated`, `lanternHolder`).
