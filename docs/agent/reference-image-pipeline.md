# Reference-Image City Generation Pipeline

This guide defines the standard, environment-agnostic operating protocol for building any new **Pixel City** world pack (`worlds/<city>/`, `1280×720` 16-bit HTML5 Canvas) from a **user-supplied visual reference image** (illustration, photograph, or concept art in PNG, JPG, or WebP).

Pair this workflow with the core architectural, lifecycle, and visual quality standards in [city-generation-playbook.md](./city-generation-playbook.md), [world-pack-guide.md](./world-pack-guide.md), and [coding-standards.md](./coding-standards.md).

> **Execution Mode (Single-Agent Default, Multi-Agent Optional)**:
> A single agent can execute this entire pipeline sequentially from Stage 0 through final shipping. When the user **explicitly requests multi-agent or subagent execution**, follow **Section 6 (Optional Multi-Agent / Subagent Role Division)** to partition work cleanly without file conflicts.

---

## 1. Text-Driven vs. Reference-Image-Driven Workflow

| Dimension | Text-Driven Generation | Reference-Image-Driven Generation |
| :--- | :--- | :--- |
| **Composition & Layout** | Horizon ratios, district grids, and landmark placements are designed from scratch | An `80px` labeled coordinate grid (`ref_grid.png`) locks `90%+` macro layout fidelity from Round 1 |
| **QA Feedback Loop** | Primarily qualitative visual critique ("sparse corner", "flat roof") | **Two-phase QA**: quantitative MAE / RGB correlation / diff-heatmap triage in early rounds, followed by zoomed 3D & occlusion visual audits |
| **Primary Failure Modes** | Dead zones, unbalanced framing, repetitive kit boxes | Layering & occlusion conflicts when decomposing a flat static image into animated foreground/background layers |
| **Detailing Strategy** | Combine shared kits with bespoke hero monuments | Translate and abstract high-resolution source details cleanly into crisp 16-bit pixel scale |

---

## 2. Stage 0 — Reference Preprocessing & Z-Order Decomposition

Complete these three steps before writing any world-pack code:

### 2.1 `1280×720` Normalization, Coordinate Grid & Palette Sampling
Run the built-in preprocessor on any user-supplied `<reference_image_path>`:

```bash
python tools/qa-city.py <city> --ref <reference_image_path> --prep-only
```

- **Aspect Ratio Preservation**: Non-`16:9` inputs are center-cropped to `16:9` before resizing to `1280×720` so architecture and landmarks never stretch.
- **Generated Preprocessing Artifacts** (written to `<qa_dir>`, defaulting to `<system_temp>/pixel-city-qa/<city>`, or override with `--out <dir>`):
  - `ref_1280x720.png` — normalized `1280×720` target image.
  - `ref_grid.png` — `80px`-interval coordinate grid with `[x, y]` axis labels so every landmark and revision directive uses exact pixel coordinates.
- **Palette Sampling**: Sample representative HEX colors directly from `ref_1280x720.png` across sky bands, water/ground planes, lit/shaded facades, roofs, roads, and foliage to lock a mood-harmonized palette.

> **Repository Hygiene**: Keep all temporary QA renders, diff heatmaps, and raw reference images outside tracked repository directories (use `<qa_dir>`). **Never commit copyrighted source reference images or bulky intermediate QA PNGs into Git.**

### 2.2 Static vs. Dynamic & Occlusion Layer Decomposition
Decompose the flat reference image into the engine's exact 4-layer render order upfront. Any overhead structure that overlaps a moving entity (e.g., transit canopies, tunnel portals, bridge arches, elevated walkways, hanging signage) MUST have its rear vs. front split locked before coding begins:

| Render Order | Target File | Typical Elements |
| :--- | :--- | :--- |
| **1. Cached Backdrop** | `worlds/<city>/backdrop.js` | Sky, clouds, water/terrain, static buildings, bridges, roads/tracks, piers/plazas, foliage, and **rear-side structural supports** behind moving paths |
| **2. Behind Entities** | `worlds/<city>/effects.js` (`renderBehindEntities`) | Water sparkles, surf/ripples, distant traffic, elevated trams/vehicles, vessels, and **moving vehicle/train bodies** that pass under overhead structures |
| **3. Y-Sorted Entities** | `worlds/<city>/map-config.js` & `sprites.js` | Player character, walking/idle NPCs, Y-sorted foreground props |
| **4. Above Entities** | `worlds/<city>/effects.js` (`renderAboveEntities`) | **Foreground occlusion overlays** (overhead roofs/canopies, clipped structural ribs, near-side support columns/arches), aircraft/banners, soaring birds, weather particles |

