# 06. Phased Implementation Roadmap & Verification Checkpoints

A phased roadmap for safely migrating and extending the framework into the new universal architecture while preserving the existing Seoul (`seoul`) world pack's rich visual detail and behavior **without losing a single pixel of quality**.

---

## 1. Task Plan (Phased Execution Plan)

### Phase 1. Memory-Efficient Core & Manifest Lazy Loader (Priority: High)
- **Scope**:
  - `engine/core.js`: Add `ColorUtils` (precomputed palettes/HUE LUT and allocation-free alpha helpers), `PathUtils` (pre-compiled polyline sampler), and allocation-free `SoundEngine` scheduling
  - `engine/world.js`: Consolidate 144 individual character sprite canvases into a single `PackedSpriteSheet` and implement explicit disposal (`disposeWorld`) for world-owned canvases
  - `engine/renderer.js` & `worlds/manifest.js`: Reuse `MapBackdrop`/`Renderer` offscreen buffers and implement manifest-based dynamic script loading (`loadWorldPack`)
- **Completion criteria**: 0 cumulative `<canvas>` growth across repeated world switches, 0 console errors, and only the active city's scripts loaded into network/memory on initial boot

### Phase 2. `SceneComposer`, `RegionMask` & Multi-Pass Engine (Priority: High)
- **Scope**:
  - `engine/composer.js`: Implement standard depth layers (`L0`–`L7`) × passes (`Pass 1`–`Pass 3+`) pipeline and polygon/rectangle `RegionMask` (avoidance mask for water, roads, plazas, and buildings)
  - `engine/draw-utils.js`: Expand with `fillPixelEllipse`, Bayer-dithered bands, and polygon-clipped grid helpers
  - `engine/renderer.js`: Add `?dev=1`-only `maxPass`, configurable `ref` overlay opacity, and `RegionMask` debug visualization (kept completely hidden from standard user HUD)
- **Completion criteria**: Cumulative pass rendering responds accurately to `maxPass=1,2,3`, and scatter placement inside forbidden `RegionMask` zones is 100% blocked

### Phase 3. Universal Pixel Generation Kits (`engine/kits/*`) & Zero-GC `EffectsKit` (Priority: High)
- **Scope**:
  - Implement `pixel-font.js` (unified bitmap glyphs), `sky-water-kit.js`, `terrain-kit.js`, `arch-kit.js`, and `foliage-kit.js`
  - `engine/effects-kit.js`: Implement allocation-free runners for path traffic (`trafficRoutes`), pedestrian crowds (`crowdStreams`), watercraft (`watercraftRoutes`), lighting/facades (`lights`), and sky/weather (`skyShows`, `weather`)
  - `engine/entities.js`: Introduce `config.perspective`-driven depth scaling (`depthScale`) and pluggable `EntityFactory.registerTrait` architecture
- **Completion criteria**: Every kit can be invoked standalone purely via parameters with zero hardcoded city colors/coordinates, achieving 0 dynamic string/array/closure allocations inside `render*` loops

### Phase 4. Lossless Modularization & Zero-GC Conversion of Seoul World Pack (`worlds/seoul/`) (Priority: Medium)
- **Scope**:
  - Eliminate all per-frame string (`rgba`/`hsla`), array, and closure allocations in `worlds/seoul/effects.js`, replacing shared logic with `EffectsKit` and `PixelFont`
  - Delegate generic geometry, foliage, and building helpers in `worlds/seoul/backdrop.js` to engine kits and reorganize into `SceneComposer` Pass 1 / Pass 2 / Pass 3 stages so Seoul serves as the **canonical Reference Implementation** for future cities
- **Completion criteria**: Identical Seoul visual rendering and landmark/NPC/effect behavior before and after refactoring, with 0 per-frame GC allocations confirmed

### Phase 5. Agent Guide Integration (`docs/agent/`) & Framework Verification (Priority: Medium)
- **Scope**:
  - Publish `docs/agent/city-generation-playbook.md` (reference image anatomy → 3-Pass+ iterative drawing → visual QA SOP)
  - Update `docs/agent/architecture.md`, `docs/agent/world-pack-guide.md`, `docs/agent/coding-standards.md`, and `AGENTS.md` to align with the new kits, passes, and Zero-GC standards
- **Completion criteria**: Documentation alone is sufficient to generate a brand-new city world pack from any reference image following the 3-Pass+ workflow

---

## 2. Checkpoints (Core Milestone Verification Methods)

1. **CP1 — Memory & Zero-GC Verification**: Confirm 0 matches for dynamic `rgba(`/`hsla(` string concatenation or inline array/closure allocations inside render loops across `worlds/*/effects.js` and `engine/*.js`, and 0 additional `<canvas>` creations across 10 consecutive world switches.
2. **CP2 — Multi-Pass & Mask Verification**: Confirm `?city=seoul&dev=1&maxPass=1`, `maxPass=2`, and `maxPass=3` cumulatively render composition → structure → micro-details in order, and verify `RegionMask` prevents water/road intrusions.
3. **CP3 — Universal Kit Reusability Verification**: Confirm 0 city-specific proper nouns or fixed coordinate dependencies inside `engine/kits/*` and `engine/effects-kit.js`, and verify all files pass `node --check`.
4. **CP4 — Playbook Completeness Verification**: Verify 1:1 alignment across `AGENTS.md` → `docs/agent/city-generation-playbook.md` → `engine/kits/*` APIs so an agent given a reference image can execute the full 3-Pass+ creation loop without ambiguity.
