# 04. Phased Implementation Roadmap & Checkpoints

## 1. Execution Phases (Task Plan)

### Phase 1. Documentation & User-Centric HUD Cleanup (Priority: High — Completed Upfront)
- Author the plan document set under `docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/`
- Author shared coding guides and conventions under `docs/agent/` and link them from `AGENTS.md`
- Remove developer buttons (`MAP IMG`, `RESET`, `Z:1x`, `DBG`) and debug badges from the main frame top HUD; reorganize around city display + zone name + `GUIDE` / `SOUND` / `HIDE`
- **Completion criteria**: All documentation links valid; browser loads with zero console errors, displaying the cleaned-up top HUD with all buttons functional

### Phase 2. Global `Pixel RPG` → `Pixel City` Renaming (Priority: High)
- Migrate `window.PixelRPG` → `window.PixelCity` across `engine/*.js` and `worlds/seoul/*.js`
- Clean up `Pixel RPG`, outdated resolution labels, and hardcoded Namsan copy in `index.html`, `style.css`, and `README.md`
- **Completion criteria**: Zero remaining `PixelRPG` / `Pixel RPG` references in the codebase; existing Seoul world behaves 100% identically

### Phase 3. Multi-City Engine Generalization & Runtime Switching (Priority: High)
- `engine/world.js`: Generalize `getZoneName` fallback and introduce `SpriteAtlas.worldSprites`
- `engine/entities.js`: Treat `cableCars`/`ferries`/`birds` as optional arrays and introduce the `worldPack.createEntities` hook
- `engine/renderer.js`: Split `Game.init()` into one-time event binding and `loadWorld(worldId)`; implement `PixelCity.switchWorld(worldId)`
- `worlds/seoul/effects.js`: Remove per-world `window.addEventListener('load', ...)` boot code and migrate to centralized bootstrapping
- Add per-city `theme` CSS variable application logic
- **Completion criteria**: Registering a minimal empty world pack (no cable cars or ferries) boots without errors, and runtime switching between Seoul and the new city succeeds

### Phase 4. Shared Drawing Utilities Extraction & Second City Expansion (Priority: Medium)
- Extract generic pixel geometry helpers from `worlds/seoul/backdrop.js` into `engine/draw-utils.js`
- Add a second city prototype (e.g., `worlds/tokyo/`) to validate the multi-city architecture in practice
- **Completion criteria**: Instant switching between two cities from the `index.html` top city selector with zero duplicated drawing utilities

---

## 2. Verification Checkpoints

| Checkpoint | Verification Method |
| --- | --- |
| CP1. HUD Cleanup Verification | Confirm in the browser that no developer buttons/badges remain in the top bar and that `GUIDE`/`SOUND`/`HIDE` plus city and zone displays function properly |
| CP2. Renaming Verification | Run `Select-String` for `PixelRPG` and `Pixel RPG` to verify 0 matches, and confirm zero console errors at runtime |
| CP3. Engine Independence Verification | Search `engine/` for `seoul`, `namsan`, and `seoulDal` to verify 0 matches |
| CP4. Multi-City Switching Verification | Register 2+ world packs and verify runtime switching cleanly swaps backdrop, entities, zone name, and theme without memory leaks or duplicate event bindings |
