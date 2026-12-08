# Coding Standards

## 1. Tech Stack & Runtime Environment

- **Runtime**: Zero-dependency Vanilla HTML5 Canvas 2D + ES6+ browser JavaScript
- **Module Pattern**: IIFE-based namespace registration (`(function (global) { 'use strict'; ... })(window);`)
- **Global Namespace**: Use only the single `window.PixelCity` global namespace.

---

## 2. Reusability & Deduplication Principles

1. **Maximize Reusability**: Design functions and modules in `engine/` and `engine/kits/` with pure parameters and neutral defaults so they never depend on a specific city or single scene.
2. **Eliminate Duplication**: Abstract any geometric calculation, color/theme logic, or pixel drawing pattern used in two or more places into `DrawUtils`, `ColorUtils`, `PathUtils`, or `engine/kits/*`.
3. **Single Responsibility**: Keep data definitions (`map-config.js`), static sprite caching (`sprites.js`), multi-pass static backdrops (`backdrop.js`), and real-time animations (`effects.js`) cleanly separated.

---

## 3. Strict Zero-GC & Runtime Memory Rules

The 60fps main loop (`Game.loop`, `EntityPool.updateAll`, `Renderer.render`, `EffectsKit.render*`, `world.renderBehindEntities` / `renderAboveEntities`) enforces **0 heap allocations per frame (Strict Zero-GC)**.

### 3.1 No Dynamic Color String Concatenation
- **Prohibited**: Dynamic string concatenation or `.toFixed()` calls inside render loops, such as `'rgba(255, 224, 143, ' + alpha.toFixed(2) + ')'` or `'hsla(' + hue + ', 82%, 72%, 0.42)'`.
- **Standard Patterns**:
  1. **Opacity Modulation**: Use fixed Hex colors with `ctx.globalAlpha`—always restoring `ctx.globalAlpha = 1` at block exit—or call `ColorUtils.fillRectAlpha(ctx, x, y, w, h, hex, alpha)`.
  2. **Hue Cycling (Rainbows / Media Facades)**: Use integer indexing (`lut[idx & 63]`) into `ColorUtils.HUE_LUT_64`, `ColorUtils.HUE_LUT_BRIGHT_64`, or a table prebuilt at initialization via `ColorUtils.buildHueLUT(steps, sat, light)`.

### 3.2 No Object, Array, or Closure Allocations Inside Render Loops
- **Prohibited**: Creating inline array literals (`[...]`), object literals (`{...}`), closures/arrow functions (`const draw = () => ...`), or `new Array` inside `render*` / `update*` functions.
- **Standard Patterns**:
  - **Hoist to module scope** all constant palettes, precomputed trig lookup tables (`Float32Array`), and helper functions.
  - Reuse scratch vectors (`MathUtils._vecA`, `_vecB`, `_vecC`, or module-scoped `_pt`).
  - Pre-compile polyline paths once at world boot via `PathUtils.compile(pts)` or `EffectsKit.prepare(cfg.effects)`, and invoke only `PathUtils.sample(compiled, t, outVec)` at runtime.
  - For sequential audio notes, use `SoundEngine.playToneAt(freq, dur, type, vol, delaySec)` timeline scheduling instead of `setTimeout` closures.

### 3.3 Offscreen Canvas Reuse & Explicit Disposal
- **Singleton Buffer Reuse**: Allocate `MapBackdrop.canvas` and `Renderer.bufferCanvas` once and reuse them, updating `width`/`height` only when resolution changes.
- **Reclaiming Memory on World Switch**: Immediately before switching worlds, `SpriteAtlas.disposeWorld()` sets `canvas.width = 0; canvas.height = 0;` on all world-specific offscreen canvases (`SpriteAtlas.props`, `SpriteAtlas.worldSprites`, `SpriteAtlas.extraSheet`) to release browser raster memory promptly.
- **Preserve Pixel Crispness**: Maintain `imageSmoothingEnabled = false` on all canvas contexts and use integer coordinates (`Math.round()` / `Math.floor()`). Never use `createLinearGradient` or `shadowBlur`.

---

## 4. Naming & Comment Conventions

- **Namespace / Files**: Project name `Pixel City`, global object `PixelCity`, per-city directories (`worlds/<city_slug>/`, `assets/<city_slug>/`, `docs/<city_slug>/`) in lowercase English city slugs (`seoul`, `napoli`, `tokyo`, `paris`).
- **Comments**: Avoid narrating obvious code; add concise comments only where intent matters (coordinate systems, layer ordering, invariants/constraints).
- **User-Facing Messages**: Maintain user-facing guides, explanations, and error descriptions clearly in Korean (while keeping in-game English retro UI labels consistent with the brand tone).
