# 04. Minimum 3-Stage+ Iterative Multi-Pass Drawing Pipeline Design

## 1. Why Single-Shot Drawing Cannot Produce a High-Quality Pixel City

Attempting to recreate a reference image in 16-bit procedural pixel art in a single pass inevitably leads to three failures:

1. **Composition & Perspective Drift**: Drawing fine windows and trees first—only to discover the horizon line or plaza angle diverges from the reference—forces discarding hundreds of lines of coordinates.
2. **Boxy Artifacts & Uneven Density**: Trying to fill the entire canvas in one go reduces buildings to monotonous rectangles and leaves district borders and roadsides looking barren.
3. **Layer Bleeding & Poor Readability**: Without calibrated contrast and outline density separating background, midground, and foreground, player `walkableZones` visually blend into background scenery.

Therefore, **at least three explicit drawing passes (Iterative Detailing Passes) paired with inter-pass visual verification gates (Critique Gates)** are enforced in both architecture and workflow.

---

## 2. Standard 4-Stage (0 + 3 Passes + Live Pass) Pipeline

```mermaid
flowchart LR
  S0["Stage 0: Reference Anatomy & Blueprint"] --> P1["Pass 1: Composition, Perspective, Silhouette & Masks"]
  P1 --> G1{"Gate 1: Framing & Ratio Check"}
  G1 -- "Refine" --> P1
  G1 -- "Pass" --> P2["Pass 2: Midground, Architecture, Terrain & Foliage"]
  P2 --> G2{"Gate 2: Depth & Boundary Check"}
  G2 -- "Refine" --> P2
  G2 -- "Pass" --> P3["Pass 3: Micro-Details, Signage & Surface Texture"]
  P3 --> G3{"Gate 3: Density & Palette Check"}
  G3 -- "Refine (3+α)" --> P3
  G3 -- "Pass" --> P4["Pass 4: Live Effects, NPCs & Final Comparison"]
```

### Stage 0. Reference Anatomy & Spatial Blueprint (`map-config.js` Design)
- Map the attached city reference image onto the `1280×720` coordinate space and lock down **districts**, **horizon/waterway lines**, **core landmark bounding boxes**, **primary light direction**, a **32–64 color palette**, and **player `walkableZones`** before writing drawing code.

### Pass 1. Composition, Silhouette & Terrain Masking (Blocking & Silhouette Pass)
- **Goal**: Establish only the **major color masses, perspective, landmark silhouettes, and terrain masks (`RegionMask`)** with zero micro-detail.
- **Drawing Scope**:
  - Sky gradient bands and horizon atmospheric glow
  - Distant mountain/ocean silhouettes and basic skyline outlines
  - River/canal/shoreline polygons + primary road network + walkable plaza/stair masses registered into `RegionMask`
  - Overall silhouette blocking of signature landmarks (e.g., Eiffel Tower, Tokyo Tower, Big Ben, cathedrals)
- **Gate 1 Verification Criteria**: Do the framing ratios (sky : midground : foreground), landmark scales, and walkable route connectivity match the reference image?

### Pass 2. Architectural, Terrain & Foliage Structuring (Structural Articulation Pass)
- **Goal**: Differentiate flat silhouettes into three-dimensional 16-bit structures.
- **Drawing Scope**:
  - Landmark plinths, shafts, spires/domes, and front/side shading planes (3-step luminance: lit face / midtone / shadow face + `1px` outline)
  - District building clusters (`ArchKit` + custom buildings), bridge piers/trusses, stone retaining walls, and railings
  - `RegionMask`-guarded midground/foreground tree clusters (`FoliageKit`) and Y-sorted foreground offscreen sprites (`sprites.js`)
- **Gate 2 Verification Criteria**: Have boxy rectangular artifacts disappeared? Are there 0 intrusions onto water, roads, or plazas? Is the value separation between walkable zones and backdrop crystal clear?

### Pass 3 (and 3+α Iterations). Micro-Details, Surface Textures & Signage (Micro-Detailing Pass)
- **Goal**: Infuse artisan-grade pixel density and authentic local life into the city.
- **Drawing Scope**:
  - Individual lit-window / curtain variations, striped awnings, rooftop equipment (AC units, water tanks, rooftop string lights), and architectural ornaments (balconies, buttresses, rose windows)
  - `PixelFont` shop signs, projecting neon signs, station boards, and transit route plates
  - Plaza tile grout and medallions, cobblestones/leaves/moss, directional cast grounding shadows beneath buildings and props, and water specular highlights
  - Execute **Pass 3-2 and 3-3 reinforcement passes** targeting sparse Dead Zones by populating them with street furniture (benches, lamps, planters, stalls, postboxes, binoculars) and greenery

### Pass 4. Living World & Interactive Polish (Living World & Polish Pass)
- **Goal**: Transform the static pixel illustration into a living, breathing city.
- **Drawing Scope**:
  - Wire up `EffectsKit` road traffic, loop buses/trams, watercraft, street crowd streams, streetlight/beacon/media-facade glows, and weather/fireworks
  - Author city-appropriate NPC skins, patrol paths, traits, and landmark story dialogues (`landmarks`)
  - Capture a final rendered screenshot, compare side-by-side against the reference image, and back-port any missing details into Passes 2–3

---

## 3. Code Structure & Developer Inspection Mode (`?dev=1`)

### 3.1 Pass-Separated World Pack Code Structure
Register drawing stages per pass via `SceneComposer` instead of one monolithic function, ensuring readability and isolated edits.

```js
// Example structure of worlds/<city>/backdrop.js
PixelCity.SceneComposer.defineBackdrop('<city>', function (composer, cfg, kits) {
  // Pass 1: Composition, horizon, terrain masks, landmark silhouettes
  composer.pass(1, 'layout-and-masks', function (ctx, mask) { /* ... */ });

  // Pass 2: District structures, bridges, retaining walls, foliage clusters
  composer.pass(2, 'structures-and-foliage', function (ctx, mask) { /* ... */ });

  // Pass 3: Windows, neon signage, tile textures, grounding shadows, micro-props
  composer.pass(3, 'micro-details-and-signage', function (ctx, mask) { /* ... */ });
});
```
*(For large cities, splitting into `backdrop-pass1.js`, `backdrop-pass2.js`, and `backdrop-pass3.js` is supported by the exact same API.)*

### 3.2 Developer & Authoring-Only Visual Inspection Tools (`?dev=1` Isolation Principle)
Never expose these tools in the standard user UI (per `ui-ux-guidelines.md`); activate them strictly via URL query parameters during authoring and QA:

- `?city=<id>&dev=1&maxPass=1` (or `2`, `3`): Render up to the specified pass to inspect progressive composition and density.
- `?city=<id>&dev=1&ref=<encodedPath>&refAlpha=0.4`: Overlay the reference image onto the canvas at configurable opacity to verify silhouette and framing accuracy pixel-by-pixel.
- `?city=<id>&dev=1` hotkey: Press `D` to inspect walkable polygons, colliders, landmark radii, `RegionMask` zones, and a `100px` coordinate grid.
