# UI & UX Guidelines

## 1. User-Centered HUD Principles

The main frame top HUD must provide only concise information and actions needed from a **pure user (explorer/viewer)** perspective.

- **Allowed Elements**:
  - Left (location context): **City indicator/selector** (supporting multi-city expansion) + **current zone name**
  - Right (user actions): **Controls guide (`GUIDE`)**, **sound toggle (`SFX` / `MUTE`)**, **HUD visibility toggle (`HIDE` / `SHOW`)**
- **Prohibited Elements (Developer / Engineering Controls)**:
  - Never place debugging, calibration, or engineering shorthand buttons/badges such as `MAP IMG`, `RESET`, `DBG`, `Z:1x`, `ZOOM 1x`, `DEBUG ON`, or `X:0000 Y:000` in the default UI.
  - Whenever coordinate inspection or hitbox visualization is needed for development, isolate it inside a dedicated developer mode (e.g., URL query `?dev=1`) rather than exposing it in the regular user HUD.

## 2. 16-Bit Pixel Design System

- **Geometry**: `border-radius: 0`, no shadows (`box-shadow`, `text-shadow`), crisp 1–2px borders throughout.
- **Alignment & Rhythm**: All top-bar controls (city badge/selector, zone panel, action buttons) must share a uniform height (`28px`, `24px` on mobile) and consistent spacing.
- **State Feedback**: Show accent-colored (`--ui-accent`) borders on hover and high-contrast styling (`is-active`) for active toggles.
- **Immersive Mode (`HIDE`)**: Clicking `HIDE` conceals all HUD overlays that obstruct the canvas view, leaving only a minimal semi-transparent restore button (`SHOW`).

## 3. Multi-City Theme Tokens

- Define default CSS custom properties on `:root`, while allowing each city world pack to optionally override tokens such as `--ui-bg`, `--ui-accent`, and `--ui-border-inner` via its `theme` object.
- Always preserve a `16:9` aspect ratio (baseline `1280x720`) and `image-rendering: pixelated` on the canvas viewport.
