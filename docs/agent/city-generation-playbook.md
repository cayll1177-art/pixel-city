# City Generation Playbook (Seoul-Benchmark Reference-to-City SOP)

This playbook is the mandatory standard operating protocol for all agents creating a new city in **Pixel City**. Its goal is to guarantee that every new city (e.g., London, Paris, Tokyo, New York, Venice, Rome) matches the **handcrafted 16-bit density, architectural authenticity, storytelling depth, and living-world energy** established by the flagship reference worlds—**Seoul** (`worlds/seoul/`, walkable overlook panorama) and **Napoli** (`worlds/napoli/`, coastal racing & custom simulation panorama).


> **Working from a Visual Reference Image?** Follow [reference-image-pipeline.md](./reference-image-pipeline.md) for `80px` coordinate grid preprocessing (`tools/qa-city.py --ref`), two-phase quantitative/visual QA, overhead occlusion rules, and optional multi-agent/subagent role division.

> **Core Rule — Never Ship a 1-Shot Render**:
> A city delivered after a single build pass—or with only 4–5 isolated landmarks surrounded by generic boxes and flat green fill—**fails Visual QA**. Every city must meet the **Quantitative Density & Content Benchmark** below, progress through **Stage 0 → Pass 1 → Pass 2 → Pass 3 → Pass 4**, and complete **at least 3 autonomous visual render-inspect-refine rounds** using `tools/qa-city.py` before declaring completion.

---

## 1. The Seoul Quality Benchmark (Mandatory Density & Content Floor)

Before considering any new city "complete", verify it meets or exceeds these concrete minimums derived from `worlds/seoul/`:

| Dimension | Minimum Quality Floor | Flagship Seoul Reference (`worlds/seoul/`) |
| :--- | :--- | :--- |
| **Named Districts / Zones** | **8–12 distinct districts** tiling 100% of `1280×720` (zero unauthored empty voids) | 12 zones: Lotte World, Han River & Sebitseom, Yeouido, Seoul Station, Airport, DDP, Hanok Village, Expanded Myeong-dong, Namsan Summit, Namsan Park, Itaewon Festival, Haebangchon |
| **Custom Hand-Drawn Hero Landmarks** | **10–15 bespoke architectural routines** (not generic `ArchKit` boxes) | N Seoul Tower, Palgakjeong, Bongsudae, Lotte World Tower, Lotte World (Dome/Gyro Drop/Castle/Coaster/Viking), National Assembly, 63 Building, Sebitseom, Old + KTX Seoul Station, Airport Terminal + ATC, DDP, 6 Hanoks, Myeong-dong Cathedral, Central Mosque, Namsan Library, Shinheung Market |
| **Legible Real-World / Local Signage** | **15–25 crisp signs** via `PixelFont` / `ArchKit.MICRO_FONT` | `SEOUL`, `KTX`, `AIRPORT`, `DAISO`, `OLIVE YOUNG`, `KPOP`, `MART`, `MALL`, `CINE`, `HOTEL`, `BANK`, `CAFE`, `BAR`, `ITAEWON`, `MARKET`, `LIBRARY`, `24H`, `BAKE`, `LOCK`, `BUS` |
| **Living Storytelling Micro-Hubs** | **4+ everyday-life cultural hubs** (festivals, markets, parks, queues, leisure) | Itaewon Global Village Festival (12 country booths + world flags + stage), Shinheung Market, Myeong-dong street-food alley, Namsan Park (brook + footbridge + badminton court), Bus Stop queue (12 passengers), Hangang Floating Concert Deck |
| **Interactive Landmarks (`cfg.landmarks`)** | **10–16 reachable story triggers** (100% inside `walkableZones`, 0 inside `colliders`) | 14 interactive triggers with 2-page lore each |
| **Animated NPCs (`cfg.npcSpawns`)** | **45–75+ varied NPCs** (strollers, queues, photographers, buskers, seated groups; 0 collider overlaps) | 70+ NPCs across plaza, steps, bus stop, trails, and overlooks |
| **Concurrent Live Animation Layers** | **8–12 simultaneous animated systems** (`cfg.effects` + custom `effects.js`) | Blue & Green buses with station stops, bridge/riverfront traffic, 8+ crowd streams, 15+ watercraft, dual cable cars, live runway takeoff + cruising jet, Lotte World rides, rainbow fountain, fireworks + word fireworks, festival spotlights, flickering lamps |
| **Custom Art vs. Kit Ratio** | Kits for infill only; **bespoke pixel routines** for every hero monument, festival, market & transit hub | `backdrop.js` (~5,000 lines), `map-config.js` (~1,150 lines), `sprites.js` (~840 lines), `effects.js` (~460 lines) |

