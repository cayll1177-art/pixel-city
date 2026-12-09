# World Pack Authoring Guide

This guide defines the standard directory layout, `WorldPack` contract, manifest registration, 3-Pass composition pattern, and verification checklist for adding a new city (e.g., `london`, `paris`, `tokyo`, `venice`, `newyork`).

Always pair this technical reference with the **Seoul Quantitative Density Benchmark, 2D District Grid Planning, and Multi-Round Zoomed QA workflow** in [city-generation-playbook.md](./city-generation-playbook.md). When recreating a city from a visual reference image, also follow [reference-image-pipeline.md](./reference-image-pipeline.md).

---

## 1. Directory & File Structure

Create a `worlds/<city_slug>/` directory containing the 4 modular files below (for large cities, `backdrop.js` may optionally be split into `backdrop-pass1.js`, `backdrop-pass2.js`, and `backdrop-pass3.js` registered in order inside `worlds/manifest.js`):

| File | Responsibility |
| :--- | :--- |
| `map-config.js` | Defines canvas resolution (`1280×720`), `defaultZoneName`, mood-harmonized `palette`, `regions` (spatial exclusion masks), `perspective` (optional), `extraSkins` (optional), `spawn`, `walkableZones`, `colliders`, `foregroundProps`, `landmarks` (10–16), `npcSpawns` (45–75+), and declarative `effects` (`EffectsKit`), then calls `PixelCity.registerWorld` |
| `sprites.js` | Builds cached offscreen sprites for Y-sorted foreground landmarks, shelters, kiosks, booths, and vehicles (`world.buildSprites(atlas, cfg)`) |
| `backdrop.js` | Renders the cached `1280×720` city panorama across Pass 1 → Pass 2 → Pass 3(+) using `SceneComposer.defineBackdrop` with bespoke hand-crafted routines for all 10–15 hero landmarks |
| `effects.js` | Implements city-specific kinetic landmark animations not covered by declarative `cfg.effects` (e.g., Ferris wheel rotation, sparkling tower lights, airport takeoffs, amusement rides, bridge lifts, festival spotlights — **Strict Zero-GC required**) |

### 1.1 Per-City Media & Documentation Folders

Every city-specific asset or document MUST be isolated inside a folder named after its lowercase `<city_slug>` (never placed directly in `assets/` or `docs/`):

