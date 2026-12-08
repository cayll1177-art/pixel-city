# Busan Pixel City — Round 1 Visual QA Review

**Reviewer:** Subagent 3 (QA Director, Visual Reviewer & Lead Art Director)  
**Target Standard:** 95%+ visual fidelity against reference (`image_289bdb.jpg`)  
**Build Status:** `SYNTAX & RUNTIME: OK (busan)` — zero JS syntax or runtime errors.

---

## 1. Quantitative Metrics (`tools/render_busan.py busan`)

| Region | Pixel Sim | Layout Sim | RGB Corr | MAE | Status |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **OVERALL** | **84.38%** | **91.80%** | **81.01%** | **39.83** | Below 95% target |
| **NW** (Sky, Oryukdo, Gwangan W, Yongdusan) | 89.42% | 93.80% | 90.52% | 26.98 | Needs texture & polish |
| **NE** (Gwangan E, LCT Skyline, Haeundae) | 88.38% | 93.87% | 90.04% | 29.63 | Structural bugs + grounding |
| **SW** (Gamcheon Village, KTX, Market Road) | **76.03%** | **83.26%** | **32.02%** | **61.11** | **Critical bottleneck** |
| **SE** (Jagalchi Market, Piers, Boats, Quay) | **83.69%** | **89.82%** | **64.13%** | **41.59** | **High-priority overhaul** |

---

## 2. Honest Visual Similarity Estimate & Verdict

- **Honest Visual Similarity Estimate:** **~70%** (Layout & macro landmark placement are strong at ~91%, but architectural density, shading, organic foliage, water shimmer, perspective on vessels, NPC styling, and several glaring geometric/clipping bugs keep overall visual fidelity well below the 95% bar.)
- **VERDICT:** **REVISE**

---

## 3. DIRECTIVES FOR WORKER 1 (`worlds/busan/backdrop.js`)

Execute these fixes in priority order (SW and SE drive the largest MAE reductions):

1. **FIX CRITICAL BLACK VOID & WATER BLEED IN SW (`[384..456, 653..719]` & `[435..465, 580..660]`):**
   - There is an unfilled pure-black triangular void (`1,901 px`, `#000000`) at `[384..456, 653..719]` and a vertical blue ocean sliver (`#2E86AB`) bleeding through Gamcheon at `[435..465, 580..660]`.
   - Extend the Gamcheon hillside terrain polygon cleanly to `y=720` (`#A29787` stone ground / `#5A8A51` hillside foliage) and seal the KTX retaining wall edge so zero background canvas or sea shows through.

2. **OVERHAUL GAMCHEON CULTURE VILLAGE DENSITY & SHADING (`[0..540, 270..720]` — SW MAE `61.11`):**
   - Current pastel houses look like sparse, unshaded boxes floating on a flat light-beige sheet (`#C2B9AC`) with crude gray stair strips.
   - Shift base ground/alley tone from `#C2B9AC` to `#A29787` and add soft cast drop-shadows (`#7A7268`) beneath every house and retaining wall.
   - Increase house density by ~35–40% across `[0..500, 310..685]` with tight terraced rows, stone retaining walls (`#8C8275` lit, `#736A5F` shade), stepped stairways with handrails (`#9A9082` treads, `#5E564E` risers), dark-warm outlines (`#3D3835`), and rooftop clutter (water tanks `#4A7D9B`, planters `#5A8A51`, AC units, laundry lines, skylights).
   - Replace the smooth bright-green hill blobs at `[0..180, 200..310]` (`#91B964`) with textured, multi-tone dithered hillside foliage (`#3A6336`, `#5A8A51`, `#79A85B`) and add small trees/hedges tucked between terraces.

3. **UPGRADE KTX STATION CANOPY, TRACKS & FOREGROUND TREES (`[0..410, 520..720]`):**
   - Add curved steel truss ribs, dark underside vault shading (`#3E4652`), and support columns to the KTX station canopy (`[0..130, 530..650]`).
   - Warm the track ballast from flat gray `#5F5C59` to textured gravel `#7B7066` with crisp sleepers (`#5A4D43`), overhead catenary poles/wires, concrete retaining wall along `[0..410, 620..720]`, and dense layered foliage at `[0..150, 640..720]` (`#4B7A43`, `#335A32`).

