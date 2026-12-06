# 01. `Pixel RPG` → `Pixel City` Rebranding & Legacy Cleanup Plan

## 1. Objective

Unify the project identity from a single RPG demo (`Pixel RPG` / `Namsan Demo`) into **`Pixel City`**, a platform for exploring pixelated versions of major cities worldwide. Thoroughly remove all hardcoded `PixelRPG` and `Namsan` remnants across code, UI text, comments, error messages, and documentation.

---

## 2. Exhaustive Audit of Legacy Remnants

### 2.1 Global Namespace (`PixelRPG` → `PixelCity`)

| File | Current Usage | Target Replacement |
| --- | --- | --- |
| `engine/core.js` | `global.PixelRPG`, `PixelRPG.MathUtils`, etc. | `global.PixelCity`, `PixelCity.*` |
| `engine/world.js` | `const PixelRPG = global.PixelRPG;` | `const PixelCity = global.PixelCity;` |
| `engine/entities.js` | `const PixelRPG = global.PixelRPG;`, `PixelRPG.Game.elapsed` | `const PixelCity = global.PixelCity;`, `PixelCity.Game.elapsed` |
| `engine/renderer.js` | `PixelRPG.boot`, `PixelRPG.Worlds`, `Unknown PixelRPG world pack` | `PixelCity.boot`, `PixelCity.Worlds`, `Unknown PixelCity world pack` |
| `worlds/seoul/map-config.js` | `PixelRPG.registerWorld('seoul', ...)` | `PixelCity.registerWorld('seoul', ...)` |
| `worlds/seoul/sprites.js` | `PixelRPG.Worlds.seoul` | `PixelCity.Worlds.seoul` |
| `worlds/seoul/backdrop.js` | `PixelRPG.Worlds.seoul`, `PixelRPG.MathUtils` | `PixelCity.Worlds.seoul`, `PixelCity.MathUtils` |
| `worlds/seoul/effects.js` | `PixelRPG.MapBackdrop.isCustom`, `PixelRPG.boot('seoul')` | `PixelCity.MapBackdrop.isCustom`; move boot logic to `engine` or `registry` |

### 2.2 HTML / CSS / README Copy and Comments

| File | Location | Current Content | Target Direction |
| --- | --- | --- | --- |
| `index.html` | `<title>` | `Namsan 16-Bit Pixel RPG Demo (1280x720 Wide HD)` | `Pixel City` (dynamically updated on boot with active city name: `Pixel City — Seoul`) |
| `index.html` | `#game-canvas` `aria-label` | `Namsan 16-bit pixel RPG world` | `Pixel City interactive world` |
| `index.html` | `#hud-zone-name` initial value | `Namsan Plaza` | Neutral initial value (`Loading...` or empty, populated on boot) |
| `index.html` | `#dialogue-speaker` initial value | `Namsan Octagonal Pavilion` | Empty (populated dynamically when dialogue opens) |
| `index.html` | HTML comments | `Classic 16-Bit RPG Typewriter Dialogue Box`, `City-Agnostic PixelRPG Engine` | `Pixel City Dialogue Box`, `City-Agnostic PixelCity Engine` |
| `style.css` | File header comment | `Namsan 16-Bit Pixel RPG Demo (HD 960x540)` | `Pixel City — Retro 16-Bit Pixel UI` (also remove outdated `960x540` resolution note) |
| `style.css` | Dialogue box section comment | `Classic 16-Bit RPG Dialogue Box` | `Pixel City Dialogue Box` |
| `README.md` | Entire file | `PixelRPG 2D Engine`, `Pixel RPG engine`, `PixelRPG.boot` | Full revision introducing `Pixel City` and documenting the `PixelCity` API |
| `engine/*.js` | File header comments | `PixelRPG Engine — core.js` across 4 files | Standardize to `PixelCity Engine — core.js`, etc. |
| `engine/renderer.js` | Line 110 comment | `Blit cached 1280x720 HD Namsan panorama` | `Blit cached city backdrop` |

### 2.3 Hardcoded Seoul / Namsan Remnants in Runtime Code

| File | Location | Current Content | Target Direction |
| --- | --- | --- | --- |
| `engine/world.js` | `CollisionSystem.getZoneName` (line 69) | `return 'Namsan Mountain';` | `return getConfig().defaultZoneName \|\| PixelCity.activeWorld.title \|\| 'City';` |
| `engine/world.js` | `SpriteAtlas` (lines 220–221) | `cableCar: null, seoulDal: null` | Generalize into `worldSprites: Object.create(null)` |

---

## 3. Naming Conventions (Finalized)

- **Official Project Name**: `Pixel City`
- **Global JS Namespace**: `window.PixelCity`
- **Repository / Package Slug**: `pixel-city`
- **World Pack ID**: lowercase English city slug (`seoul`, `tokyo`, `paris`, `new-york`)
- **World Pack Internal Builder/Renderer Names**: `<City>SpriteBuilder`, `<City>BackdropRenderer`, `<City>Effects`

---

## 4. Renaming Verification Criteria

1. Case-insensitive repository-wide search for `PixelRPG`, `Pixel RPG`, and `pixel-rpg` yields **0 matches** (excluding historical references in plan documents).
2. Searching `engine/`, `index.html`, and `style.css` for city-specific proper nouns such as `Namsan`, `Seoul`, or `seoulDal` yields **0 matches** (except world pack script loader entries or default boot ID configuration in `index.html`).
3. Loading the page in a browser boots the Seoul world with zero console errors, and movement, dialogue, audio, and UI hiding all work properly.