- **Media (`assets/<city_slug>/`)**: Store full-panorama showcase media such as `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps animated overview), `pixel-city-<city_slug>.png`, and optional `.mp4` video. Keep `assets/` root strictly for shared project-wide assets (`favicon.svg`, `social-preview.png`). Do not create district close-up crop folders.
- **Documentation (`docs/<city_slug>/`)**: Whenever a city requires dedicated reference docs, lore notes, or design sheets, place them inside `docs/<city_slug>/`.

---

## 2. Required `WorldPack` Contract (`map-config.js`)

```js
PixelCity.registerWorld('<city_slug>', {
  id: '<city_slug>',
  name: '<City Display Name>',      // e.g., 'London'
  country: '<Country>',             // e.g., 'United Kingdom'
  title: '<City Panorama Title>',   // e.g., 'Thames & Westminster Twilight'
  defaultZoneName: '<Default Zone>',
  theme: null,                      // Optional CSS variable overrides (e.g., { '--ui-accent': '#e68c6e' })
  config: MAP_CONFIG,
  buildSprites: null,
  renderBackdrop: null,
  renderBehindEntities: null,
  renderAboveEntities: null,
  createEntities: null              // Optional custom Y-sorted entity factory hook
});
```

### 2.1 Extended `MAP_CONFIG` Field Reference

| Field | Format & Description |
| :--- | :--- |
| `regions` | Spatial exclusion regions auto-registered into `RegionMask`: `[{ tag: 'water'\|'road'\|'plaza'\|'building', polygon: [[x,y], ...] }]` or `{ tag, rect: [x, y, w, h] }`. Automatically respected by `FoliageKit.scatterCluster` and `TerrainKit.scatterGroundDetails`. |
| `effects` | Declarative Zero-GC effects config compiled once via `EffectsKit.prepare(cfg.effects)` (`trafficLanes`, `pathVehicles`, `crowdStreams`, `watercraft`, `flickerLights`, `beacons`, `mediaFacades`, `fireworks`, `wordFireworks`, `plane`, `driftingSprites`, `weather`). Avoid duplicating legacy top-level keys outside `effects`. |
| `perspective` | Optional vertical depth scaling: `{ minY: 320, maxY: 700, minScale: 0.78, maxScale: 1.08 }`. Defaults to `1.0` when omitted. |
| `extraSkins` | Array of city-specific NPC skin palettes extending the 9 shared skins (`0..8`). Packed into a single `SpriteAtlas.extraSheet` and referenced from index `9`. |
| `npcSpawns[].traits` | Built-in trait names (`'photographer'`, `'busker'`, `'umbrella'`) or custom traits registered via `EntityFactory.registerTrait(name, { init, update, render })`. |

### 2.2 Minimal `MAP_CONFIG` Schema Reference

Every `worlds/<city_slug>/map-config.js` follows this exact field structure (values shown are minimal structural examples):

```js
const MAP_CONFIG = {
  width: 1280,
  height: 720,
  zoomLevels: [1],
  defaultZoomIndex: 0,
  defaultZoneName: 'Central Plaza',
  palette: { outline: '#16110e', lampGlow: '#ffe08f', /* city mood tokens */ },
  spawn: { x: 640, y: 520, dir: 'down' },
  perspective: { minY: 340, maxY: 700, minScale: 0.80, maxScale: 1.06 },
  regions: [
    { tag: 'water', polygon: [[0, 220], [1280, 220], [1280, 310], [0, 310]] },
    { tag: 'plaza', rect: [420, 400, 440, 200] }
  ],
  walkableZones: [
    { id: 'main_plaza', name: 'Central Plaza', polygon: [[420, 400], [860, 400], [860, 600], [420, 600]] }
  ],
  colliders: [
    { id: 'fountain_col', label: 'Central Fountain', x: 610, y: 480, w: 60, h: 32 }
  ],
  foregroundProps: [
    { id: 'fountain_prop', type: 'fountain', x: 604, y: 452, yBase: 512 }
  ],
  landmarks: [
    {
      id: 'central_fountain',
      name: 'Central Fountain',
      x: 640, y: 526, radius: 44,
      pages: [
        'First lore page describing the landmark and its architectural history.',
        'Second lore page highlighting local street life and surroundings.'
      ]
    }
  ],
  npcSpawns: [
    {
      id: 'npc_stroller_1', skin: 2, x: 520, y: 510, dir: 'right', speed: 34, pauseTime: 2.0,
      traits: ['photographer'],
      waypoints: [{ x: 520, y: 510 }, { x: 740, y: 510 }, { x: 680, y: 560 }]
    }
  ],
  effects: {
    trafficLanes: [], pathVehicles: [], crowdStreams: [], watercraft: [],
    flickerLights: [], beacons: [], mediaFacades: [], fireworks: [], weather: { type: 'none' }
  }
};
```

### 2.3 Common Engine Lifecycle & World-Switch Contracts

Because all cities share a single browser page and `SpriteAtlas.disposeWorld()` reclaims offscreen memory on every city switch, every world pack MUST follow these two rules:

1. **Disposed-Canvas Re-Entry Safety (`sprites.js`)**: When switching away from a city, `SpriteAtlas.disposeWorld()` sets `canvas.width = 0; canvas.height = 0;` on every canvas stored in `atlas.props` and `atlas.worldSprites`. Therefore, inside `world.buildSprites(atlas, cfg)`, either **rebuild offscreen sprites fresh on every invocation** or explicitly validate `canvas.width > 0 && canvas.height > 0` before reusing any module-scoped cache—and guard `ctx.drawImage(sprite, ...)` against `0×0` canvases.
2. **Active-World Event Listener Guard (`effects.js`)**: Never register standalone `window.addEventListener('load', ...)` boot handlers. If a world pack attaches any global `window` or `document` event listener (e.g., optional keyboard shortcuts), guard the top of the handler with `if (PixelCity.activeWorld !== world) return;` so events never leak into other cities.

---

## 3. Manifest Registration (`worlds/manifest.js`) — O(1) Lazy Loading

Never add city `<script>` tags to `index.html`. Register metadata and versioned script URLs (for static-host cache busting) exclusively in `worlds/manifest.js`:

```js
PixelCity.registerManifest([
  // Existing cities...
  {
    id: '<city_slug>',
    name: '<City Display Name>',
    country: '<Country>',
    title: '<City Panorama Title>',
    scripts: [
      'worlds/<city_slug>/map-config.js?v=1.0.0',
      'worlds/<city_slug>/sprites.js?v=1.0.0',
      'worlds/<city_slug>/backdrop.js?v=1.0.0',
      'worlds/<city_slug>/effects.js?v=1.0.0'
    ]
  }
]);
```

Once registered, the city automatically appears in `#hud-city-select` formatted as **`NAME, COUNTRY`** in uppercase (e.g., `SEOUL, KOREA`, `NAPOLI, ITALY`) and loads on demand when selected or opened via `?city=<city_slug>`. Keep `name` (concise city name) and `country` identical between `worlds/manifest.js` and `worlds/<city_slug>/map-config.js` so the selector label stays consistent before and after lazy loading.