4. **FIX BROKEN GWANGAN BRIDGE RIGHT APPROACH & FLOATING PIERS (`[720..960, 215..285]`):**
   - The right bridge deck terminates abruptly in mid-air at `x=930`, and the piers at `[740..920, 245..280]` render as floating disconnected white trapezoids with hollow square artifacts (`[] []`).
   - Extend the deck smoothly behind the shoreline/trees (`[930..960, 226..238]`), replace the floating trapezoids with slender, grounded arched viaduct piers (`#DDE5EC` lit, `#95A7B8` shade) with subtle water reflection ripples at their bases, and add crisp cross-bracing to the left truss span (`[115..720, 200..275]`).

5. **GROUND THE NE SKYLINE & REFINE LCT TOWERS (`[940..1280, 40..460]`):**
   - Eliminate the ocean water gaps visible between skyscrapers at `[1050..1280, 250..370]` by filling the urban base plane with mid-rise podiums, streets, and lush green coastal park trees (`#55844C`).
   - Replace dotted-box window grids on the LCT towers (`[1040..1140, 45..240]`) with vertical glass curtain-wall fins (`#506E8D` base, `#7896B2` lit, `#38506B` shade) and add warm sunlit beige/tan shading (`#D9C5A7`, `#B89F80`) to the mid-rise towers.

6. **REFINE HAEUNDAE CRESCENT BEACH, SURF & BREAKWATER (`[880..1280, 260..530]`):**
   - Tone down beach sand from `#FAE6BE` to warm golden `#E5CB9D` with subtle grain, shaded beach umbrellas/towels, and a wooden boardwalk promenade (`#B8926A`) along `[1020..1200, 310..480]`.
   - Replace the flat cyan geometric surf bands (`#6BCFD2` at `[880..1050, 270..430]`) with organic scalloped turquoise water (`#57B9B9` → `#7FD1CC`) and natural frothy wave foam (`#E8F7F7`).
   - Detail the rocky breakwater (`[960..1160, 445..500]`) with stacked boulders (`#8C8A84`, `#66645F`, `#B0ACA3`), ground the small lighthouse firmly on its tip, and replace the flat green triangle at `[1130..1280, 430..530]` with coastal trees, railing, and beachfront detail.

7. **ENRICH SE JAGALCHI MARKET, FOOD STALLS, QUAY & CORNER BUILDING (`[560..1280, 380..720]` — SE MAE `41.59`):**
   - Warm the Jagalchi quay pavement from `#B7AEA4` to `#CFC5B2` with subtle stone paving grid lines and waterside bollards.
   - Add scalloped ridges, under-canopy shadows, seafood display counters (ice `#C8E4EC`, fish trays `#E07A5F` / `#4C8299`), and blue crates (`#3A7CA5`) under the blue tents (`[580..795, 495..615]`) and colorful market stalls (`[610..760, 445..500]`, `[1005..1115, 590..660]`).
   - Replace the two blank gray rectangles at `[790..920, 625..680]` with detailed street-food carts (griddles, steaming pots, red stools `#B84A39`), and replace the two flat green rectangles at `[835..935, 695..720]` & `[1070..1150, 695..720]` with lush multi-colored flowerbeds (`#4F8245`, `#E86F51`, `#F4C95D`, `#E78FB3`) bordered by stone curbs.
   - Upgrade the SE corner white building (`[1165..1280, 500..665]`) with proper isometric window shading (`#5E7E94`), storefront awning, and textured organic trees at `[1195..1280, 620..720]` (replacing the 3 smooth green circles).

8. **POLISH SKY, CLOUDS, ORYUKDO ISLANDS, YONGDUSAN PARK & WATER SHIMMER (`[0..1280, 0..580]`):**
   - Soften top sky blue from `#6EC0EA` to `#7DC8EF` and replace the purplish cloud shadow (`#9B95C1` at `[0..380, 110..175]`) with sunlit sky-blue shadow (`#A9CFE0` / `#8BB8CE`).
   - Add rocky cliffs (`#8C7F6D`, `#695E51`), foam rings, and textured pine silhouettes to the two Oryukdo islands (`[85..255, 110..175]`) instead of smooth domes.
   - Replace circular lollipop trees in Yongdusan Park (`[430..670, 260..395]`) with layered Korean pine silhouettes (`#3E6B3A`, `#5B8A4E`), add upturned eaves & *dancheong* trim to the octagonal pavilion (`[465..535, 295..360]`), and add subtle horizontal sunlit wave shimmer (`#79C9D8`, `#B9E8F0`) and wave troughs (`#3B8EA8`) across the bay.