---

## 2. Stage 0 — Reference Anatomy & Full-Canvas District Grid Blueprint

Before writing any code, complete the 8-point blueprint below and lock it into `worlds/<city_slug>/map-config.js`.

### 2.1 Eight-Point City Specification
1. **Spatial Archetype (Combine 1 Primary + 1 Secondary)**:
   - **A. Overlook Panorama**: Elevated foreground plaza + midground river/districts + distant skyline (Seoul, Florence, Rio, Edinburgh)
   - **B. Waterfront & Canal**: Waterway cutting across the frame with bridges and dual-bank promenades (London Thames, Paris Seine, Venice, Amsterdam, Singapore)
   - **C. Urban Canyon & Crossing**: Low sky ratio, 3/4 skyscrapers, iconic junctions, neon billboards, transit (Tokyo Shibuya/Shinjuku, New York Times Square, Hong Kong)
   - **D. Coastal & Terraced Cliff**: Harbor/sea + stepped hillside village (Santorini, Amalfi, Sydney, Lisbon, Busan)
   - **E. Historic Plaza & Citadel**: Cobblestone square, cathedral/dome/spire, arcades, open-air cafes (Prague, Rome, Vienna, Kyoto)
2. **Vertical Y-Band Depth Partitioning (`1280×720`)**:
   - Assign exact Y ranges for Sky (`y0..y1`), Distant Mountains/Skyline (`y1..y2`), Waterway/Midground Districts (`y2..y3`), and Foreground Walkable Stage (`y3..720`).
   - Configure optional `cfg.perspective = { minY, maxY, minScale, maxScale }` for deep-perspective layouts.
3. **Full-Canvas 2D District Grid (Mandatory Anti-Dead-Zone Map)**:
   - Partition the entire `1280×720` canvas into a **3×3 or 4×3 grid** (West / Center-West / Center-East / East × Horizon / Midground / Foreground).
   - **Every single cell must have an assigned named district, landmark, park, waterway, or street activity.** No cell may be left as plain grass, flat asphalt, or copy-pasted filler.
4. **10–15 Signature Landmark Bounding Boxes**:
   - Define exact `(cx, cy, w, h)` footprints, custom silhouette features (spires, domes, glass roofs, Gothic arches, Ferris wheels, truss bridges, terminals), and exact signage strings.
5. **Key Light Direction & Mood-Harmonized 32–64 Color Palette**:
   - Lock one consistent directional key light (e.g., upper-left golden sunset, blue-hour twilight, crisp overcast London dusk, warm Parisian evening).
   - **Palette Harmonization Rule**: Harmonize every brand sign, rooftop, and distant skyscraper to the scene's ambient color temperature. Avoid raw unmuted `#ff0000` / `#00ff00` primaries that clash with golden-hour or twilight palettes; tint distant skylines with 5–7 gentle pastel/atmospheric tones (`ArchKit.drawDistantSkyline` `palettes`).
6. **Walkable Circulation (`walkableZones`) & Reachable Landmarks (`landmarks`)**:
   - Connect all foreground plazas, promenades, stairs, bridges, and viewing terraces seamlessly.
   - Verify mathematically that `spawn` and every `landmark` center lie inside `walkableZones` and outside all `colliders`.
7. **Local Flavor, Iconic Transit & Living Stories**:
   - Specify signature city transit (double-decker buses, black cabs, river clippers, metro entrances, trams, gondolas, cable cars, regional rail, airport jets), street furniture (telephone boxes, kiosks, bookstalls, lamp styles), `extraSkins`, and NPC `traits` (`photographer`, `busker`, `umbrella`, or custom traits).
