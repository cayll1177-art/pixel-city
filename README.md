<p align="center">
  <img src="assets/pixel-city-seoul.gif" alt="Pixel City — Seoul Live 16-Bit Pixel Panorama" width="100%">
</p>

<h1 align="center">Pixel City</h1>

<p align="center">
  <strong>Interactive 16-bit procedural pixel-art world cities running directly in the browser.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Canvas-1280%C3%97720%2016--Bit-df9a57?style=flat-square&labelColor=211914" alt="1280x720 16-Bit Canvas">
  <img src="https://img.shields.io/badge/Engine-Zero%20Dependencies-688044?style=flat-square&labelColor=211914" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Runtime-60%20FPS%20Zero--GC-3f6a70?style=flat-square&labelColor=211914" alt="60 FPS Zero-GC">
  <img src="https://img.shields.io/badge/Worlds-Multi--City%20Lazy%20Load-b95343?style=flat-square&labelColor=211914" alt="Multi-City Ready">
</p>

<p align="center">
  <a href="#featured-city-seoul">Seoul Showcase</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#adding-a-new-city">Build a New City</a> ·
  <a href="assets/pixel-city-seoul-25s.mp4">25s 720p Video</a>
</p>

---

## Overview

**Pixel City** recreates iconic world cities as living, explorable 16-bit pixel-art panoramas generated **100% procedurally on HTML5 Canvas** — with zero external image sprites, zero frameworks, and zero build tools.

Every building facade, tiled roof, neon signboard, water reflection, moving vehicle, festival stage, and strolling citizen is synthesized at runtime through a city-agnostic engine and modular world packs loaded lazily on demand.

> **25-Second Native 720p Video Showcase:** [`assets/pixel-city-seoul-25s.mp4`](assets/pixel-city-seoul-25s.mp4) (`1280×720`, 30 fps, pure pixel viewport)

---

## Featured City: Seoul

A handcrafted golden-hour panorama of **Seoul, South Korea** spanning 10+ interconnected districts across `1280×720` native pixels — brought to life with 70+ NPCs, synchronized transit, watercraft, theme-park rides, live runway takeoffs, and sky fireworks.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/highlights/namsan-summit.png" alt="N Seoul Tower, Palgakjeong & Summit Plaza" width="100%"><br>
      <strong>Namsan Summit & Palgakjeong</strong><br>
      <sub>N Seoul Tower · Octagonal Pavilion · 24H Store · Summit Plaza</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/highlights/han-river-lotte.png" alt="Lotte World Tower, Lotte World Theme Park & Seoul Dal" width="100%"><br>
      <strong>Lotte World & Han River Skyline</strong><br>
      <sub>Lotte World Tower · Seoul Dal Balloon · Gyro Drop · Magic Castle · Coaster & Viking</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/highlights/airport-ddp-hanok.png" alt="International Airport, Seoul Station, DDP & Hanok Village" width="100%"><br>
      <strong>Airport, Seoul Station, DDP & Hanok Village</strong><br>
      <sub>Live Runway Takeoffs · Culture Station 284 & KTX · DDP LED Roses · 6 Traditional Hanoks</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/highlights/myeongdong-district.png" alt="Expanded Myeong-dong, Gothic Cathedral & Cable Cars" width="100%"><br>
      <strong>Expanded Myeong-dong & Cable Cars</strong><br>
      <sub>DAISO · OLIVE YOUNG · KPOP · Gothic Cathedral · Street-Food Alley · Dual Cable Cars</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="assets/highlights/itaewon-haebangchon.png" alt="Itaewon Global Village Festival, Mosque & Shinheung Market" width="100%"><br>
      <strong>Itaewon Global Village Festival & Haebangchon</strong><br>
      <sub>12 Country Booths · World Flags · Live Stage · Central Mosque · Shinheung Market</sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/highlights/namsan-park-autumn.png" alt="Namsan Bus Stop, Badminton Court & Autumn Foliage Grove" width="100%"><br>
      <strong>Namsan Park & Autumn Foliage Grove</strong><br>
      <sub>Bus Stop (01A/01B) · Mountain Brook · Badminton Court · Grand Stairs · Maple & Ginkgo</sub>
    </td>
  </tr>
</table>

---

## Quick Start

Pixel City runs natively in any modern browser using Vanilla JavaScript, HTML5 Canvas, and CSS — no npm install, bundler, or build pipeline required.

```bash
# Serve locally with Python 3
python -m http.server 8080

# Or with Node.js
npx serve .
```

Open `http://localhost:8080` to explore. To deploy, upload the repository root directly to **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**.

---

## Architecture

Pixel City strictly separates the **city-agnostic core engine** (`engine/`) from **lazy-loaded city world packs** (`worlds/<city>/`).

