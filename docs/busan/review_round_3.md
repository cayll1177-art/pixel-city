# Busan Pixel City — Round 3 Visual QA Review

**Reviewer:** Subagent 3 (QA Director, Visual Reviewer & Lead Art Director)  
**Target Standard:** 95%+ visual/structural fidelity against reference (`image_289bdb.jpg`)  
**Build Status:** `SYNTAX & RUNTIME: OK (busan)` — zero JS syntax or runtime errors.

---

## 1. Quantitative Metrics Progression (Round 1 → Round 2 → Round 3)

| Region | R1 → R2 → R3 Pixel Sim | R1 → R2 → R3 Layout Sim | R1 → R2 → R3 RGB Corr | R1 → R2 → R3 MAE |
| :--- | :---: | :---: | :---: | :---: |
| **OVERALL** | 84.38% → 84.86% → **85.95%** | 91.80% → 92.67% → **93.83%** | 81.01% → 85.04% → **89.01%** | 39.83 → 38.60 → **35.82** |
| **NW** | 89.42% → 89.14% → **89.19%** | 93.80% → 93.75% → **93.84%** | 90.52% → 91.05% → **92.07%** | 26.98 → 27.69 → **27.56** |
| **NE** | 88.38% → 88.29% → **89.33%** | 93.87% → 93.92% → **94.22%** | 90.04% → 89.40% → **91.16%** | 29.63 → 29.87 → **27.21** |
| **SW** | 76.03% → 78.76% → **80.39%** | 83.26% → 87.13% → **88.79%** | 32.02% → 43.48% → **44.09%** | 61.11 → 54.17 → **50.00** |
| **SE** | 83.69% → 83.27% → **84.89%** | 89.82% → 89.37% → **91.19%** | 64.13% → 62.73% → **71.01%** | 41.59 → 42.65 → **38.53** |

### Round 3 Fixes Verified
- **VERIFIED:** SE foreground trees (`[1120..1280, 635..720]`), organic blooming flowerbeds, pitched pyramidal blue Jagalchi canopies, and detailed street-food carts with red stools drove an **+8.28% RGB correlation jump** and **-4.12 MAE drop** in SE.
- **VERIFIED:** Gwangan Bridge right arched piers and lush wooded Dongbaekseom headland (`[720..960, 215..290]`), plus atmospheric blue-gray NE skyscrapers, pushed NE to **94.22% layout sim / 91.16% RGB corr**.
- **VERIFIED:** SW darkened corner shop, red-roofed foreground house, Gamcheon shaded side walls, and terrace greenery pushed SW MAE down by **-4.17** (down **-11.11** total since Round 1).
- **VERIFIED:** 2:1 human NPC proportions, right-span bridge car alignment, KTX livery, thicker airplane + centered banner, and white gliding seagulls are all clean improvements.

---

## 2. Honest Visual Similarity Estimate & Verdict

- **Honest Visual Similarity Estimate:** **~90–91%** (Now reads as a cohesive, rich, faithful pixel-art twin of the Busan reference, with only 4 small remaining visual blemishes separating it from a clean **95%+ PASS**.)
- **VERDICT:** **REVISE** (One ultra-focused final Round 4 polish pass.)

---

## 3. ULTRA-FOCUSED ROUND 4 DIRECTIVES FOR WORKER 1 (`worlds/busan/backdrop.js`)

1. **FIX SE CORNER BUILDING FLOATING RED AWNING & LIGHT DIRECTION (`[1150..1280, 500..665]`):**
   - The red storefront awning (`[1150..1215, 610..645]`) currently floats slightly detached from the left wall of the corner building. Anchor it flush against the storefront wall above the glass entrance doors (`#525D64`).
   - Match the reference lighting on this building: make the **left harbor-facing wall lighter** (`#C8D3DA`) with crisp dark-slate window bands (`#465D6B`), and keep the **right wall shaded** (`#7D92A0`).

2. **FEATHER THE SHARP TURQUOISE OCEAN SEAM ABOVE BREAKWATER (`[880..1015, 355..430]`):**
   - In `quad_se.png` top-center (`[880..985, 360..425]`), the shallow Haeundae turquoise polygon (`#65C8CC`) terminates in an abrupt diagonal straight line against the deeper harbor blue (`#3E9AB2`).
   - Curve and soften this boundary with 2 transitional teal bands (`#55B8C0` → `#48A8B8`) and subtle horizontal wave-foam dither strokes so the shallow water blends naturally into the bay.

3. **GROUND THE KTX STATION CANOPY WITH STEEL COLUMNS & VAULT SHADOW (`[0..135, 530..650]`):**
   - Add 3 dark steel vertical support columns (`#485460`) descending from the canopy rim onto the platform edge and darken the interior canopy underside (`#4A5866`) so the arched glass roof reads as grounded architecture rather than a floating white shell.

---

## 4. ULTRA-FOCUSED ROUND 4 DIRECTIVES FOR WORKER 2 (`worlds/busan/map-config.js`, `sprites.js`, `effects.js`)

1. **FIX LONE NPC STANDING ON BOTTOM-CENTER TILED ROOF (`worlds/busan/map-config.js`):**
   - In `quad_se.png` (`[745, 668]`), one NPC stands directly on top of the peak of the dark blue Korean tiled roof at the bottom center. Shift that NPC's spawn/waypoints ~18px up-left (`y <= 645`) onto the market street and add a collider covering the bottom-center tiled roof (`x: 690..860, y: 665..720`).

2. **PROMINENT FOREGROUND & NW BRIDGE SEAGULLS (`worlds/busan/effects.js`):**
   - Slightly scale up the iconic sweeping NW gull above Gwangan Bridge (`[290, 222]`, ~18–20px wingspan) and the two SE foreground gulls (`[1145, 505]` & `[1205, 488]`, ~16–20px wingspan) with graceful angled white wings (`#F8FBF9`), `#8FAAC0` undersides, and `#33414D` wingtips.

3. **EVENLY SPACE ALL 4 SKY CAPSULES ON THE VIADUCT (`worlds/busan/effects.js`):**
   - Adjust the initial phase/spacing of the 4 Haeundae Sky Capsules (`red #D94E41`, `green #6BB359`, `yellow #E8C44C`, `blue #4A7EC4`) so all 4 are clearly visible in a crisp diagonal train along `[1145..1245, 325..405]` at `t=0`.