8. **`RegionMask` Exclusion Polygons (`cfg.regions`)**:
   - Register all `water`, `road`, `plaza`, and `building` polygons upfront so `FoliageKit.scatterCluster` and `TerrainKit.scatterGroundDetails` never draw trees or boulders on streets, water, or roofs.

### 2.2 Concrete Multi-City District Grid Recipes (Target Density Examples)

Use these reference blueprints to calibrate content density when creating new cities:

| Band / Column | London (Thames Twilight Panorama) | Paris (Seine Golden-Hour Panorama) |
| :--- | :--- | :--- |
| **Horizon West** | Canary Wharf pastel towers + Heathrow approaching airliner | La Défense pastel towers + Arc de Triomphe + Montgolfière balloon |
| **Horizon Center** | St. Paul's Cathedral dome + The Shard (live media/beacon) + Gherkin & Walkie-Talkie | Sacré-Cœur Basilica & Montmartre windmill + distant Haussmann skyline |
| **Horizon East** | London Eye (slowly rotating cabins in `effects.js`) + Westminster & Big Ben clockface | Eiffel Tower (live hourly sparkling lights in `effects.js`) + Champ de Mars |
| **Waterfront / Mid** | River Thames + Tower Bridge (animated bascule lift / traffic) + Thames Clippers, ferries & sailboats | River Seine + Pont Alexandre III & Pont Neuf + Bateaux Mouches cruise boats + green Bouquiniste bookstalls |
| **Midground West** | Soho & Piccadilly Circus (curved billboards, `THEATRE`, `PUB`, `TEA`, red double-decker buses & black cabs) | Louvre Glass Pyramid & Cour Napoléon courtyard + museum queue |
| **Midground East** | Borough Market (arched iron roof, food stalls, `MARKET`, `BAKERY`, `COFFEE` crowds) | Notre-Dame Cathedral (twin towers, rose window) + Île de la Cité promenade |
| **Foreground Stage** | Walkable South Bank / Covent Garden Plaza (street buskers, red telephone boxes, Underground Roundel entrance, waiting bus queue, riverside benches & lamps) | Walkable Left Bank / Trocadéro & Rue Cler Plaza (Art Nouveau `METRO` entrance, outdoor bistro tables, `CAFE`/`PATISSERIE`/`BISTRO`, flower stalls, buskers, painters) |
| **Foreground Side Parks** | Hyde Park / St. James's Park (pond, ducks, wooden footbridge, tennis/lawn, diverse oaks/cypress/autumn foliage) | Luxembourg Gardens (octagonal Medici pond with toy sailboats, stone balustrade, clipped cypress & chestnut rows) |

---

## 3. Pixel City 16-Bit Art Direction Rules

1. **Strict Pixel Discipline (No Blur, Anti-Aliasing, or Canvas Gradients)**:
   - Keep `imageSmoothingEnabled = false` everywhere.
   - Never use `createLinearGradient`, `createRadialGradient`, `shadowBlur`, or CSS filters. Use **stepped color bands + Bayer dithering (`DrawUtils.drawDitherSeam`) + integer coordinates (`Math.round` / `Math.floor`)**.
2. **No Flat Boxes or Simplistic Blobs**:
   - Every building requires a **lit front facade + 3/4 shaded side face + detailed roof/coping + `1px` dark outline (`palette.outline`)**.
   - Never rely exclusively on `ArchKit.drawCommercialBuilding` for hero monuments. Write bespoke pixel drawing routines for iconic architecture (domes, trusses, Gothic spires, tiled roofs, glass domes, markets, festival stages, airports).
3. **Tree & Foliage Diversity Rule**:
   - Never fill a hillside or park with a single repetitive tree silhouette. Combine **4–6 distinct species** (`drawConifer`, `drawCypress`, `drawMapleTree`, `drawGinkgoTree`, `drawBroadleaf`, `drawPine`, `drawPalm`) in Y-sorted order with natural height and color variation.
