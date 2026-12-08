# UI & UX Guidelines

## 1. User-Centered HUD Principles

The external top HUD bar above the viewport must stay city-agnostic and provide only concise navigation and controls needed from a **pure user (explorer/viewer)** perspective.

- **Standard 3-Column Top HUD Bar (`1fr auto 1fr` Grid)**:
  - **Left (location selector)**: Multi-city dropdown (`#hud-city-select`) formatted automatically as uppercase **`CITY, COUNTRY`** (e.g., `SEOUL, KOREA`, `NAPOLI, ITALY`).
  - **Center (brand title)**: Crisp `36px`-tall multicolor 16-bit pixel-art `PIXEL CITY` inline SVG logo (`243×36`, `shape-rendering="crispEdges"`, zero external font dependencies).
  - **Right (user actions)**: Controls guide toggle (`GUIDE`) and immersive HUD visibility toggle (`HIDE` / `SHOW`).
- **Prohibited Elements (Developer / City-Specific Clutter)**:
  - Never add city-specific buttons or hardcoded city labels to `index.html` (all world packs share the exact same shell HUD).
  - Never place debugging, calibration, or engineering shorthand buttons/badges such as `MAP IMG`, `RESET`, `DBG`, `Z:1x`, `ZOOM 1x`, `DEBUG ON`, or `X:0000 Y:000` in the default UI.
  - Isolate all coordinate inspection, pass inspection (`1`/`2`/`3`/`0`), and reference overlays strictly inside `?dev=1`.

## 2. 16-Bit Pixel Design System & Fixed 720p Viewport

- **Fixed 720p Screen Frame**: Lock both the viewport frame (`.viewport-frame`, `.top-hud-bar`) and the display canvas backing resolution (`Renderer.resize()`) to **720p (`1280×720`)** via `--screen-max-w: 1280px` and `--screen-max-h: 720px` for crisp 1:1 pixel mapping. Scale down proportionally (`16:9`) only when the browser window is smaller than 720p.
- **Geometry**: `border-radius: 0`, no blur or CSS shadows (`box-shadow`, `text-shadow`), crisp 1–2px borders throughout, and `image-rendering: pixelated` on the canvas and pixel SVG title.
- **Alignment & Rhythm**: Interactive controls (city selector, action buttons) share a uniform height (`28px`, `24px` on mobile) aligned cleanly alongside the `36px` (`24px` on mobile) pixel title.
- **State Feedback**: Show accent-colored (`--ui-accent`) borders on hover and high-contrast styling (`is-active`) for active toggles.
- **Immersive Mode (`HIDE`)**: Clicking `HIDE` (or pressing `H`) conceals all `.hud-hideable` elements—including the city selector, pixel title, and key hints—leaving only a minimal semi-transparent restore button (`SHOW`) pinned to the top-right.

## 3. Multi-City Theme Tokens

- Define default CSS custom properties on `:root`, while allowing each city world pack to optionally override tokens such as `--ui-bg`, `--ui-accent`, and `--ui-border-inner` via its `theme` object (auto-cleaned on world switch).