```mermaid
flowchart LR
  M["worlds/manifest.js<br/>O(1) World Catalog"] -->|Lazy Load| W["worlds/&lt;city&gt;/<br/>config · sprites · backdrop · effects"]
  K["engine/kits/<br/>Sky · Terrain · Arch · Foliage · Font"] --> C["SceneComposer + RegionMask<br/>3-Pass Cached Offscreen Backdrop"]
  W --> C
  W --> A["SpriteAtlas<br/>Packed Character & Prop Sheets"]
  W --> E["EffectsKit (Zero-GC)<br/>Vehicles · Boats · Flights · Fireworks"]
  C --> R["Renderer (60 FPS)<br/>Y-Sorted Entities + Camera"]
  A --> R
  E --> R
```

<details>
<summary><strong>Project Directory Layout</strong></summary>

```text
pixel-city/
├── index.html                  # Shell viewport, minimal HUD & versioned script bootstrap
├── style.css                   # Strict 16-bit retro UI theme tokens (0px radius)
├── favicon.svg                 # 16×16 pixel-art SVG favicon
├── assets/
│   ├── pixel-city-seoul.gif    # 1280×720 animated pixel-screen preview
│   ├── pixel-city-seoul.png    # Native 1280×720 Open Graph preview still
│   ├── pixel-city-seoul-25s.mp4# 25-second 1280×720 30fps showcase video
│   └── highlights/             # 2× nearest-neighbor district close-up crops
├── engine/
│   ├── core.js                 # Namespace, MathUtils, PolylineSampler, InputManager, SoundEngine
│   ├── draw-utils.js           # Pixel-snapped geometry & Bayer dithering primitives
│   ├── composer.js             # SceneComposer (3-Pass pipeline) & RegionMask spatial exclusion
│   ├── effects-kit.js          # Declarative Zero-GC live effects (transit, boats, planes, fireworks)
│   ├── world.js                # Packed SpriteAtlas, MapBackdrop cache & CollisionSystem
│   ├── entities.js             # EntityFactory, Trait registry & Y-sorted EntityPool
│   ├── renderer.js             # Camera, DialogueSystem, Renderer & lazy-loading Game lifecycle
│   └── kits/                   # Universal procedural pixel-art kits
│       ├── pixel-font.js       # Crisp bitmap pixel typography
│       ├── sky-water-kit.js    # Sky bands, clouds, water ripples & reflections
│       ├── terrain-kit.js      # Mountains, cliffs, roads, plazas, stairs & railings
│       ├── arch-kit.js         # Multi-tone skylines, facades, bridges, stalls & micro signage
│       └── foliage-kit.js      # Conifers, cypress, maple, ginkgo, broadleaf, pine & palm trees
├── worlds/
│   ├── manifest.js             # Lightweight world catalog for O(1) lazy loading
│   └── seoul/                  # Seoul world pack (config, sprites, 3-pass backdrop, live effects)
└── docs/
    ├── agent/                  # Architecture, coding standards, UI/UX & city generation playbook
    └── plan/                   # Engineering audits and architecture roadmaps
```

</details>

### Key Engineering Principles

- **Strict Zero-GC Render Loop**: Pre-compiled polylines, pooled vector scratch objects, and zero per-frame string/array/closure allocations sustain crisp 60 fps animation.
- **3-Pass Procedural Composition**: `SceneComposer` builds cached offscreen panoramas in ordered layers (*Layout & Masks → Structures & Foliage → Micro-Details & Fixtures*) while `RegionMask` keeps foliage off water, roads, and plazas.
- **Single-Sheet Packed Sprite Atlas**: Character animations and foreground props bake into compact offscreen canvases at world load and dispose cleanly when switching cities.

---

## Developer Inspection Mode

Append `?dev=1` to the URL to unlock calibration and visual QA tools (isolated from the standard user UI):

| Option / Key | Function |
| :--- | :--- |
| `?city=<id>&dev=1` | Launch a city in developer inspection mode |
| `D` | Toggle `100px` grid, `RegionMask` polygons, `walkableZones`, `colliders` & `landmarks` (click to log `[x, y]`) |
| `1` / `2` / `3` / `0` | Inspect cumulative Pass 1, Pass 1–2, Pass 1–3, or full backdrop |
| `?dev=1&ref=<url>&refAlpha=0.35` | Overlay a reference image (`R` toggle, `[` / `]` opacity step) |

---

## Adding a New City

Pixel City is built to expand across world cities without modifying `engine/`. Follow the comprehensive guides in [`docs/agent/`](docs/agent/) to match Seoul's visual density and living-world standard:

- [City Generation Playbook (Seoul Density Benchmark & SOP)](docs/agent/city-generation-playbook.md)
- [World Pack Authoring Guide](docs/agent/world-pack-guide.md)
- [Architecture Guide](docs/agent/architecture.md)
- [Coding Standards](docs/agent/coding-standards.md)
- [UI / UX Guidelines](docs/agent/ui-ux-guidelines.md)
