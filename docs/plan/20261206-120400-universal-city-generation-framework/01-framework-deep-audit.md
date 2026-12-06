# 01. Deep Audit of the Current Framework (Memory, Modularity, Reusability)

This document analyzes the entire codebase across `engine/` (5 modules) and `worlds/seoul/` (4 modules, ~4,600 lines) to identify structural limitations from the perspectives of multi-city scalability and reference-based automated city generation.

---

## 1. Memory Efficiency & Runtime Performance (Zero-GC) Audit

### 1.1 Excessive Offscreen Canvas Allocation & Leak Risk on World Switch
1. **Repeated Frame Buffer Allocation**:
   - `MapBackdrop.init()` and `Renderer.init()` in [renderer.js](../../../engine/renderer.js) create brand-new `1280×720` `<canvas>` instances every time `PixelCity.switchWorld()` is called (~3.68 MB RGBA backing memory each, ~7.4 MB combined).
   - Because existing canvases are overwritten rather than reused, repeated city switches trigger unnecessary GPU/raster backing-store reallocations.
2. **Fragmentation of Small Individual Canvases (147+ DOM Canvas Instances)**:
   - `SpriteAtlas._buildCharacters()` in [world.js](../../../engine/world.js) allocates 9 base skins × 4 directions × 4 frames = **144 separate 16×24 `<canvas>` elements** on every boot (totaling **~165+ canvas objects** when including 1 shadow, 2 speech bubbles, and ~20 world props).
   - Even though base character skins are identical across cities, all 144 canvases are redrawn on every world switch. Moreover, previous world `props` and `worldSprites` canvases are dereferenced without shrinking dimensions to `0×0`, allowing backing stores to linger until browser GC collects them.
3. **Eager Loading of All City Scripts at Startup**:
   - Currently, [index.html](../../../index.html) statically loads all world pack `<script>` tags upfront. Seoul alone occupies ~197 KB of code and hundreds of coordinate arrays; scaling to 10–20 cities would force unused city code and config objects into initial memory.

### 1.2 Hidden GC Hotspots in the 60fps Render Loop (Per-Frame Allocations)
While `engine/core.js` aims for Zero-GC using scratch vectors (`_vecA`, `_vecB`), [effects.js](../../../worlds/seoul/effects.js)—where live city animation happens—performs **numerous heap allocations every frame**.

| Location (`worlds/seoul/effects.js`) | Per-Frame Allocations | Impact |
| --- | --- | --- |
| `_renderStreetlights` (lines 725–729), `_renderSpringAndCats` (line 411), `_renderBeaconFireAndSmoke` (line 592) | ~25+ calls to `flicker.toFixed(2)` and `'rgba(255, 224, 143, ' + ... + ')'` string concatenations per frame | Over 1,500 temporary strings/sec and repeated browser CSS color parser invocations |
| `_renderTowerBeacon` (lines 703–716) | 4 `'hsla(' + Math.round(hue) + ...)'` strings created per frame | Per-frame HSLA string parsing overhead |
| `_renderBanpoFountain` (lines 70–75, 134–144) | Per-frame `cols` array literal and **`bursts` array of 9 objects** | Over 600 short-lived objects/sec → triggers Minor GC pauses |
| `_renderTraffic` (lines 449–458, 485–497) | Per-frame 2D path arrays (`path`, `busLoop`) with 14 coordinate pairs + 2 closure functions (`samplePath`, `sampleLoop`) recreated each frame | Repeated heap allocation for completely static path data |
| `_renderMyeongdongCrowd` / `_renderHaebangchonAlleyCrowd` | Per-frame coat color arrays (`coatCols`, `coats`) and inner drawing closures (`drawCrowdBand`, `drawWalker`) | Closure context allocated on every crowd render call |

> **Key Takeaway**: If agents use the Seoul code as a reference when generating new cities, these allocation patterns will be replicated everywhere. The engine must therefore provide **pre-allocated, zero-allocation effect helpers (`EffectsKit`)** to eliminate them at the root.

---

## 2. Generalization & Modularity Audit