---

## 4. DIRECTIVES FOR WORKER 2 (`worlds/busan/map-config.js`, `sprites.js`, `effects.js`)

1. **FIX NPC SPAWN/WALK CLIPPING ON ROOFS & BOATS (`worlds/busan/map-config.js`):**
   - `npc_road_8` (`[544, 644]`) stands on top of the SW tan building roof.
   - `npc_jag_12` (`[586, 636]`) and `npc_jag_8` (`[610, 654]`) overlap the green corner shop roof/awning.
   - `npc_pier_1` (`[916, 582]`), `npc_up_5` (`[744, 478]`), and `npc_up_6` (`[776, 474]`) clip onto moored boat hulls / water edges.
   - Tighten `walkableZones`, `colliders`, and `npcSpawns` waypoints so every NPC stays strictly on road asphalt, market aisles, and wooden pier planks. Slightly spread out the SW road crowd (`[520..590, 465..645]`) so pedestrians do not stack in a dense vertical line.

2. **UPGRADE NPC SPRITE SILHOUETTES & PALETTE (`worlds/busan/sprites.js` / `map-config.js`):**
   - Current NPCs read as tiny identical black-outlined dark rectangles, heavily inflating SW/SE visual error.
   - Soften outlines from `#000000` to warm charcoal `#3A3330`, diversify summer outfits (`#F0ECE4`, `#6BA3C7`, `#E07A68`, `#C9B596`, `#E8C468`), give cleaner head/body proportions, and add soft ground shadows (`rgba(40,35,30,0.22)`).

3. **REDRAW BOATS & SHIPS IN 3/4 ISOMETRIC PERSPECTIVE (`worlds/busan/sprites.js` & `effects.js`):**
   - The moored trawlers (`[740..865, 455..530]`, `[840..960, 520..610]`), container ship (`[685..770, 240..285]`), yacht (`[400..445, 295..315]`), and harbor tug (`[965..1015, 495..530]`) are currently flat side-profiles with heavy `#000000` outlines.
   - Redraw them in 3/4 angled perspective matching the scene camera, using dark-slate `#2E3B46` outlines, shaded off-white hulls (`#E6ECEF` / `#B4C2CC`), muted maritime navy (`#35536E`) & rust-red (`#B84B3E`) accents, visible deck/cabin details, and foamy V-wakes (`#DDF4F7`, `#8AD0DB`) trailing the moving tug, yacht, and container ship.

4. **UPGRADE SEAGULL SPRITES (`worlds/busan/effects.js`):**
   - Current seagulls (`[290, 225]`, `[980, 370]`, `[1080, 505]`, `[1195, 500]`) read as tiny black-outlined pixel bowties.
   - Replace with crisp 10–18px pixel-art coastal gulls in gliding/flapping poses (white wings `#F7FAF9`, gray-blue underside `#9BB4C2`, dark wingtips `#3B4752`), scaled larger in SE foreground (`[1040..1210, 480..540]`) and smaller near the horizon.

5. **POLISH AIRPLANE + "WELCOME TO BUSAN" BANNER (`worlds/busan/sprites.js` & `effects.js`):**
   - Refine the prop plane (`[310..365, 48..76]`) with angled high wings, spinning prop blur, warm-white body (`#F4F2EC`), coral stripe (`#D66A4A`), and belly shading (`#B5C2CC`).
   - Give the towed banner (`[385..548, 48..76]`) a softer outline (`#5A6570`), warm cream fill (`#F4F0E4`) with subtle cloth-wave shadow, and bolder, cleanly centered pixel lettering.

6. **REFINE KTX TRAIN, SKY CAPSULES & BRIDGE TRAFFIC (`worlds/busan/effects.js`):**
   - Add roof shading (`#DCE3EA` → `#A8B6C4`), metallic window strip (`#3A4E66`), headlights, and crisp `"KTX"` nose text on the KTX train (`[18..315, 585..705]`).
   - Enlarge the Sky Capsules (`[1155..1245, 290..395]`) by ~15% with rounded light-blue windows (`#A8D5E8`), roof highlights, and the 4-color sequence (`#D94E41` red, `#6BB359` green, `#E8C44C` yellow, `#4A7EC4` blue).
   - Align Gwangan Bridge vehicles on the right span (`[730..900, 225..245]`) so all cars sit cleanly on the upper roadway deck rather than clipping into the truss girders.
