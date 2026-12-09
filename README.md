<p align="center">
  <img src="assets/busan/pixel-city-busan.gif" alt="Pixel City — Busan Live 16-Bit Pixel Panorama" width="100%">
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
  <a href="#featured-cities">Featured Cities</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#adding-a-new-city">Build a New City</a>
</p>

---

## Overview

**Pixel City** recreates iconic world cities as living, explorable 16-bit pixel-art panoramas generated **100% procedurally on HTML5 Canvas** — with zero external image sprites, zero frameworks, and zero build tools.

Every building facade, tiled roof, neon signboard, water reflection, moving vehicle, festival stage, and strolling citizen is synthesized at runtime through a city-agnostic engine and modular world packs loaded lazily on demand.

---

## Featured Cities

<table>
  <tr>
    <td align="center" width="50%">
      <a href="assets/busan/pixel-city-busan.gif">
        <img src="assets/busan/pixel-city-busan.png" alt="Pixel City — Busan, South Korea" width="100%">
      </a><br>
      <strong>Busan, South Korea</strong><br>
      <a href="assets/busan/pixel-city-busan.gif">Animated GIF</a> · <a href="assets/busan/pixel-city-busan-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/seoul/pixel-city-seoul.gif">
        <img src="assets/seoul/pixel-city-seoul.png" alt="Pixel City — Seoul, South Korea" width="100%">
      </a><br>
      <strong>Seoul, South Korea</strong><br>
      <a href="assets/seoul/pixel-city-seoul.gif">Animated GIF</a> · <a href="assets/seoul/pixel-city-seoul-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/napoli/pixel-city-napoli.gif">
        <img src="assets/napoli/pixel-city-napoli.png" alt="Pixel City — Napoli, Italy" width="100%">
      </a><br>
      <strong>Napoli, Italy</strong><br>
      <a href="assets/napoli/pixel-city-napoli.gif">Animated GIF</a> · <a href="assets/napoli/pixel-city-napoli-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/bang-bao/pixel-city-bang-bao.gif">
        <img src="assets/bang-bao/pixel-city-bang-bao.png" alt="Pixel City — Bang Bao, Koh Chang, Thailand" width="100%">
      </a><br>
      <strong>Bang Bao, Koh Chang, Thailand</strong><br>
      <a href="assets/bang-bao/pixel-city-bang-bao.gif">Animated GIF</a> · <a href="assets/bang-bao/pixel-city-bang-bao-25s.mp4">25s 720p Video</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="assets/preikestolen/pixel-city-preikestolen.gif">
        <img src="assets/preikestolen/pixel-city-preikestolen.png" alt="Pixel City — Preikestolen, Norway" width="100%">
      </a><br>
      <strong>Preikestolen, Norway</strong><br>
      <a href="assets/preikestolen/pixel-city-preikestolen.gif">Animated GIF</a> · <a href="assets/preikestolen/pixel-city-preikestolen-25s.mp4">25s 720p Video</a>
    </td>
    <td align="center" width="50%">
      <a href="assets/niagara/pixel-city-niagara.gif">
        <img src="assets/niagara/pixel-city-niagara.png" alt="Pixel City — Niagara Falls, Canada / USA" width="100%">
      </a><br>
      <strong>Niagara Falls, Canada / USA</strong><br>
      <a href="assets/niagara/pixel-city-niagara.gif">Animated GIF</a> · <a href="assets/niagara/pixel-city-niagara-25s.mp4">25s 720p Video</a>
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
├── assets/
│   ├── favicon.svg             # 16×16 pixel-art SVG favicon
│   ├── social-preview.png      # 1280×640 GitHub repository social preview
│   ├── busan/                  # Busan overview media (GIF, PNG, 25s MP4)
│   ├── seoul/                  # Seoul overview media (GIF, PNG, 25s MP4)
│   ├── napoli/                 # Napoli overview media (GIF, PNG, 25s MP4)
│   ├── bang-bao/               # Bang Bao overview media (GIF, PNG, 25s MP4)
│   ├── preikestolen/           # Preikestolen overview media (GIF, PNG, 25s MP4)
│   └── niagara/                # Niagara Falls overview media (GIF, PNG, 25s MP4)
├── engine/
│   ├── style.css               # Strict 16-bit retro UI theme tokens (0px radius)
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
│   ├── busan/                  # Busan world pack (reference-image coastal panorama)
│   ├── seoul/                  # Seoul world pack (config, sprites, 3-pass backdrop, live effects)
│   ├── napoli/                 # Napoli world pack (config, sprites, backdrop, live racing effects)
│   ├── bang-bao/               # Bang Bao, Koh Chang world pack (tropical stilt pier & lagoon panorama)
│   ├── preikestolen/           # Preikestolen, Norway world pack (Pulpit Rock & Lysefjord panorama)
│   └── niagara/                # Niagara Falls world pack (Horseshoe & American Falls gorge panorama)
├── tools/
│   ├── _city_runner.py         # Shared localhost server, Playwright & deterministic stepping helpers
│   ├── qa-city.py              # Automated syntax, geometry, 2× zoom, motion, switch & --ref QA
│   └── capture-media.py        # Official 1280×720 PNG, 20s 12fps GIF & 25s 30fps MP4 generator
└── docs/
    ├── agent/                  # Architecture, coding standards, UI/UX & city generation playbook
    ├── <city_slug>/            # Optional per-city documentation folders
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

Pixel City is built to expand across world cities without modifying `engine/`.

### Recommended AI Workflow

- **Recommended Model**: **Gemini 4 Neon** is recommended for authoring and iteratively refining new cities — delivering strong spatial precision, multi-pass HTML5 Canvas synthesis, and reliable visual QA across dense `1280×720` panoramas.
- **Build from a Reference Image (Recommended)**: Providing a visual reference image (panorama illustration, photo, or concept art) produces far stronger composition, color harmony, and landmark fidelity than text-only generation. Use `tools/qa-city.py --ref` to normalize any image to `1280×720`, overlay an `80px` coordinate grid (`--prep-only`), and run automated visual/quantitative comparison (`compare_ref_vs_render.png`, `diff_heatmap.png`, `layout_sim`, `rgb_corr`) each round:

```bash
# Stage 0: normalize reference image & generate 80px coordinate grid
python tools/qa-city.py <city> --ref <reference_image_path> --prep-only

# Iterative QA: syntax, Zero-GC, walkability, motion, switch regression & ref comparison
python tools/qa-city.py <city> --ref <reference_image_path>
```

> The pipeline runs seamlessly with a single agent by default and also includes an optional multi-agent / subagent role-division guide when parallel execution is requested.

### Authoring Guides

Follow the comprehensive guides in [`docs/agent/`](docs/agent/) to match the project's visual density and living-world standard:

- [City Generation Playbook (Quality Benchmark, 3-Round Iteration SOP & AI Prompt Template)](docs/agent/city-generation-playbook.md)
- [Reference-Image City Pipeline (Grid/Heatmap QA, Occlusion SOP & Optional Multi-Agent Roles)](docs/agent/reference-image-pipeline.md)
- [World Pack Authoring Guide (`MAP_CONFIG` Schema, Lifecycle Rules & Pre-Ship Checklist)](docs/agent/world-pack-guide.md)
- [Architecture Guide](docs/agent/architecture.md)
- [Coding Standards](docs/agent/coding-standards.md)
- [UI / UX Guidelines](docs/agent/ui-ux-guidelines.md)