4. **Crisp District Boundaries & Grounding**:
   - Separate adjacent terraced districts with `3–4px` stone retaining curbs, sidewalks, stairs, or tree buffers so rooftops never jam flush against an upper terrace.
   - Ground every prop, vehicle, building, tree, and character with subtle contact shadows or plinths.
5. **Walkable Stage Legibility**:
   - Keep `walkableZones` slightly calmer in value contrast than surrounding roofs/trees so `16×24` characters and `!` speech bubbles read instantaneously.
   - Keep aerial wires/cables subtle (`globalAlpha ~0.55–0.65`) when crossing over shop signage.

---

## 4. 4-Stage Iterative Pipeline & Mandatory Multi-Round Zoomed QA

Structure every city backdrop with `SceneComposer.defineBackdrop('<city_slug>', (composer, cfg, kits) => { ... })`. Do not advance past a stage until its Critique Gate passes.

### Pass 1 (`layout-and-masks`) — Composition, Horizon, Roads, Waterways & `RegionMask`
- Sky bands, Bayer dither seams, clouds/celestial glow (`SkyWaterKit`)
- Distant mountains/horizon, water bodies, embankments (`SkyWaterKit`, `TerrainKit`)
- Terrain hills, arterial road network (`TerrainKit.drawRoadPath`), plaza base polygons, retaining wall masses
- Full `RegionMask` registration (`cfg.regions` + dynamic `mask.addPoly`/`mask.addRect`)
- **Gate 1**: Verify at `?city=<id>&dev=1&maxPass=1` with `D` overlay that sky/water/ground proportions match the blueprint, `spawn` and all `walkableZones` connect cleanly, and cyan `RegionMask` covers every road, waterway, plaza, and major building footprint.

### Pass 2 (`structures-and-foliage`) — Hero Landmarks, Districts, Foliage & `sprites.js`
- Bespoke hand-drawn pixel routines for all **10–15 signature landmarks**
- Multi-tone distant skyline (`ArchKit.drawDistantSkyline` with `palettes`), bridges, commercial/residential districts, markets, parks, and cultural hubs
- Y-sorted multi-species tree clusters filtered through `RegionMask` (`FoliageKit`)
- Y-sorted foreground props in `worlds/<city>/sprites.js` (`SpriteAtlas.props` / `worldSprites`)
- **Gate 2**: Verify at `?city=<id>&dev=1&maxPass=2` that there are **0** trees/props intruding on roads, water, or roofs, all hero buildings show rich architectural silhouettes and 3/4 depth, and `foregroundProps` `yBase` matches `colliders`.

### Pass 3 (`micro-details-and-fixtures` + Mandatory Pass 3-2 / 3-3 Refinement Rounds)
- Isometric/cobble plaza paving (`TerrainKit.drawPavedPlaza`), pebbles, wildflowers, and stone curbs (`TerrainKit.scatterGroundDetails`)
- **15–25 crisp real-world/local signs** (`PixelFont` / `ArchKit.MICRO_FONT`), striped awnings, street stalls (`ArchKit.drawStreetStall`), festival garlands, string lights, fountains, benches (`ArchKit.drawBench`), lamps (`ArchKit.drawStreetlampPost`), water reflections (`SkyWaterKit.drawWaterReflection`)
- **Dead Zone & Seam Audit (Pass 3-2 / 3-3)**: Inspect every single grid cell from Stage 0. Eliminate every sparse corner, tight rooftop seam, stray lamp, or flat grass void by adding curated micro-stories (planters, stalls, park courts, fountains, diverse trees, signage).
- **Gate 3**: Verify at `?city=<id>&dev=1&maxPass=3` that all 8–12 districts feel densely inhabited, cohesive in color saturation, and rich in city-specific identity.