### 2.3 Reference-Frame Phase Synchronization
When a reference image depicts prominent moving subjects (trains, trams, ferries, cars, aircraft), set their initial phase/offset so that at the deterministic QA capture frame (`t0` in `tools/qa-city.py`, captured after the standard 60-frame warmup at `30fps`), each moving subject sits near its reference coordinates while animating smoothly across `t0 → t3 → t6`.

---

## 3. Automated Headless Render & Quantitative Comparator

After each build or refinement round, run the standard repository QA tool with `--ref`:

```bash
python tools/qa-city.py <city> --ref <reference_image_path>
```

Use `--skip-switch` during rapid intermediate rounds if desired, and run the **full command without `--skip-switch`** before shipping.

### Generated QA Artifacts (`<qa_dir>`)
- **Standard QA Outputs**:
  - `full.png` — lossless `1280×720` rendered frame at `t0`.
  - `quad_nw.png` / `quad_ne.png` / `quad_sw.png` / `quad_se.png` — `2×` nearest-neighbor zoomed render crops of each `640×360` quadrant.
  - `motion_t0.png` / `motion_t3.png` / `motion_t6.png` — multi-frame motion snapshots verifying live animation delta.
- **Reference Comparison Outputs** (when `--ref` is provided):
  - `ref_1280x720.png` & `ref_grid.png` — normalized reference and `80px` coordinate grid.
  - `compare_ref_vs_render.png` — stacked `1280×1440` comparison (reference top, render bottom).
  - `diff_heatmap.png` — per-pixel MAE heatmap highlighting the highest-error regions in yellow/red.
  - `quad_ref_nw.png` / `quad_ref_ne.png` / `quad_ref_sw.png` / `quad_ref_se.png` — side-by-side reference (left) vs. render (right) crops for all four quadrants.

### Interpreting Quantitative Metrics
- **`layout_sim`** (downsampled structural similarity): Measures macro geometry and district proportions (**Phase A target `>= 93%`**).
- **`rgb_corr`** (global RGB correlation): Measures tonal and chromatic harmony against the reference (**Phase A target `>= 88%`**).
- **`pixel_sim` / `MAE`**: Pixel-level absolute channel error — useful for catching missing masses, unintended voids, and large brightness mismatches in early rounds.

---

## 4. Two-Phase Iterative QA Loop (4–5 Rounds Recommended)

Shift review focus from **Phase A (quantitative convergence)** to **Phase B (3D craft, occlusion, and pixel readability)**:

### Phase A (Rounds 1–3) — Quantitative & Structural Convergence
- **Round 1 (Macro Layout & Critical Defects)**: Verify full-canvas landmark placement against `ref_grid.png` and eliminate top-MAE defects in `diff_heatmap.png` (unfilled voids, misplaced horizons, color-bleed boundaries, missing skyline masses).
- **Round 2 (Density, Shading & Organic Boundaries)**: Inspect all `quad_ref_*.png` and `quad_*.png` crops to raise architectural density, deepen shaded side walls (`25–30%` darker than lit faces), replace flat geometric primitives with organic multi-tone foliage/terrain, and feather ground/water/shoreline transitions.
- **Round 3 (Alignment & Walkability Cleanup)**: Fix player/NPC collider overlaps, align moving vehicles onto road/bridge/rail decks, refine signage and foreground props, and converge to `layout_sim >= 93%` and `rgb_corr >= 88%`.

### Phase B (Rounds 4–5) — 3D Step-Up, Occlusion & Pixel Readability Audit
> **Metric Trade-Off Note**: Adding crisp 3D bevels, roof shading, and architectural micro-details raises human-perceived craft, but high-frequency pixel edges can cause raw `pixel_sim` to fluctuate by `0.2–0.5%`. In Phase B, **zoomed visual inspection (`quad_*.png`) and the 6-axis visual rubric supersede raw pixel MAE**.