### 2.1 Monolithic Backdrop Renderer (`backdrop.js`, 2,307 lines)
- Inside a single object (`SeoulBackdropRenderer.renderProceduralMap()`), **sky, clouds, mountains, river, bridges, skyline, commercial districts, residential alleys, roads, plazas, landmarks, and foliage** are all bundled together.
- **Manual Terrain-Bleeding Guards**:
  - For example, line 2152 of [backdrop.js](../../../worlds/seoul/backdrop.js) uses a hardcoded inequality (`if (cx < 760 && cy < 358 && (cy < 442 - ...))`) to prevent trees from being drawn on top of the Han River.
  - Because every city has different river, sea, canal, road, and plaza geometries, lacking a shared **Region Mask (`RegionMask`)** system causes recurring bugs where trees, crowds, or props bleed onto water or roadways whenever a new city is authored.

### 2.2 Generic Modules Duplicated or Trapped Inside World Packs
1. **Duplicated Pixel Font Glyphs**:
   - Separate 5×5 bitmap glyph renderers are implemented in [sprites.js](../../../worlds/seoul/sprites.js) lines 84–101 (`SEOUL MY SOUL` balloon text) and [effects.js](../../../worlds/seoul/effects.js) lines 265–282 (`_WORD_GLYPHS` firework text).
2. **Duplicated Polyline Path Samplers**:
   - `samplePath` (line 450) and `sampleLoop` (line 489) in [effects.js](../../../worlds/seoul/effects.js) duplicate the same linear interpolation logic.
3. **Triple-Duplicated Pedestrian Crowd Renderers**:
   - Han River promenade crowds (lines 44–56), Myeongdong crowds (lines 598–640), and Itaewon/Haebangchon alley crowds (lines 643–683) each hardcode the same hash-based back-and-forth pedestrian pixel loop.
4. **Trapped Generic Shape & Architecture Helpers**:
   - `_fillPixelEllipse` (scanline ellipse fill), `_drawOrganicClouds`, `_drawDetailedBridge`, `_drawParapetStairs`, `_drawRailing`, `_drawBench`, `drawMdBuilding` (3/4 commercial building), `drawSmallVilla` (low-rise housing), `_drawKoreanApartment` (mid/high-rise blocks), `makeMiniStore`, `makeUmbrella`, and 3 tree renderers are locked inside `seoul/`, preventing reuse by other cities.

---

## 3. Universality & Multi-Stage Generation Readiness Audit

### 3.1 Constraints in Spatial Composition & Entity Representation
1. **No Perspective Scaling (`depthScale`)**:
   - Players and NPCs are currently always rendered at a fixed `16×24` size regardless of `y` coordinate.
   - When a reference image features a plaza or street view with deep perspective (e.g., Trocadero in Paris, Piazza San Marco in Venice), character scaling between distant and foreground walkable zones is needed for convincing spatial depth.
2. **Limited NPC Trait Extensibility**:
   - Only `ent.flashTimer` (photographer flash) and `ent.isBusker` (acoustic guitar + music notes) are hardcoded inside `renderCharacter` in [entities.js](../../../engine/entities.js). A pluggable accessory/behavior system is needed to depict city-specific daily life such as umbrellas, seated cafe patrons, shopping bags, lanterns, or bicycles.
3. **Insufficient Generalization of Weather, Time-of-Day, and Lighting Models**:
   - Sky palette generators, window lit-ratio parameters, atmospheric particles (rain/snow/petals/mist), and water/pavement reflection layers are not yet standardized for rapid composition across **neon nights (Tokyo/Hong Kong)**, **midday Mediterranean sun (Santorini/Lisbon)**, **rainy streets (London)**, or **snowy winters (Sapporo/Prague)**.

### 3.2 Limitations of Single-Pass Authoring
- The current architecture provides no mechanism to register **Pass 1 (Composition/Silhouette) → Pass 2 (Structure/Architecture) → Pass 3 (Micro-Details) → Pass 4 (Live Effects)** separately or render up to a specific pass for inspection.
- Consequently, when an agent attempts to write thousands of lines in one shot for a new city, framing errors or missing details occur, and editing them risks breaking adjacent layers.