### Pass 4 (`living-world-and-zoomed-qa`) — Live Effects, NPCs & Mandatory Zoomed Browser QA
- Configure **8–12 concurrent live animation layers** in `cfg.effects` (`EffectsKit`) + bespoke kinetic city landmarks in `worlds/<city>/effects.js` (Strict Zero-GC — zero `rgba()` string concatenation, zero per-frame object/array/closure allocations)
- Populate **45–75+ NPCs** with queues, strolling loops, photographers, buskers, and local `extraSkins`
- Register the city in `worlds/manifest.js` with versioned script URLs (`?v=1.0.0`)
- **Mandatory Automated QA & Multi-Round Visual Refinement (`tools/qa-city.py`)**:
  Run `python tools/qa-city.py <city_slug>` at every refinement round. It automatically executes `node --check`, Zero-GC & lifecycle hygiene checks, live `CollisionSystem` walkability/landmark checks, multi-city switch regression testing, and generates **8 inspection PNGs** (`full.png`, `quad_nw.png`, `quad_ne.png`, `quad_sw.png`, `quad_se.png` at 2× nearest-neighbor zoom, plus `motion_t0.png`, `motion_t3.png`, `motion_t6.png`).

### 4.1 Mandatory Autonomous Visual Iteration Protocol (Minimum 3 Rounds)

> **Never treat the first working render as finished.** An agent MUST execute **at least 3 complete render → visual inspection → code refinement rounds** before finalizing the city:

| Round | Inspection Targets (Generated by `tools/qa-city.py <city_slug>`) | Required Refinements Before Advancing |
| :--- | :--- | :--- |
| **Round 1 — Silhouette & Composition** | Open `full.png` | Verify vertical depth bands, horizon/waterway/road proportions, landmark silhouettes, and 100% 2D district grid coverage. Fix any awkward geometry, flat empty zones, or unbalanced framing immediately. |
| **Round 2 — 2× Quadrant Detail & Seam Audit** | Open all 4 zoomed crops (`quad_nw.png`, `quad_ne.png`, `quad_sw.png`, `quad_se.png`) | Inspect every district at 2× zoom for Dead Zones, flush/colliding rooftops, stray streetlamps on roofs, trees intruding on roads/water, over-saturated neon clashing with ambient lighting, illegible micro-fonts, and repetitive tree shapes. Backport fixes into Pass 2/3 and re-run `tools/qa-city.py`. |
| **Round 3 — Multi-Frame Motion & Lifecycle Polish** | Open `motion_t0.png`, `motion_t3.png`, `motion_t6.png` + check switch regression output | Confirm vehicles, watercraft, trains, NPCs, lighting, and bespoke animations visibly progress smoothly across `t = 0s → 3s → 6s` with proper Y-sorting and zero clipping. Confirm 0 console/page errors across repeated city switching. |

### 4.2 Self-Critique Gate Scorecard (6/6 Must Pass)

After Round 3, score the rendered city strictly across all 6 axes. If **any axis fails**, run another targeted refinement round until all 6 pass:

1. **Zero Dead Zones**: Every cell of the 3×3 or 4×3 district grid contains intentional architecture, landmarks, parks, transit, or street-life activity.
2. **Hero Silhouette Recognition**: All 10–15 signature landmarks are immediately recognizable by silhouette without reading labels.
3. **Color & Lighting Cohesion**: One directional key light and one unified ambient temperature govern sky, water, roofs, signs, and vehicles.
4. **Depth & Grounding**: Clear visual separation between horizon, midground, and walkable foreground; crisp curbs/retaining walls and contact shadows under buildings, props, and NPCs.
5. **Living World Motion**: 8–12 concurrent moving systems confirmed alive across `motion_t0/t3/t6.png` (`mean diff > 0`).
6. **Zero-Defect Runtime & Lifecycle**: `python tools/qa-city.py <city_slug>` exits with code `0` (0 syntax errors, 0 unreachable landmarks, 0 console errors, 0 city-switch `InvalidStateError` issues).

### 4.3 Official Showcase Media Generation (`tools/capture-media.py`)

Once all 6 Scorecard axes pass, generate the city's official media bundle inside `assets/<city_slug>/` with one command:

```bash
python tools/capture-media.py <city_slug>
```