1. **True 3/4 Isometric 3D Dynamic Objects**: Never simulate diagonal trains, trams, cars, or vessels with flat rotated 2D side strips. Construct explicit 3D volumes with vertical near walls, distinct sunlit roof/deck planes, sculpted fronts, and grounded contact shadows.
2. **Occlusion & Structural Continuity Audit**: Inspect every overlap zone at `2×` nearest-neighbor zoom:
   - Moving vehicles/vessels must pass **underneath** overhead canopies, tunnels, and bridge arches rather than drawing on top of them.
   - Split support columns accurately: rear columns behind travel lanes in `backdrop.js`, near columns in front of lanes in `effects.js`, with column tops flush against the overhead underside.
   - Clip structural ribs/arches strictly inside the overhead roof/arch polygon so no stray strokes bleed onto passing entities.
3. **Pixel-Scale Abstraction (Noise Removal)**: Omit high-frequency source details that break down at `16-bit` pixel scale (e.g., bright `+` cross-mullions inside `7×8px` windows). Prefer clean dark glass, a subtle highlight reflection, and a crisp sill.
4. **Final Verification & Media Export**:
   - Confirm `python tools/qa-city.py <city> --ref <reference_image_path>` passes with **0 errors**, **0 console/page errors**, and a passing **multi-city switch regression**.
   - Confirm the **6-Axis Visual Scorecard** in [city-generation-playbook.md](./city-generation-playbook.md) achieves **average `>= 4.5 / 5.0`** (equivalent to `>= 90%`, with no axis below `4.0`).
   - Generate ship-ready overview media (`assets/<city>/pixel-city-<city>.{png,gif,mp4}`) via `python tools/capture-media.py <city>` and update `README.md`.

---

## 5. Reference-Driven Pre-Ship Checklist

- [ ] **Overhead Occlusion**: Moving vehicles, trains, trams, and vessels pass cleanly underneath overhead roofs, tunnels, or arches rather than drawing over them.
- [ ] **Front vs. Rear Support Split**: Far-side supports render behind moving lanes (`backdrop.js`); near-side supports render in front (`effects.js`) and connect flush to overhead structures.
- [ ] **Clipped Structural Geometry**: Overhead ribs, trusses, and trim lines are clipped inside their parent shell with zero overhang artifacts.
- [ ] **Zero Roof/Obstacle/Water Clipping**: Player `spawn`, every `landmark`, and every `npcSpawn` + patrol waypoint stay strictly inside open `walkableZones` and outside all `colliders`.
- [ ] **Clean Pixel Readability**: Small windows, signs, and NPCs avoid noisy internal cross-lines or harsh `#000000` outlines.
- [ ] **Strict Zero-GC & Lifecycle Hygiene**: Zero dynamic `rgba(...)`/`hsla(...)` strings, zero per-frame object/array allocations in `effects.js`, idempotent `disposeWorld()`, and `PixelCity.activeWorld` guard on any event listeners.
- [ ] **Full QA & Media Shipped**: `python tools/qa-city.py <city>` passes including multi-city switch regression, `assets/<city>/` media is generated via `tools/capture-media.py <city>`, and no temporary QA PNGs or raw source reference images are staged in Git.

---

## 6. Optional Multi-Agent / Subagent Role Division

> **When to Use This Section**: Apply this orchestration layout **only when the user explicitly asks to use multi-agent or subagent workflows** (or when coordinating multiple parallel contributors). Otherwise, execute Sections 2–5 sequentially in a single session.

### 6.1 Orchestrator + 3-Role Ownership Table

To eliminate merge conflicts and guarantee independent visual critique, separate coordination from exclusive file ownership:

| Role | Exclusive Ownership | Required Capabilities | Core Responsibilities |
| :--- | :--- | :--- | :--- |
| **Orchestrator (Main Agent)** | Stage 0 prep, `assets/<city>/`, `README.md` | Full workspace & orchestration | Runs Stage 0 (`--prep-only`), locks palette & Z-Order table, dispatches rounds, enforces max round cap (default 5), runs final `capture-media.py`, and reports results to the user |
| **Subagent A — Backdrop Artist** | `worlds/<city>/backdrop.js` | File write, image read, shell (`node --check`) | Implements 3-Pass `SceneComposer.defineBackdrop` static panorama and **rear-side structural supports** behind moving lanes |
| **Subagent B — World & Effects Engineer** | `worlds/<city>/map-config.js`<br>`worlds/<city>/sprites.js`<br>`worlds/<city>/effects.js`<br>`worlds/manifest.js` | File write, image read, shell (`node --check`) | Implements palette, walkability/colliders, landmarks, NPCs, 3/4 isometric 3D moving entities, Zero-GC animations, and **foreground occlusion overlays** |
| **Subagent C — QA Director** | `docs/<city>/review_round_N.md` *(optional)*<br>*(Read-only on `worlds/`)* | Shell (`tools/qa-city.py`), image read, doc write | Runs `python tools/qa-city.py <city> --ref <ref>`, inspects all comparison/quadrant/heatmap artifacts, issues `[x, y]` directives split cleanly for Subagent A and Subagent B, and renders `PASS` / `REVISE` verdicts |

