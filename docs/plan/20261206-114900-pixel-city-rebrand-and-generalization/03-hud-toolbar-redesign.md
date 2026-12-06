# 03. Main Frame Top HUD Toolbar Redesign Plan

## 1. Background & Problems

The main frame top bar (`#top-hud-bar`) currently exposes UI elements built for development, debugging, and calibration directly to end users.

- **Items to Remove (Developer / Engineering Controls)**:
  - `MAP IMG` (`#btn-upload-map`): Developer tool for swapping local reference images
  - `RESET` (`#btn-reset-map`): Reset button for `MAP IMG`
  - `Z:1x` (`#btn-zoom`) and `ZOOM 1x` (`#hud-zoom-badge`): Developer-style abbreviated label and redundant status badge
  - `DBG` (`#btn-debug`), `DEBUG ON` (`#hud-debug-badge`), `X:0000 Y:000` (`#hud-coords-badge`): Collision zone and coordinate debugging UI
  - Canvas drag-and-drop map replacement overlay (`#drop-overlay`) exposed to normal users

---

## 2. Redesign Principles

1. **Pure User Perspective**: Expose only features that visitors and explorers actually use.
2. **Multi-City Readiness**: Place a dedicated **City Selector / Display** alongside the **Current Zone Name** on the left so adding future cities beyond Seoul works without altering HUD structure.
3. **Visual Polish**:
   - Preserve the 16-bit retro pixel aesthetic (sharp 0px corners, crisp 1–2px borders, warm palette), while removing badge clutter to cleanly align two groups: **Left (Location Context) / Right (User Actions)**.
   - Refine button spacing, uniform height (28px), active state contrast, and responsive mobile layout.

---

## 3. Before / After Comparison

| Area | Before | After |
| --- | --- | --- |
| Top Left | `[● NAMSAN PLAZA]` `[ZOOM 1x]` `[DEBUG ON]` `[X:0000 Y:000]` | `[SEOUL]` (city badge/selector) + `[● NAMSAN PLAZA]` (current zone) |
| Top Right | `[MAP IMG]` `[RESET]` `[Z:1x]` `[DBG]` `[SFX]` `[HIDE]` | `[GUIDE]` (controls guide toggle) `[SOUND]` (audio toggle) `[HIDE]` (hide UI) |
| Bottom Key Hints | Permanently hidden + includes `Z Zoom`, `D Debug` | Toggleable via `GUIDE` button + shows only player controls (`WASD/ARROWS`, `SHIFT`, `SPACE/E`, `M`, `H`) |

---

## 4. Implementation Details

### 4.1 `index.html`
- Remove `#hud-zoom-badge`, `#hud-debug-badge`, `#hud-coords-badge`.
- Remove `#btn-upload-map`, `#btn-reset-map`, `#btn-zoom`, `#btn-debug`, `#map-file-input`, `#drop-overlay`.
- Place `#hud-city-select` (or a clean selector/badge for single-city mode) + `#hud-zone-name` on the left.
- Place only three buttons on the right: `#btn-guide`, `#btn-mute`, `#btn-hide-ui`.

### 4.2 `style.css`
- Standardize `.top-hud-bar` height and padding, and unify visual hierarchy and hover/active feedback for `.hud-city-badge` / `.hud-city-select`, `.zone-panel`, and `.pixel-btn`.
- Remove unused developer UI styles such as `.hud-tag-debug`, `.hud-tag-coords`, `.drop-overlay`, and `.drop-box`.

### 4.3 `engine/renderer.js`
- Cleanly remove references to deleted DOM elements to prevent null-reference errors.
- Read the registered world pack list (`Worlds`) to populate `#hud-city-select` automatically and wire it to the multi-city switch hook.
- Bind `#btn-guide` click events to toggle the `.hud-bottom-left` controls guide panel.
- Decouple developer debug overlays and coordinate displays from the standard user HUD (leaving room to enable them strictly via a `?dev=1` query parameter when needed).
