# 02. Memory Efficiency & Zero-GC Runtime Optimization Design

This design ensures consistent initial load speed, bounded runtime memory, and rock-solid 60fps frame stability even as numerous high-density city world packs are added.

---

## 1. Offscreen Canvas Consolidation & Lifecycle Management

### 1.1 Single Packed Atlas (`PackedSpriteSheet`)
- **Current Issue**: 9 character skins × 4 directions × 4 frames = 144 individual `<canvas>` instances created.
- **Improved Design**:
  - Pack shared characters, shadows, and speech bubbles into **a single shared atlas canvas** (e.g., `256×240`, ~245 KB) once on engine boot and reuse it permanently.
  - Only when a city defines `extraSkins`, pack those additional skins into one auxiliary sheet and dispose only that auxiliary sheet on world switch.
  - Render via `ctx.drawImage(sheet, frame.sx, frame.sy, 16, 24, rx - 8, ry - 22, drawW, drawH)`, cutting DOM canvas nodes by 95%+ while simultaneously enabling perspective scaling (`drawW`, `drawH`).

### 1.2 Frame Buffer Singleton Reuse & Explicit Disposal (`CanvasLifecycle`)
- Create `MapBackdrop.canvas` and `Renderer.bufferCanvas` only once; on world switches with matching dimensions, call only `clearRect`, updating `width`/`height` strictly when resolution changes.
- For world-owned offscreen canvases (`SpriteAtlas.props`, `SpriteAtlas.worldSprites`), `SpriteAtlas.disposeWorld()` must explicitly set `canvas.width = 0; canvas.height = 0;` right before switching so browser raster backing memory is reclaimed immediately.

---

## 2. Strict Zero-GC Real-Time Effect Conventions

### 2.1 Allocation-Free Alpha & Color Handling (`ColorUtils`)
- **Forbidden Pattern**: Dynamically concatenating `'rgba(...,' + alpha.toFixed(2) + ')'` or `'hsla(' + hue + ...)'` inside any `render*` loop.
- **Standard Pattern**:
  1. **Alpha modulation**: Use a fixed Hex color (`ctx.fillStyle = '#ffe08f'`) combined with `ctx.globalAlpha = flicker`, restoring `ctx.globalAlpha = 1` when done.
  2. **Color cycling (rainbows / media facades)**: Pre-generate a 32-to-64-step Hex color array (`HUE_LUT`) once at initialization and index it with integer math at runtime: `HUE_LUT[(Math.floor(elapsed * speed) + i) & 63]`.

### 2.2 Static Data Separation & Pre-Compiled Paths (`CompiledPath`)
- Compile polyline paths (`[[x0,y0], [x1,y1], ...]`) once at world load via `PathUtils.compile(points)` to precompute cumulative segment distances and total length.
- During runtime (`update` / `render`), write constant-speed interpolated coordinates into a scratch vector via `PathUtils.sample(compiledPath, t, outVec)` with zero closures or array allocations.
- Keep all constant tables—firework `bursts`, `crowdBands`, coat color palettes—outside functions or in static `MAP_CONFIG` initialization data.

### 2.3 Allocation-Free Audio Scheduling
- Remove the `setTimeout(() => ...)` closure in `SoundEngine.interact()` and replace it with Web Audio API timeline scheduling (`osc.start(now + 0.055)`).

---

## 3. Manifest-Based Lazy Loading (`Lazy World Loader`)

Ensure initial page load cost remains **O(1)** (equivalent to 1 active city) even when 10+ cities exist.

### 3.1 Lightweight `worlds/manifest.js` Catalog
- On initial load, fetch only the few-kilobyte `worlds/manifest.js` containing metadata per city (`id`, `name`, `country`, `title`, `scripts` path list, `theme`).
- The top HUD city selector (`#hud-city-select`) immediately displays the full registered catalog.

### 3.2 On-Demand Loading & Selective Retention Policy
- When a user selects a new city (`PixelCity.switchWorld('paris')`), dynamically inject `<script>` tags sequentially via Promises only for world pack scripts not yet loaded, then boot the world.
- Upon switching, immediately dispose the previous city's offscreen canvases and clear `EntityPool` arrays so runtime heap footprint stays at single-city scale.

---

## 4. Memory & Performance Target Metrics

| Metric | Before | Target After Optimization |
| --- | --- | --- |
| Resident `<canvas>` instances | ~165 (accumulates / delayed GC on switch) | 3 shared canvases + active city prop sheet/canvases only (inactive cities immediately zeroed to `0×0`) |
| Per-frame string/array/closure allocations in 60fps loop | 35–50 per frame | **0 (Strict Zero-GC)** |
| Initial script load scope (with N cities) | All N cities loaded — `O(N)` | Engine + manifest + 1 initial city only — `O(1)` |
