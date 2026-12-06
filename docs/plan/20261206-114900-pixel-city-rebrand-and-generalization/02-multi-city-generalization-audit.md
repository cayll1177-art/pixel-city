# 02. Multi-City Generalization Analysis

## 1. Assessment Summary

From the standpoint of expanding beyond Seoul to major cities worldwide such as Tokyo, Paris, and New York, the current architecture's generalization maturity is **upper-intermediate (~65/100)**.

- **Strengths**: Physical separation of `engine/` and `worlds/<city>/`, `registerWorld`-based plugin hooks, and a data-driven `MAP_CONFIG` schema.
- **Areas Needing Improvement**: Seoul-specific entity/sprite assumptions remaining in the engine, lack of runtime city switching (`switchWorld`), unseparated per-city UI theme/metadata, and generic pixel drawing helpers trapped inside `worlds/seoul/backdrop.js`.

---

## 2. Detailed Area-by-Area Diagnosis

### 2.1 Well-Generalized Areas (Retain & Strengthen)

| Area | Current Implementation | Assessment |
| --- | --- | --- |
| Directory Separation | `engine/` (4 files) vs `worlds/seoul/` (4 files) | Strong — adding a city only requires creating a new `worlds/<city>/` folder |
| World Registration Hooks | `registerWorld(id, { config, buildSprites, renderBackdrop, renderBehindEntities, renderAboveEntities })` | Strong — exposes 3-stage rendering pipeline extension points |
| Dynamic Config Resolution | `const getConfig = () => activeWorld.config;` | Strong — engine modules do not statically cache world configs |
| Collision / Camera / Dialogue | Polygon `walkableZones`, AABB `colliders`, radius-based `landmarks` | Strong — operates agnostically of city terrain |

### 2.2 Under-Generalized Areas (Improvement Tasks)

#### Task A. Seoul-Specific Entity & Sprite Coupling Inside the Engine (Priority: High)
- **Current State**:
  - `engine/world.js`: `SpriteAtlas` directly declares `cableCar` and `seoulDal` properties, and `CollisionSystem.getZoneName()` falls back to hardcoded `'Namsan Mountain'`.
  - `engine/entities.js`: `EntityPool.init()` unconditionally invokes `getConfig().cableCars.map(...)`, `getConfig().ferries.map(...)`, and `getConfig().birds.map(...)`. Adding a city without cable cars or ferries (e.g., Paris, Kyoto) immediately throws a `TypeError`.
  - `EntityFactory.createFerry` hardcodes Han River ferry colors and dimensions, while `createCableCar` directly references `SpriteAtlas.cableCar`.
- **Proposed Solution**:
  - Safely guard all optional arrays with fallbacks (`(cfg.birds || []).map(...)`).
  - Isolate city-unique sprites inside a `SpriteAtlas.worldSprites` map.
  - Delegate city-specific moving elements like cable cars and ferries to `worldPack.createEntities(factory, config)` or `renderBehindEntities` / `ySortList` injection hooks.

#### Task B. Lack of Runtime Multi-City Switching (Hot-Swap) (Priority: High)
- **Current State**:
  - The end of `worlds/seoul/effects.js` hardcodes `window.addEventListener('load', () => PixelRPG.boot('seoul'))`, causing boot collisions whenever two or more city scripts are loaded.
  - `Game.init()` assumes single-execution initialization; calling it again duplicates event listeners across `InputManager`, `Renderer`, `DialogueSystem`, and HUD buttons.
  - There is no teardown lifecycle when switching cities (e.g., resetting `SpriteAtlas.props`, calling `DialogueSystem.close()`, or `Camera.snapTo(newSpawn)`).
- **Proposed Solution**:
  - Remove boot responsibility from individual world packs and centralize it in `worlds/registry.js` + `PixelCity.init()` / `PixelCity.switchWorld(worldId)`.
  - Split `Game.init()` into **one-time initialization (`bindEvents`)** and **world loading (`loadWorld(worldId)`)**.
  - Standardize city metadata (`id`, `name`, `country`, `subtitle`, `defaultZoneName`, `theme`) so it binds automatically to the top city selector UI.

#### Task C. Duplication Risk for Shared Pixel Drawing Utilities (Priority: Medium)
- **Current State**:
  - Generic 2D pixel geometry helpers (`_fillPoly`, `_drawStrokePath`, `_drawLineThick`, `_fillPixelDisc`, `_drawMountainRidge`) at the bottom of `worlds/seoul/backdrop.js` (lines 2037–2329) are locked as private methods on `SeoulBackdropRenderer`.
  - Adding new cities such as Tokyo or Paris risks copy-pasting these identical helpers across every pack.
- **Proposed Solution**:
  - Promote generic geometry and pixel helpers to `engine/draw-utils.js` (or `PixelCity.DrawUtils`) so all world packs can share them.

#### Task D. Unseparated Per-City UI Theme Tokens (Priority: Medium)
- **Current State**:
  - `:root` variables in `style.css` are fixed to Namsan sunset tones (`#14100d`, `#df9a57`, etc.).
  - Adding nighttime cities (Tokyo Shinjuku), snowy cities (Sapporo/Reykjavik), or crisp daytime cities (Santorini) can clash visually with the canvas palette.
- **Proposed Solution**:
  - Allow an optional CSS variable override map in `worldPack.theme` and apply it via `document.documentElement.style.setProperty(...)` during `switchWorld()`.

#### Task E. Extensibility of Character Skins and NPC Traits (Priority: Low)
- **Current State**:
  - `SpriteAtlas.SKINS` (9 presets) is fixed in `engine/world.js`, and `isBusker` guitar rendering is hardcoded inside `EntityFactory.renderCharacter`.
- **Proposed Solution**:
  - Keep the core shared skin set in the engine while allowing world packs to register city-specific attire (e.g., kimono, trench coat, hanbok) via `config.extraSkins`.

---

## 3. Target Architecture (Target WorldPack Contract)

```js
PixelCity.registerWorld('tokyo', {
  id: 'tokyo',
  name: 'Tokyo',
  country: 'Japan',
  title: 'Shibuya & Tokyo Tower',
  defaultZoneName: 'Shibuya Crossing',
  theme: {
    '--ui-accent': '#ff6b9d',
    '--ui-bg': '#151421'
  },
  config: MAP_CONFIG,
  buildSprites(atlas, config) {},
  renderBackdrop(ctx, config, utils) {},
  createEntities(factory, config) { return []; }, // Optional Y-sorted entities
  renderBehindEntities(ctx, elapsed, config, utils, atlas) {},
  renderAboveEntities(ctx, elapsed, config, utils) {}
});
```