---

## 4. `SceneComposer.defineBackdrop` 3-Pass Example (`backdrop.js`)

Using `SceneComposer.defineBackdrop` enables cumulative pass inspection via `?city=<id>&dev=1&maxPass=1|2|3` and keyboard keys `1`/`2`/`3`/`0`:

```js
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  PixelCity.SceneComposer.defineBackdrop('<city_slug>', function (composer, cfg, kits) {
    const p = cfg.palette;

    // Pass 1: Sky, horizon, waterways, terrain masses, roads/plazas, and RegionMask registration
    composer.pass(1, 'layout-and-masks', function (ctx, mask) {
      kits.SkyWaterKit.drawSkyBands(ctx, cfg.width, cfg.skyBands, cfg.skyDitherSeams);
      kits.SkyWaterKit.drawClouds(ctx, cfg.clouds, p);
      kits.TerrainKit.drawMountainLayers(ctx, cfg.mountainLayers);
      kits.SkyWaterKit.drawWaterBody(ctx, cfg.waterBands, cfg.waterRipples);
      kits.TerrainKit.drawRoadPath(ctx, cfg.mainRoad, { outline: p.outline, centerDashCol: '#e0c68b' });
    });

    // Pass 2: Multi-tone skylines, bespoke hero landmarks, districts, bridges & RegionMask-aware foliage
    composer.pass(2, 'structures-and-foliage', function (ctx, mask) {
      kits.ArchKit.drawDistantSkyline(ctx, {
        x0: 0, x1: 1280, baseY: 224,
        palettes: [
          { shade: '#7c8a96', lit: '#b5c2cc' },
          { shade: '#99827a', lit: '#d4bbb0' },
          { shade: '#7f9185', lit: '#b8ccb9' }
        ]
      });
      // Render bespoke hero landmark routines here (10-15 city-defining monuments & hubs)
      kits.ArchKit.drawBridge(ctx, { x1: 180, y1: 240, x2: 140, y2: 350, style: 'arch' });
      kits.FoliageKit.scatterCluster(ctx, 400, 320, 260, 120, 36, {
        speciesMix: ['conifer', 'cypress', 'maple', 'ginkgo', 'broadleaf', 'pine'],
        palette: p
      }, mask);
    });

    // Pass 3: Plaza paving, real-world micro-signage, street stalls, lamps, curbs & micro-details
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask) {
      kits.TerrainKit.drawPavedPlaza(ctx, cfg.plazaPoly, {
        baseCol: p.plazaTileA,
        tileB: p.plazaTileB,
        gridCol: p.plazaGrid,
        style: 'isometric'
      });
      kits.TerrainKit.scatterGroundDetails(ctx, { x: 200, y: 440, w: 480, h: 240 }, 100, {
        outline: p.outline
      }, mask);
      kits.PixelFont.drawText(ctx, 'MARKET', 640, 280, {
        scale: 2, color: '#ffe680', outlineColor: p.outline, align: 'center'
      });
    });
  });
})(window);
```