This produces `pixel-city-<city_slug>.png` (`1280×720`), `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps, 20s), and `pixel-city-<city_slug>-25s.mp4` (`1280×720`, deterministic 30 fps, 25s / 750 frames, zero startup stutter).

### 4.4 Custom Dynamic Simulation Pattern (`world.createEntities`)

For action-heavy or simulation-driven cities (such as `worlds/napoli/` with multi-car racing physics, dynamic dust/skids, and overhead arches), implement the optional `world.createEntities(EntityFactory, cfg)` hook in `sprites.js` returning an array of Y-sorted custom entity objects `{ x, y, yBase, update(dt, elapsed), render(ctx) }`:
- Drive shared simulation state once per tick via a `lastStepElapsed` guard inside `update(dt, elapsed)`.
- Keep all particle pools, trig tables, and scratch vectors pre-allocated at module scope (Strict Zero-GC).
- Always rebuild or validate `canvas.width > 0` for any cached offscreen sprites inside `world.buildSprites(atlas, cfg)` so switching away and returning never hits a disposed `0×0` canvas.

---

## 5. `?dev=1` Developer Inspection Tools

> **UI/UX Rule**: Developer inspection shortcuts are active **only when `?dev=1` is present** in the URL. Never expose developer buttons in the production HUD.

| URL Parameter / Key | Behavior |
| :--- | :--- |
| `?city=<id>&dev=1` | Boot target city in developer inspection mode |
| `?city=<id>&dev=1&maxPass=1\|2\|3` | Render cumulatively through Pass 1, 2, or 3 |
| `?city=<id>&dev=1&ref=<url>&refAlpha=0.35` | Overlay reference image at given opacity (`0.0–1.0`) |
| `1` / `2` / `3` / `0` | Switch rendered backdrop pass (`Pass 1`, `1–2`, `1–3`, `ALL`) |
| `D` | Toggle debug overlay (`100px` grid, cyan `RegionMask`, green `walkableZones`, red `colliders`, yellow `landmarks`; click logs `[x, y]`) |
| `R` / `[` / `]` | Toggle reference image overlay and adjust opacity by `-0.1` / `+0.1` |

---

## 6. Shared Pixel Kits & `EffectsKit` Quick Reference (Synced)

Access via the `kits` argument in `SceneComposer.defineBackdrop` (`{ MathUtils, DrawUtils, ColorUtils, PathUtils, PixelFont, SkyWaterKit, TerrainKit, ArchKit, FoliageKit }`) or `PixelCity.<Kit>`.

### 6.1 Core & Geometry (`engine/core.js`, `engine/draw-utils.js`)
- **`ColorUtils`**: `hslToHex(h, s, l)`, `buildHueLUT(steps, sat, light)`, `fillRectAlpha(ctx, x, y, w, h, hex, alpha)`, `HUE_LUT_64`, `HUE_LUT_BRIGHT_64`
- **`PathUtils`**: `compile(pts)`, `sample(compiled, t, outVec)`, `sampleBySegment(compiled, t, outVec)`
- **`DrawUtils`**: `fillPoly`, `drawStrokePath`, `drawLineThick`, `fillPixelDisc`, `fillPixelDisc1px`, `fillPixelEllipse`, `drawDitherSeam`, `clipPoly`, `drawDashedPath`, `drawMountainRidge`

### 6.2 `PixelFont` (`engine/kits/pixel-font.js`)
- `GLYPHS`: Full `A–Z`, `0–9`, `@` (heart), `*` (star), `!`, `?`, `-`, `/`, `:`, `.`, `&`, `+`, `'`, ` `, `#`
- `measureWidth(text, scale, charGap, customGlyphs, spaceWidth)`
- `drawGlyph(ctx, glyphRows, x, y, scale, color, outlineColor)`
- `drawText(ctx, text, x, y, { scale, gap, spaceWidth, color, outlineColor, align, customGlyphs })`

### 6.3 `SkyWaterKit` (`engine/kits/sky-water-kit.js`)
- `drawSkyBands(ctx, width, bands, ditherSeams)`
- `drawCelestialGlow(ctx, cx, cy, rings)`
- `drawStars(ctx, x, y, w, h, count, seed, colors)`
- `drawClouds(ctx, clouds, palette)`
- `drawWaterBody(ctx, bands, rippleOpts)`
- `drawWaterReflection(ctx, x, y, w, h, col, alpha, seed)`
- `drawWaterfrontEmbankment(ctx, x, y, w, layers)`

