# Pixel City — 16-Bit Interactive World Explorer

Zero-dependency Vanilla HTML5 Canvas 2D pixel-art city exploration platform with strict separation between the **city-agnostic engine** (`engine/`), **reusable 16-bit pixel generation kits** (`engine/kits/`), and **lazy-loaded city world packs** (`worlds/<city>/`).

Starting with **Seoul (Namsan Panorama)**, `Pixel City` is engineered to scale cleanly across major cities worldwide with O(1) initial script loading, Strict Zero-GC real-time rendering, and a standardized 3-Pass+ iterative city generation pipeline.

## Directory Structure

- `index.html` / `style.css` — Entry point & crisp 16-bit retro pixel UI (user-focused HUD + multi-city selector)
- `engine/` — Reusable, city-agnostic Pixel City engine:
  - `core.js` — `PixelCity` namespace, manifest registry, `MathUtils`, `ColorUtils` (`HUE_LUT_64`, `fillRectAlpha`), `PathUtils` (`compile`, `sample`), timeline-scheduled `SoundEngine`, `InputManager`
  - `draw-utils.js` — `DrawUtils` 16-bit pixel geometry, Bayer dithering, clipping & dashed path primitives
  - `composer.js` — `SceneComposer` (Layer × Multi-Pass pipeline) & `RegionMask` (spatial exclusion tags for water/roads/plazas/buildings)
  - `kits/` — City-agnostic 16-bit pixel generation kits:
    - `pixel-font.js` — `PixelFont` 5-row bitmap font renderer (`A-Z`, `0-9`, symbols, outline & alignment)
    - `sky-water-kit.js` — `SkyWaterKit` sky bands, celestial glow, stars, 4-lobe clouds, water ripples, scanline reflections & embankments
    - `terrain-kit.js` — `TerrainKit` mountains, granite cliffs, retaining walls, isometric/orthogonal/cobble plazas, parapet stairs, roads, railings, fortress walls & masked ground scatter
    - `arch-kit.js` — `ArchKit` distant skylines, 3/4 commercial buildings, residential houses, apartment blocks, 4-style bridges (`girder`, `truss`, `arch`, `suspension`), stalls, benches & streetlamps
    - `foliage-kit.js` — `FoliageKit` conifers, broadleaf variants (`green`/`olive`/`autumn`/`cherry`), pines, palms, roadside trees & `RegionMask`-aware Y-sorted forest clustering
  - `effects-kit.js` — `EffectsKit` Strict Zero-GC declarative live effects runner (traffic, compiled-path vehicles, crowd streams, watercraft, flicker lights, beacons, `HUE_LUT` media facades, fireworks, word fireworks, aircraft, drifting sprites & weather)
  - `world.js` — `CollisionSystem`, `Camera`, `DialogueSystem`, single packed `SpriteAtlas` (`baseSheet` + optional `extraSheet` + explicit `disposeWorld()`)
  - `entities.js` — `EntityFactory` (`perspective` depth scaling + pluggable NPC `registerTrait` system) & Zero-GC `EntityPool`
  - `renderer.js` — Singleton `MapBackdrop` & `Renderer` buffers, `Game` loop, isolated `?dev=1` inspection mode, and O(1) `PixelCity.loadWorld` / `switchWorld` lazy loader
- `worlds/`:
  - `manifest.js` — Lightweight city catalog metadata for O(1) on-demand script loading
  - `seoul/` — Pluggable Seoul / Namsan world pack (`map-config.js`, `sprites.js`, `backdrop.js`, `effects.js`)
- `docs/` — Agent guides (`docs/agent/`, including [city-generation-playbook.md](./docs/agent/city-generation-playbook.md)) and dated planning document sets (`docs/plan/`)

## Adding a New City (3-Pass+ Workflow)

1. Analyze your city reference image and follow the 7-Point extraction & 3-Pass+ (`Pass 1` Layout/Masks → `Pass 2` Structures/Foliage → `Pass 3` Micro-Details → `Pass 4` Living World) workflow in [city-generation-playbook.md](./docs/agent/city-generation-playbook.md) and [world-pack-guide.md](./docs/agent/world-pack-guide.md).
2. Create `worlds/<city_slug>/` (`map-config.js`, `sprites.js`, `backdrop.js`, `effects.js`) using `SceneComposer.defineBackdrop`, `RegionMask`, `engine/kits/*`, and declarative `cfg.effects`.
3. Register the city entry in `worlds/manifest.js` via `PixelCity.registerManifest(...)` — no `index.html` script edits required. The HUD city selector lists all cataloged cities and lazy-loads scripts on demand via `PixelCity.switchWorld('<city_slug>')`.
4. Visually inspect each pass during development using `?city=<city_slug>&dev=1&maxPass=1|2|3` and optional `&ref=<imageUrl>&refAlpha=0.35` (developer-only query mode; never exposed in the public HUD).