*(For finer Z-order control, individual layers from `L0_SKY` through `L7_MICRO_DETAIL` can be declared via `composer.layer('L0_SKY', 1, 'sky', fn)`.)*

---

## 5. Pre-Ship World Pack Verification Checklist

Every new city must pass all 7 verification gates before completion:

1. **Zero Engine Coupling**: Confirm `?city=<city_slug>` and runtime city switching work with **zero city-specific edits** in `engine/`.
2. **Seoul Density Benchmark Met**: Verify `8–12` distinct districts across `1280×720`, `10–15` bespoke hand-drawn hero landmarks, `15–25` crisp signs, `4+` everyday-life cultural hubs, `45–75+` NPCs, and `8–12` concurrent live animation layers (see [city-generation-playbook.md](./city-generation-playbook.md)).
3. **Automated QA & Multi-City Switch Regression (`tools/qa-city.py`)**: Run `python tools/qa-city.py <city_slug>` and verify exit code `0`:
   - `0` JS syntax errors across `manifest.js` and `worlds/<city_slug>/*.js`.
   - `spawn` inside `walkableZones` and outside all `colliders`; **0** unreachable `landmarks`; **0** plaza `npcSpawns` overlapping `colliders`.
   - `0` dynamic `rgba(...)`/`hsla(...)` allocations in `effects.js` and `0` console/page/HTTP errors across repeated & rapid multi-city switching (`disposeWorld()` re-entry check).
4. **Minimum 3-Round Zoomed Visual & Motion QA**: Visually inspect the artifacts emitted by `tools/qa-city.py <city_slug>` across at least 3 autonomous refinement rounds:
   - `full.png` (silhouette, depth bands, grid coverage)
   - `quad_nw.png`, `quad_ne.png`, `quad_sw.png`, `quad_se.png` (2× nearest-neighbor zoom: zero stray lamps, zero foliage encroachments, harmonious saturation, crisp district boundaries, zero Dead Zones)
   - `motion_t0.png`, `motion_t3.png`, `motion_t6.png` (live vehicles, watercraft, NPCs, and effects visibly moving smoothly with clean Y-sorting).
5. **Strict Zero-GC & Lifecycle Compliance**:
   - **0** dynamic `rgba(...)` / `hsla(...)` string concatenations and **0** per-frame array/object/closure allocations in `effects.js`.
   - No standalone `window.addEventListener('load', ...)` boot handlers; any global event listener guards `if (PixelCity.activeWorld !== world) return;`.
   - Confirm `buildSprites(atlas, cfg)` rebuilds cleanly after `SpriteAtlas.disposeWorld()` zeroes out `props`, `worldSprites`, and `extraSheet`.
6. **English Code & Documentation Consistency**: Write all comments, identifiers, signage defaults, lore pages, and documentation in clean English.
7. **Shared Kit Promotion**: Whenever a new pixel structure, tree species, vehicle, or effect is reusable across 2+ cities, promote it into `engine/kits/` or `engine/effects-kit.js` and document it in [city-generation-playbook.md](./city-generation-playbook.md).
8. **Per-City Media & README Registration**: Run `python tools/capture-media.py <city_slug>` to generate `pixel-city-<city_slug>.png`, `pixel-city-<city_slug>.gif` (`1280×720`, 12 fps, 20s), and `pixel-city-<city_slug>-25s.mp4` (`1280×720`, deterministic 30 fps, 25s) inside `assets/<city_slug>/`, and add the city as a still PNG card (linking to its GIF & 25s video) inside the 2-column Featured Cities gallery in `README.md` (only the single top hero banner uses an inline animated GIF).
