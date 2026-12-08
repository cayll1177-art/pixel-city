# Busan Pixel City — Round 2 Visual QA Review

**Reviewer:** Subagent 3 (QA Director, Visual Reviewer & Lead Art Director)  
**Target Standard:** 95%+ visual fidelity against reference (`image_289bdb.jpg`)  
**Build Status:** `SYNTAX & RUNTIME: OK (busan)` — zero JS syntax or runtime errors.

---

## 1. Quantitative Metrics (`tools/render_busan.py busan`) & Delta from Round 1

| Region | R1 Pixel Sim | R2 Pixel Sim | Delta | R1 Layout | R2 Layout | R1 RGB Corr | R2 RGB Corr | R1 MAE | R2 MAE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **OVERALL** | 84.38% | **84.86%** | **+0.48%** | 91.80% | **92.67%** | 81.01% | **85.04%** | 39.83 | **38.60** |
| **NW** | 89.42% | **89.14%** | -0.28% | 93.80% | **93.75%** | 90.52% | **91.05%** | 26.98 | 27.69 |
| **NE** | 88.38% | **88.29%** | -0.09% | 93.87% | **93.92%** | 90.04% | **89.40%** | 29.63 | 29.87 |
| **SW** | 76.03% | **78.76%** | **+2.73%** | 83.26% | **87.13%** | 32.02% | **43.48%** | 61.11 | **54.17** |
| **SE** | 83.69% | **83.27%** | -0.42% | 89.82% | **89.37%** | 64.13% | **62.73%** | 41.59 | 42.65 |

### Round 1 Fixes Verified
- **FIXED:** SW black triangular void (`[384..456, 653..719]`) and blue ocean bleed (`[435..465, 580..660]`) are completely gone.
- **FIXED:** NE skyscraper ocean gaps (`[1050..1280, 250..370]`) are sealed; LCT curtain-wall fins look much sharper.
- **FIXED:** 3/4 isometric boats (trawlers, container ship, yacht, harbor tug) and 4-color Haeundae Sky Capsules are a major visual upgrade.
- **FIXED:** Gamcheon density & SW correlation jumped sharply (`+11.46%` RGB corr, `-6.94` MAE); cloud shadows no longer look purple; Haeundae boardwalk/breakwater/sand are much cleaner; `npc_road_8` rooftop clipping is resolved.

---

## 2. Honest Visual Similarity Estimate & Verdict

- **Honest Visual Similarity Estimate:** **~78%** (Noticeable leap from ~70% in Round 1. Macro layout is 92.7% accurate and major structural bugs in SW/NE are resolved, but **over-bright/under-shaded buildings in SE & SW**, **missing dark foreground foliage in SE (`[1120..1280, 640..720]`)**, **chunky right-span Gwangan piers & flat Dongbaekseom**, **flat blue Jagalchi tents**, and **peglike NPCs / tiny seagulls** still hold MAE at `38.60`.)
- **VERDICT:** **REVISE**

---

## 3. ROUND 3 DIRECTIVES FOR WORKER 1 (`worlds/busan/backdrop.js`)

Target the **exact top-MAE blocks** measured in Round 2 (in priority order):

1. **FIX SE CORNER BUILDING & FOREGROUND TREES (`[1120..1280, 500..720]` — Top MAE `75.6 / 70.7 / 68.9 / 64.2`):**
   - This single bottom-right corner is currently the #1 MAE drag in SE. The corner building (`[1165..1280, 500..665]`) is too bright white (`#C4CCD2` / `#FFFFFF`); re-shade it to cool blue-gray (`#8EA3AE` sunlit right wall, `#6A8086` shaded left wall, dark steel-blue window bands `#465D6B`, recessed storefront `#525D64`, crisp red sign `#C95248`).
   - Replace the bare light-beige pavement (`#CFC5B2`) and 3 smooth green circles at `[1120..1280, 635..720]` with **dense, lush dark-green foreground trees and foliage** (`#425A3A`, `#5B7E47`, `#2E472B`) extending across the bottom-right corner, plus a rich overflowing flowerbed (`[1050..1180, 660..720]`).