> **Isolation Rule**: None of the subagents may modify `engine/` for city-specific art. Subagent C must never edit files under `worlds/`.

### 6.2 Round Execution Flow & Loop Termination
1. **Stage 0 (Sequential — Orchestrator)**: Prepare `ref_1280x720.png` and `ref_grid.png` in `<qa_dir>`, sample the palette, and write the Z-Order layer split.
2. **Build / Refine Step (Parallel — Subagent A & Subagent B)**: Dispatch both builders in parallel with their exclusive file scopes and `<qa_dir>` paths. Reuse existing builder contexts across rounds when the runtime supports stateful subagents.
3. **Audit Step (Sequential — Subagent C)**: Once both builders finish, run Subagent C to execute `tools/qa-city.py`, inspect rendered artifacts, and return structured `[x, y]` directives split by owner plus a `PASS` or `REVISE` verdict.
4. **Termination & Escalation**: Stop when Subagent C returns `PASS` (all automated checks green + Phase A/B targets met). Cap autonomous iterations at **5 rounds**; if unresolved deltas remain after Round 5, summarize them clearly for the user rather than looping indefinitely.

### 6.3 Role Prompt Templates (Environment-Agnostic)

#### Subagent A — Backdrop Artist
```text
Role: Backdrop Artist. Exclusive ownership: `worlds/<city>/backdrop.js`.
Inspect `<qa_dir>/ref_grid.png` and `<qa_dir>/ref_1280x720.png`.
Using the Stage 0 palette and Z-Order split, implement a 3-Pass `SceneComposer.defineBackdrop('<city>', ...)` panorama.
Draw ONLY static scenery, architecture, terrain, foliage, and REAR structural supports behind moving lanes.
Leave all moving entities and foreground occlusion overlays to the World & Effects Engineer.
Run `node --check worlds/<city>/backdrop.js` and return a concise summary of changes.
```

#### Subagent B — World & Effects Engineer
```text
Role: World & Effects Engineer. Exclusive ownership: `worlds/<city>/{map-config.js,sprites.js,effects.js}` and `worlds/manifest.js`.
Inspect `<qa_dir>/ref_grid.png` and `<qa_dir>/ref_1280x720.png`.
1. Ensure `spawn`, all `landmarks`, and all `npcSpawns` lie strictly inside open `walkableZones` and outside all `colliders`.
2. Render diagonal vehicles, trains, trams, and vessels as true 3/4 isometric 3D volumes (never flat rotated 2D strips).
3. Align moving subject phases with the reference layout at the deterministic `t0` capture frame.
4. Render foreground occlusion overlays (overhead roofs/canopies, clipped ribs, near-side supports) in `renderAboveEntities`.
5. Enforce Strict Zero-GC and idempotent `disposeWorld()`, run `node --check` on all owned files, and return a concise summary.
```

#### Subagent C — QA Director
```text
Role: QA Director & Visual Reviewer. Do NOT modify any file under `worlds/` or `engine/`.
Run `python tools/qa-city.py <city> --ref <reference_image_path>` (add `--skip-switch` only on intermediate rounds).
Inspect `<qa_dir>/compare_ref_vs_render.png`, `diff_heatmap.png`, `quad_ref_*.png`, and `quad_*.png`.
- Rounds 1–3 (Phase A): Prioritize top-MAE regions, structural voids, color harmony (`rgb_corr >= 88%`), layout alignment (`layout_sim >= 93%`), and density.
- Rounds 4–5 (Phase B): Audit 3/4 isometric 3D depth, overhead/column/vehicle occlusion, walkability, and 16-bit pixel readability.
Return a `PASS` or `REVISE` verdict (with 6-axis scorecard >= 4.5/5.0 for PASS) and exact `[x, y]` directives split cleanly for Subagent A (`backdrop.js`) and Subagent B (`map-config.js`/`sprites.js`/`effects.js`).
```