### 6.4 `TerrainKit` (`engine/kits/terrain-kit.js`)
- `drawMountainLayers(ctx, layers)`
- `drawGraniteCliff(ctx, x, y, w, h, palette)`
- `drawRetainingWall(ctx, topPts, depth, opts)`
- `drawPavedPlaza(ctx, polygon, opts)` (`style`: `'isometric'|'orthogonal'|'cobble'|'none'`)
- `drawParapetStairs(ctx, x1, y1, x2, y2, width, count, palette)`
- `drawRoadPath(ctx, pts, opts)`
- `drawRailing(ctx, x1, y1, x2, y2, opts)`
- `drawFortressWall(ctx, pts, palette)`
- `scatterGroundDetails(ctx, bounds, count, opts, regionMask)`

### 6.5 `ArchKit` (`engine/kits/arch-kit.js`)
- `drawDistantSkyline(ctx, { x0, x1, step, baseY, minH, maxH, seed, shadeCol, litCol, palettes, windowCol, windowProb })` — pass `palettes: [{ shade, lit }, ...]` for rich multi-tone atmospheric skylines
- `drawCommercialBuilding(ctx, spec)` — supports `sign1`, `sign2`, `bladeSide`, `isGlass`, `rooftopBillboard`, `awningCols`
- `drawResidentialHouse(ctx, spec)` — `style`: `'flat'|'gable'|'rooftopLights'|'mansard'`
- `drawApartmentBlock(ctx, spec)`
- `drawBridge(ctx, spec)` — `style`: `'girder'|'truss'|'arch'|'suspension'`
- `drawStreetStall(ctx, x, y, opts)`
- `drawBench(ctx, x, y, outline)`
- `drawStreetlampPost(ctx, x, y, { style: 'vintage'|'modern'|'stoneLantern', outline, lampGlow, postCol, armDir })`
- `MICRO_FONT` & `drawMicroText(ctx, text, x, y, color)`: compact 3×5 pixel font covering full `A–Z`, `0–9` for crisp storefront signage

### 6.6 `FoliageKit` (`engine/kits/foliage-kit.js`)
- `drawConifer(ctx, cx, cy, r, seed, palette)` — jagged evergreen conifer
- `drawCypress(ctx, cx, cy, r, seed, palette, variant)` — tall slender columnar cypress (`'green'|'olive'|'autumn'|'gold'`)
- `drawMapleTree(ctx, cx, cy, r, seed, palette, variant)` — layered wide-crown maple (`'red'|'crimson'|'orange'|'green'`)
- `drawGinkgoTree(ctx, cx, cy, r, seed, palette, variant)` — fan-crowned golden ginkgo (`'gold'|'amber'|'green'`)
- `drawBroadleaf(ctx, cx, cy, r, seed, palette, variant)` — rounded 3-slab broadleaf (`'auto'|'green'|'olive'|'autumn'|'cherry'|'mapleRed'|'ginkgoYellow'`)
- `drawPine(ctx, cx, cy, r, seed, palette)` — sculpted horizontal-bough pine
- `drawPalm(ctx, cx, cy, r, seed, palette)` — arched coastal palm
- `drawRoadsideTree(ctx, cx, cy, r, opts)` — sidewalk tree with optional tree pit
- `scatterCluster(ctx, rx, ry, rw, rh, count, opts, regionMask)` — Y-sorted species mix filtered against `RegionMask`

### 6.7 `EffectsKit` (`engine/effects-kit.js` — Strict Zero-GC)
Declared under `cfg.effects`, compiled once via `EffectsKit.prepare(cfg.effects)`, and invoked automatically every frame (`renderBehind` / `renderAbove`):