2. **DARKEN & DETAIL SW CORNER BUILDING + FOREGROUND GREENERY (`[400..640, 620..720]` — #1 Overall MAE `79.2`):**
   - The tan foreground shop at `[480..595, 625..720]` is far too bright (`#EFE1C2` vs reference `#978B72` average). Darken its sunlit wall to `#C4B395`, its shaded left face to `#8A7C66`, add rooftop parapet shadow (`#706452`), storefront awning/signage, and fill `[400..480, 640..720]` with the reference's shaded red-roofed house + lush dark-green shrubs (`#4C7540`, `#34562E`) instead of bright empty beige.

3. **ADD GAMCHEON SHADOW CONTRAST, EAVES & DARK GREENERY (`[0..540, 270..720]` — SW MAE `54.17`):**
   - Houses are now dense, but walls are still too uniformly bright/pastel (`MAE 58–65`). Give every house a **25–30% darker shaded side wall** (e.g., pink `#E8A8A8` → `#BD7E80`, cream `#E6D8BE` → `#B8A98E`, blue `#8EBBD4` → `#638EA8`), crisp dark-warm outlines (`#3D3835`), roof eaves overhangs, and darker stone stair risers/retaining walls (`#736A5F`).
   - Tuck dark-green bush/tree clusters (`#4B7A43`, `#335A32`) between terrace gaps across `[0..480, 320..650]` to break up the flat beige alley strips.

4. **FIX GWANGAN BRIDGE RIGHT PIERS & DONGBAEKSEOM ISLAND (`[720..960, 215..290]`):**
   - Replace the chunky solid-white trapezoidal piers at `[735..930, 240..280]` with **slender arched viaduct piers** (`#B4C4D0` lit, `#7E93A6` shade) that shrink smoothly with perspective and connect cleanly behind the skyline at `x=955..975`.
   - Build up Dongbaekseom island (`[785..945, 240..288]`) into a lush, rounded dark-green wooded headland (`#4C7D46`, `#6A9B55`, `#365C34`) with rocky brown shoreline (`#8C7B68`) and the small yellow pavilion nestled in the trees.

5. **TONE DOWN NE MID-RISE SKYSCRAPERS (`[1120..1280, 150..360]` — MAE `63.8`):**
   - Replace stark pure-white facades (`#E8EEF0` with harsh black stripes) with atmospheric sunlit blue-gray/warm-gray tones (`#A8B8C2` lit, `#6E8392` shaded side walls, subtle window grids `#566B7A`) matching the reference's soft coastal haze.

6. **UPGRADE JAGALCHI BLUE TENTS, FOOD CARTS & ORGANIC FLOWERBEDS (`[580..1160, 490..720]`):**
   - Raise the blue Jagalchi canopies (`[580..795, 495..615]`) into taller pitched pyramidal tents (`#52A6C4` sunlit roof facets, `#398BA7` mid, `#254E66` deep interior shadow) with visible fish/ice display tables beneath.
   - Replace the plain beige street-food boxes (`[785..925, 610..675]`) with detailed metal/wood carts (`#5B534B`), silver pots (`#C8D2D8`), and red stools (`#C44D3E`).
   - Replace the sharp green rectangular flowerbed rugs (`[830..940, 685..720]` & `[1065..1160, 685..720]`) with organic, irregular bushy foliage & colorful blooms (`#4F8245`, `#345B30`, `#E86F51`, `#F4C95D`, `#E78FB3`) spilling naturally over stone curbs.

---

## 4. ROUND 3 DIRECTIVES FOR WORKER 2 (`worlds/busan/map-config.js`, `sprites.js`, `effects.js`)

1. **REFINED HUMAN NPC PROPORTIONS (`worlds/busan/sprites.js` / `map-config.js`):**
   - Current NPCs still read as short square-headed dark-outlined pegs. Elongate silhouettes slightly to a natural 2:1 pixel-art human ratio (distinct rounded head + shoulders/shirt + trousers/legs, softer `#4A423D` outlines instead of heavy `#000000` head boxes).
   - Add 2–3 stationary anglers/diners along the lower wooden pier (`[890..1010, 565..615]`) and ensure no NPC clips the water edge or food-cart geometry.

2. **LARGER, GRACEFUL SEAGULL SPRITES (`worlds/busan/effects.js`):**
   - Current gulls (`[995, 505]`, `[1080, 505]`, `[1195, 498]`, `[290, 225]`) are too tiny and read as 3px black dashes.
   - Draw crisp `14–22px` gliding/flapping coastal seagulls in the SE foreground (`[1050..1210, 485..540]`) and NW sky (`[280..315, 210..235]`) with bright white wings (`#F8FBF9`), soft gray-blue undersides (`#8FAAC0`), and dark slate wingtips (`#33414D`).

3. **ALIGN GWANGAN BRIDGE RIGHT-SPAN CARS (`worlds/busan/effects.js`):**
   - Shift right-span bridge vehicles (`[730..930, 222..242]`) upward by `~6–8px` so every car rides cleanly **on top** of the upper roadway deck rather than overlapping the truss girders.

4. **POLISH AIRPLANE + BANNER & KTX LIVERY (`worlds/busan/sprites.js` & `effects.js`):**
   - Thicken the prop plane fuselage & high wing silhouette (`[305..370, 44..76]`) by ~20–25% for stronger readability against the sky, and center `"WELCOME TO BUSAN"` inside the banner with even `~8px` left/right padding.
   - Lighten the KTX blue livery slightly (`#3A64A0` instead of `#1C3B78`) and warm the silver body (`#D6DCE2` lit, `#8A99A8` shade) to match the reference train (`[18..315, 585..705]`).
