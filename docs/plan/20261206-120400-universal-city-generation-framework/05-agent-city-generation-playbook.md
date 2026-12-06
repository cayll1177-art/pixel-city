# 05. Agent City Generation Playbook (Reference-to-City SOP)

This document establishes the standard operating protocol that agents must follow whenever a user **attaches a city reference image and requests a new city world**, ensuring consistent `Pixel City` quality regardless of input image (formally adopted into `docs/agent/city-generation-playbook.md` during implementation).

---

## 1. Reference Image Analysis Protocol (7-Point Extraction)

Before writing any code, inspect the attached reference image and derive a structured specification covering all 7 points below:

1. **Spatial Archetype Identification**: Select a primary (and optional secondary) archetype from Overlook Panorama / Waterfront & Canal / Urban Canyon & Crossing / Coastal & Terraced Cliff / Historic Plaza & Citadel.
2. **Depth Plane Segmentation (Y-Band Mapping)**: Quantize the `0..720` vertical canvas into distant sky (`y0..y1`), horizon/distant cityscape (`y1..y2`), midground waterways/districts (`y2..y3`), and foreground primary walkable stage (`y3..720`).
3. **Signature Landmark Identification (Minimum 3–6)**: Define center coordinates (`cx, cy`), dimensions (`w, h`), and signature architectural features (spires, domes, arches, cladding, iconic signs) for key structures, bridges, and monuments that make the city instantly recognizable.
4. **Time-of-Day, Lighting & Palette Extraction**:
   - Determine the primary light source direction (e.g., upper-left sunset backlight, artificial night lighting, midday direct sun).
   - Build a cohesive 16-bit lo-fi palette of at least 32 colors: `outline` (1 shared dark outline) + 4-band sky + 4-band water + 4-band terrain/stone + 5-band foliage + primary/secondary/accent architecture colors.
5. **Walkable Flow & Interaction Design**:
   - Design `walkableZones` and `landmarks` (6–15 story points) so players can seamlessly stroll through the most compelling spaces in the reference image (observation decks, riverside promenades, plazas, stairs, shopping streets).
6. **Local Flavor Extraction**:
   - Define city-specific vehicles (e.g., Seoul Namsan loop bus, Tokyo Yamanote train/taxis, Venetian gondolas, London double-decker buses, Lisbon yellow trams), street props (phone booths, lamp styles, stalls), and NPC outfits/behaviors.
7. **Forbidden Region Definition (`RegionMask`)**: Define polygons for waterways, roadways, cliffs, and other areas that foliage or pedestrians must never intrude upon.

---

## 2. `Pixel City` 16-Bit Art Direction Rules

Mandatory visual rules that preserve our project's cohesive identity across every city:

1. **No Anti-Aliasing or Blur**: All canvases must enforce `imageSmoothingEnabled = false`. Never use CSS filters, blur, or canvas gradient objects (`createLinearGradient`); use **stepped pixel bands + Bayer dithering + integer coordinates (`Math.round`)** exclusively.
2. **No Boxy Rectangles**:
   - Every building must include a **front facade (lit/midtone) + 3/4 side plane (shaded) + roof/parapet coping + `1px` outline (`palette.outline`)**.
   - Clouds and trees must use asymmetric multi-slab stepped pixel edges rather than simple circles or bubbly blobs.
3. **Visual Grounding**: Place semi-transparent pixel cast shadows, plinths, or curbs beneath every building, prop (`props`), tree, vehicle, and character so nothing appears to float above the backdrop.
4. **Walkable Zone Readability**: Keep walkable plazas, promenades, and stairs lower in saturation with clean value contrast against surrounding forests and roofs so `16×24` characters and interaction speech bubbles (`!`) stay clearly legible.

---

## 3. Minimum 3+ Iterative Drawing Cycles & Self-Critique Rules

When fulfilling a new city creation request, an agent must **never finish after a single pass** and must execute at least the following three drawing and verification cycles:

| Cycle | Required Work | Visual Inspection Checklist (Do Not Advance Until Passed) |
| --- | --- | --- |
| **Pass 1 (Blocking)** | Author `map-config.js` + implement `Pass 1` (sky, horizon, water/terrain masses, roads/plazas, landmark silhouettes, `RegionMask`) and verify boot | 1) Do horizon height and landmark positions/proportions match the reference?<br>2) Are `spawn` and all `walkableZones` cleanly connected without dead-end snags? |
| **Pass 2 (Structure)** | Implement `Pass 2` (detailed landmark structures, district building clusters, bridges/walls/stairs, species-specific forest clusters) + `sprites.js` foreground props | 1) Are there 0 foliage/prop intrusions over water or roadways?<br>2) Do buildings show 3/4 dimensionality and roofline silhouettes instead of flat boxes?<br>3) Does `yBase` sorting of `foregroundProps` let the player walk naturally in front of and behind structures? |
| **Pass 3 (Micro-Details)** | Implement `Pass 3` (hashed lit windows, `PixelFont` signage, awnings/stalls, pavement tile patterns/gravel/shadows, dead-zone density fills) | 1) Are there any noticeably empty Dead Zones remaining on screen?<br>2) Does the scene capture the reference's core palette and atmosphere (sunset, neon night, snow, etc.)? |
| **Pass 4 (Finish / 3+α)** | Complete `effects.js` (Zero-GC traffic, crowds, lighting, watercraft, weather) + NPC spawns/dialogues, then compare rendered browser screenshot against reference | 1) Are per-frame string/array/closure allocations strictly 0?<br>2) Placed side by side with the reference image, is the city immediately recognizable? (If not, iterate Passes 2–3 further) |