| `cfg.effects` Key / Method | Options & Capabilities |
| :--- | :--- |
| `trafficLanes` / `renderTrafficLanes` | Linear distant headlight/taillight streams (`ax, ay, bx, by, count, speed, col, w, h`) |
| `pathVehicles` / `renderPathVehicles` | Curved polyline vehicles (`style: 'bus'|'shuttle'|'car'|'tram'`, `compact: true` for crisp 32×18px buses, `badgeLetter`, `badgeBg`, `roofPodColor`, `plateColor`, `stopWindow`, `stopAt`, `reverse`, `useSegmentSampling`) |
| `crowdStreams` / `renderCrowdStreams` | Animated miniature/medium pedestrian streams along X/Y corridors (`axis`, `count`, `scale`, `layer`, `coats`, `staticPoints`) |
| `watercraft` / `renderWatercraft` | Animated water & riverside vessels (`type: 'yacht'|'sailboat'|'gondola'|'ferry'|'duckBoat'|'kayak'|'paddleboard'|'windsurf'|'jetSki'|'cyclist'`) |
| `flickerLights` / `renderFlickerLights` | Softly pulsing streetlamps, shop glows & lanterns |
| `beacons` / `renderBlinkingBeacons` | Pulsing tower/spire/ATC aviation warning lights |
| `mediaFacades` / `renderMediaFacades` | `HUE_LUT_64` animated skyscraper light facades + water reflections |
| `fireworks` / `renderFireworks` | Multi-burst sky fireworks with water reflections |
| `wordFireworks` / `renderWordFireworks` | `PixelFont` multi-line animated sky text fireworks |
| `plane` / `renderDistantPlane` | High-altitude cruising airliner (powered by `drawDetailedAirliner`) |
| `drawDetailedAirliner` | Reusable Zero-GC procedural commercial jet (`ctx, cx, cy, facing, pitchRad, tailCol, stripeCol, showGear, strobeOn, showHeadlight`) — ideal for airport takeoffs, landings, and sky traffic |
| `driftingSprites` / `renderDriftingSprite` | Slowly drifting cached offscreen sprites (hot-air balloons, blimps; `layer: 'behind'|'above'`) |
| `weather` / `renderWeather` | Zero-GC particle overlays (`'none'|'rain'|'snow'|'petals'|'mist'|'fireflies'`) |

---

## 7. Standard AI Agent Prompt Template (Copy & Paste)

When instructing an AI agent in a fresh session to create a new city matching Seoul and Napoli quality, use the prompt below:

```text
Create a new Pixel City world pack for <CITY_NAME> (<COUNTRY>, slug: `<city_slug>`) following `AGENTS.md` and every guide in `docs/agent/`.

Requirements:
1. Read `docs/agent/city-generation-playbook.md`, `docs/agent/world-pack-guide.md`, `docs/agent/coding-standards.md`, and `docs/agent/ui-ux-guidelines.md` first.
2. Do NOT modify `engine/` or `index.html` unless promoting a genuinely city-agnostic kit primitive.
3. Build `worlds/<city_slug>/{map-config.js,sprites.js,backdrop.js,effects.js}` and register the city in `worlds/manifest.js` (`name: '<CITY_NAME>'`, `country: '<COUNTRY>'`).
4. Meet the full Quality Benchmark (8–12 named districts tiling 100% of 1280×720, 10–15 bespoke hand-drawn hero landmarks, 15–25 crisp signs, 4+ cultural hubs, 45–75+ NPCs, 8–12 concurrent Zero-GC live animation systems).
5. Run at least 3 autonomous visual refinement rounds with `python tools/qa-city.py <city_slug>`:
   - Round 1: Inspect `full.png` for layout, depth bands, and landmark silhouettes; refine.
   - Round 2: Inspect all 4 zoomed quadrant crops (`quad_nw/ne/sw/se.png`) for Dead Zones, seams, stray props, and color harmony; refine.
   - Round 3: Inspect `motion_t0/t3/t6.png` and verify 0 errors on repeated multi-city switching; polish until all 6 Scorecard axes pass.
6. Generate official showcase media into `assets/<city_slug>/` via `python tools/capture-media.py <city_slug>` (PNG, 20s GIF, 25s 30fps MP4).
7. Add the city's overview GIF and 25s video link to `README.md` (overview visual only, no district close-up grids).
```
