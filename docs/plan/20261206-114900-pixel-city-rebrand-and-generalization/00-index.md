# Pixel City Rebranding & Multi-City Generalization Plan (Index)

- **Date**: 2026-12-06
- **Objective**: Analyze and plan the transition from the single-city (`Seoul` / `Namsan`) `Pixel RPG` demo to the **`Pixel City`** platform capable of scaling to pixelated versions of major cities around the world.

---

## Document Structure

| No. | Document | Description |
| --- | --- | --- |
| 00 | [00-index.md](./00-index.md) | Overall overview, document index, objectives, and executive summary |
| 01 | [01-rebrand-pixel-rpg-to-pixel-city.md](./01-rebrand-pixel-rpg-to-pixel-city.md) | Exhaustive audit of `Pixel RPG` / `Namsan` remnants and `Pixel City` renaming plan |
| 02 | [02-multi-city-generalization-audit.md](./02-multi-city-generalization-audit.md) | Multi-city generalization maturity assessment and architectural improvement proposals |
| 03 | [03-hud-toolbar-redesign.md](./03-hud-toolbar-redesign.md) | Main frame top HUD toolbar redesign and user-centric UI cleanup |
| 04 | [04-implementation-roadmap.md](./04-implementation-roadmap.md) | Phased execution roadmap, checkpoints, and criteria for adding new cities |

---

## Executive Summary

1. **Brand & Naming Unification (`Pixel RPG` → `Pixel City`)**
   - Migrate the global namespace `window.PixelRPG` to `window.PixelCity` across the codebase.
   - Clean up hardcoded `PixelRPG`, `Pixel RPG`, and `Namsan` strings and error messages remaining in `index.html`, `style.css`, `README.md`, `engine/*.js`, and `worlds/seoul/*.js`.
2. **Multi-City Generalization Audit**
   - The separation between `engine/` and `worlds/<city>/` and the `registerWorld` / `boot` plugin pattern already provide a solid foundation.
   - However, five core issues must be resolved: **Seoul-specific remnants inside the engine** (default zone name `'Namsan Mountain'`, `SpriteAtlas.cableCar`/`seoulDal`, and `EntityPool` assuming mandatory `cableCars`/`ferries`), **lack of runtime city switching**, **hardcoded global CSS theme**, and **common pixel drawing utilities isolated inside `worlds/seoul/backdrop.js`**.
3. **User-Centric Top HUD Redesign**
   - Remove developer/debugging buttons and badges (`MAP IMG`, `RESET`, `Z:1x`, `DBG`, `ZOOM 1x`, `DEBUG ON`, `X:0000 Y:000`) from the top of the main frame.
   - Retain only clean, user-facing controls: **city selector/display (multi-city ready) + current zone name** on the left, and **controls guide (`GUIDE`) / audio (`SFX`) / UI toggle (`HIDE`)** on the right, with refined visual alignment.

---

## Task Status

- [x] Full codebase audit and generalization maturity assessment
- [x] Plan document set and `docs/agent/` guide documentation
- [x] Main frame top HUD button redesign and visual cleanup (completed upfront)
- [x] Global `PixelRPG` → `PixelCity` renaming
- [x] Removal of Seoul dependencies from the engine and implementation of runtime city switching (`switchWorld`)
- [x] Extraction of shared drawing utilities (`engine/draw-utils.js`) and integration with the Seoul world pack
- [ ] Pilot validation with a second city (to be performed when adding the next city)
