/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — backdrop-pass1.js (Full Object Detailing)
   Pass 1: Painterly Stepped 16-Bit Cumulus Sky, 100% Organic Leafy Mountain
   Massifs (NW, Mid Headland & NE Right Headland), Vertical Granite Cliff
   Strata with Overhanging Moss/Vines, Natural Sinuous Caustic Lagoon,
   Organic Dappled Coral Reef Bed, Craggy Emergent Boulder, Crescent Beach &
   Frothy Surf, AO Water Shadows & Wooden Pier Substructure
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.CityPasses = PixelCity.CityPasses || {};

  const PAL = {
    ink: '#3d322c',
    inkSoft: '#5e4532',

    // Tropical cerulean sky
    sky0: '#4fa8e2',
    sky1: '#5cb5ea',
    sky2: '#7ec9f0',
    sky3: '#aee0f7',
    skyHorizon: '#c9ecfa',

    // Painterly 16-bit cumulus clouds
    cloudLit: '#fcfef8',
    cloudMid: '#eef7fb',
    cloudSoft: '#dceef7',
    cloudShade: '#b8d8eb',
    cloudDeep: '#9ebfd6',

    // Distant islands & cool atmospheric mid-headland
    farIsland: '#6fa2a6',
    farIslandHi: '#8ab8ba',
    midRidgeDeep: '#385e4f',
    midRidgeDark: '#467361',
    midRidgeMid: '#5b8c76',
    midRidgeHi: '#77a68e',
    midRidgeRim: '#94bfaa',

    // Lush tropical jungle massif
    jungleCrevice: '#1f4226',
    jungleDeep: '#2c592e',
    jungleDark: '#38692e',
    jungleMid: '#4c8236',
    jungleLight: '#7ca640',
    jungleRim: '#9ec252',

    // Vertical granite cliff strata
    cliffCream: '#d6b98e',
    cliffHi: '#b8986e',
    cliffMid: '#967b5c',
    cliffShade: '#6e5c4c',
    cliffDeep: '#544438',

    // Faceted coastal boulders
    rockHi: '#c9b79f',
    rockMid: '#9c8870',
    rockShade: '#756452',
    rockDeep: '#52463a',

    // Ocean, turquoise lagoon & organic reef shelves
    sea0: '#469cc4',
    sea1: '#3e96bc',
    sea2: '#399eb8',
    sea3: '#38aeb3',
    sea4: '#4cc4be',
    sea5: '#5ad6cb',
    sea6: '#7ce2d8',
    reefMid: '#30aeb6',
    reefDeep: '#248f9c',
    reefShadow: '#1b6d7c',
    reefBase: '#175462',
    aoShadow1: '#185a6a',
    aoShadow2: '#144858',
    causticA: '#9ef2e8',
    causticB: '#d2faf5',
    seaGlint: '#d8f6f8',
    seaSparkle: '#ffffff',
    surfHi: '#f0fcfc',
    surfMid: '#d6f7f2',
    surfTeal: '#8be0d8',

    // Dense coral garden
    coralBrainYellow: '#d9bc5b',
    coralBrainSage: '#7fae6c',
    coralTableGold: '#e3c76b',
    coralPink: '#db6b74',
    coralOrange: '#e38f52',
    coralBlue: '#6ea2cc',
    coralCream: '#e8dbc0',

    // Crescent sandy beach
    sandLit: '#f4e5c0',
    sandMid: '#e8d4a6',
    sandWet: '#ccb482',

    // Pier timber
    woodHi: '#d4ae82',
    woodLight: '#c49566',
    woodMid: '#ad7e50',
    woodDark: '#94663d',
    woodDeep: '#5e4532'
  };

  function makeRng(seed) {
    let s = seed | 0;
    return function () {
      s = (s * 1664525 + 1013904223) | 0;
      return ((s >>> 0) / 4294967296);
    };
  }

  function fillPoly(ctx, pts, col, strokeCol) {
    if (!pts || pts.length < 3) return;
    if (col) ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function fillPixelEllipse(ctx, cx, cy, rx, ry) {
    const irx = Math.floor(rx);
    const iry = Math.floor(ry);
    if (irx <= 1 || iry <= 1) return;
    for (let dy = -iry; dy <= iry; dy += 2) {
      const ratio = dy / iry;
      const span = Math.floor(irx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 2);
    }
  }

  function drawDitherBand(ctx, yStart, height, col) {
    ctx.fillStyle = col;
    for (let y = yStart; y < yStart + height; y += 2) {
      const t = (y - yStart) / Math.max(1, height);
      for (let x = 0; x < 1280; x += 4) {
        const checker = ((x >> 2) + (y >> 1)) & 1;
        if (t > 0.65 || (t > 0.28 && checker === 0)) {
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }

  // Tightly layered organic pixel-art leafy crown cluster
  function drawLeafCluster(ctx, cx, cy, w, h, rng, cols) {
    const cCrev = cols[0], cDark = cols[1], cMid = cols[2], cLight = cols[3], cHi = cols[4];
    const rxBase = Math.max(5, w * 0.22);
    const ryBase = Math.max(4, h * 0.26);
    const puffs = 13;
    const pts = [];
    for (let i = 0; i < puffs; i++) {
      const ang = (i / puffs) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      const dist = (i < 4) ? rng() * 0.30 : 0.34 + rng() * 0.52;
      pts.push([
        cx + Math.cos(ang) * w * 0.44 * dist,
        cy + Math.sin(ang) * h * 0.42 * dist,
        rxBase * (0.58 + rng() * 0.58),
        ryBase * (0.55 + rng() * 0.54)
      ]);
    }
    ctx.fillStyle = cCrev;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] + 2, pts[i][1] + 3, pts[i][2] * 1.06, pts[i][3] * 0.96);
    }
    ctx.fillStyle = cDark;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] + 1, pts[i][1] + 1, pts[i][2], pts[i][3] * 0.92);
    }
    ctx.fillStyle = cMid;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] - 1, pts[i][1] - 1, pts[i][2] * 0.86, pts[i][3] * 0.80);
    }
    ctx.fillStyle = cLight;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1] <= cy + h * 0.14) {
        fillPixelEllipse(ctx, pts[i][0] - 2, pts[i][1] - 3, pts[i][2] * 0.58, pts[i][3] * 0.52);
      }
    }
    ctx.fillStyle = cHi;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1] <= cy - h * 0.02 && rng() > 0.35) {
        fillPixelEllipse(ctx, pts[i][0] - 3, pts[i][1] - 4, pts[i][2] * 0.34, pts[i][3] * 0.30);
      }
    }
  }

  // Craggy multi-faceted rock boulder with cracks, mossy crevices & optional sea-spray foam
  function drawCraggyBoulder(ctx, cx, cy, rx, ry, opts) {
    const o = opts || {};
    if (o.foam) {
      ctx.fillStyle = PAL.surfTeal;
      fillPixelEllipse(ctx, cx, cy + ry * 0.62, rx * 1.18, Math.max(4, ry * 0.34));
      ctx.fillStyle = PAL.surfHi;
      ctx.fillRect(Math.round(cx - rx * 0.95), Math.round(cy + ry * 0.58), Math.round(rx * 0.72), 2);
      ctx.fillRect(Math.round(cx + rx * 0.15), Math.round(cy + ry * 0.65), Math.round(rx * 0.75), 2);
    }
    const pts = [
      [cx - rx, cy + ry * 0.36],
      [cx - rx * 0.86, cy - ry * 0.32],
      [cx - rx * 0.44, cy - ry * 0.84],
      [cx - rx * 0.04, cy - ry * 0.98],
      [cx + rx * 0.42, cy - ry * 0.78],
      [cx + rx * 0.86, cy - ry * 0.26],
      [cx + rx, cy + ry * 0.42],
      [cx + rx * 0.54, cy + ry * 0.86],
      [cx - rx * 0.52, cy + ry * 0.84]
    ];
    fillPoly(ctx, pts, PAL.rockShade, PAL.ink);

    // Sunlit upper-left warm stone plane
    fillPoly(ctx, [
      [cx - rx * 0.86, cy - ry * 0.32],
      [cx - rx * 0.44, cy - ry * 0.84],
      [cx - rx * 0.04, cy - ry * 0.98],
      [cx + rx * 0.18, cy - ry * 0.42],
      [cx - rx * 0.18, cy + ry * 0.14],
      [cx - rx * 0.72, cy + ry * 0.24]
    ], PAL.rockMid);

    // Bright upper-left highlight ridge
    fillPoly(ctx, [
      [cx - rx * 0.72, cy - ry * 0.28],
      [cx - rx * 0.40, cy - ry * 0.78],
      [cx - rx * 0.06, cy - ry * 0.90],
      [cx + rx * 0.04, cy - ry * 0.48],
      [cx - rx * 0.34, cy - ry * 0.18]
    ], PAL.rockHi);

    // Deep shaded right-side crag plane
    fillPoly(ctx, [
      [cx + rx * 0.18, cy - ry * 0.42],
      [cx + rx * 0.42, cy - ry * 0.78],
      [cx + rx * 0.86, cy - ry * 0.26],
      [cx + rx, cy + ry * 0.42],
      [cx + rx * 0.54, cy + ry * 0.86],
      [cx + rx * 0.02, cy + ry * 0.36]
    ], PAL.rockDeep);

    // Jagged dark rock fissures
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.14, cy - ry * 0.62);
    ctx.lineTo(cx + rx * 0.08, cy - ry * 0.08);
    ctx.lineTo(cx - rx * 0.06, cy + ry * 0.52);
    ctx.moveTo(cx + rx * 0.08, cy - ry * 0.08);
    ctx.lineTo(cx + rx * 0.48, cy + ry * 0.18);
    ctx.stroke();

    // Subtle organic mossy crevices (never a flat green rectangle)
    if (o.mossy) {
      ctx.fillStyle = PAL.jungleDark;
      fillPixelEllipse(ctx, cx - rx * 0.22, cy - ry * 0.64, rx * 0.26, ry * 0.18);
      fillPixelEllipse(ctx, cx + rx * 0.12, cy - ry * 0.54, rx * 0.20, ry * 0.14);
      ctx.fillStyle = PAL.jungleLight;
      fillPixelEllipse(ctx, cx - rx * 0.28, cy - ry * 0.68, rx * 0.14, ry * 0.10);
    }
  }

  // =========================================================================
  // 1. PAINTERLY 16-BIT TROPICAL SKY & FINE-PUFFED CUMULUS CLOUDS
  // =========================================================================
  function drawSkyAndClouds(ctx) {
    const rng = makeRng(11882);
    const bands = [
      { y: 0,   h: 48, col: PAL.sky0 },
      { y: 48,  h: 46, col: PAL.sky1 },
      { y: 94,  h: 52, col: PAL.sky2 },
      { y: 146, h: 36, col: PAL.sky3 },
      { y: 182, h: 16, col: PAL.skyHorizon }
    ];
    for (let i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i].col;
      ctx.fillRect(0, bands[i].y, 1280, bands[i].h);
    }
    drawDitherBand(ctx, 42, 12, PAL.sky1);
    drawDitherBand(ctx, 88, 12, PAL.sky2);
    drawDitherBand(ctx, 140, 12, PAL.sky3);
    drawDitherBand(ctx, 176, 10, PAL.skyHorizon);

    // Finer stepped pixel-art cumulus cloud builder with organic perimeter sub-puffs
    function drawCumulusFormation(lobes, baseY) {
      // Expand each main lobe with smaller stepped rim puffs so no big smooth semicircles remain
      const expanded = [];
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        expanded.push(l);
        // Add 3 smaller perimeter puffs around top/sides of each lobe
        expanded.push([l[0] - l[2] * 0.55, l[1] - l[3] * 0.22, l[2] * 0.52, l[3] * 0.54]);
        expanded.push([l[0] + l[2] * 0.52, l[1] - l[3] * 0.16, l[2] * 0.48, l[3] * 0.50]);
        expanded.push([l[0] + (rng() - 0.5) * l[2] * 0.4, l[1] - l[3] * 0.56, l[2] * 0.46, l[3] * 0.46]);
      }

      // 1) Soft powder-blue deep base
      ctx.fillStyle = PAL.cloudDeep;
      for (let i = 0; i < expanded.length; i++) {
        const p = expanded[i];
        const cy = Math.min(baseY - 4, p[1] + 6);
        fillPixelEllipse(ctx, p[0] + 3, cy, p[2] * 1.02, Math.max(4, Math.min(p[3] * 0.84, baseY - cy + 2)));
      }
      // 2) Powder-blue mid-shadow
      ctx.fillStyle = PAL.cloudShade;
      for (let i = 0; i < expanded.length; i++) {
        const p = expanded[i];
        const cy = Math.min(baseY - 6, p[1] + 3);
        fillPixelEllipse(ctx, p[0] + 2, cy, p[2] * 0.98, Math.max(4, Math.min(p[3] * 0.86, baseY - cy + 2)));
      }
      // 3) Soft cool-white mid-tone (#dceef7)
      ctx.fillStyle = PAL.cloudSoft;
      for (let i = 0; i < expanded.length; i++) {
        const p = expanded[i];
        fillPixelEllipse(ctx, p[0], Math.min(baseY - 8, p[1] + 1), p[2] * 0.94, p[3] * 0.84);
      }
      // 4) Warm white cloud body
      ctx.fillStyle = PAL.cloudMid;
      for (let i = 0; i < expanded.length; i++) {
        const p = expanded[i];
        fillPixelEllipse(ctx, p[0] - 1, Math.min(baseY - 10, p[1] - 1), p[2] * 0.86, p[3] * 0.78);
      }
      // 5) Bright sunlit upper-left crests
      ctx.fillStyle = PAL.cloudLit;
      for (let i = 0; i < expanded.length; i++) {
        const p = expanded[i];
        fillPixelEllipse(ctx, p[0] - p[2] * 0.16, Math.min(baseY - 12, p[1] - p[3] * 0.22), p[2] * 0.62, p[3] * 0.52);
      }
    }

    // Horizon cloud bank (x: 640..1040, y: 112..192)
    drawCumulusFormation([
      [664, 174, 28, 13], [704, 166, 34, 17], [752, 170, 30, 15],
      [804, 160, 36, 19], [858, 150, 40, 24], [914, 142, 44, 28],
      [968, 156, 40, 22], [1018, 166, 34, 18], [892, 126, 24, 16], [938, 120, 22, 15]
    ], 192);

    // Left stepped cumulus cluster — keeps top-left corner (x: 0..170, y: 0..48) clear azure
    drawCumulusFormation([
      [26, 86, 32, 20], [74, 72, 38, 24], [126, 62, 40, 26],
      [196, 34, 44, 28], [252, 18, 48, 30], [308, 24, 42, 28],
      [352, 48, 38, 22], [392, 74, 30, 16],
      [224, 62, 52, 24], [286, 68, 50, 24], [164, 82, 46, 22]
    ], 112);

    // Mid-left cumulus behind ridge (x: 428..640)
    drawCumulusFormation([
      [448, 108, 32, 22], [486, 76, 38, 28], [524, 108, 32, 22],
      [564, 132, 28, 16], [608, 130, 26, 16], [642, 148, 22, 13]
    ], 162);

    // High airy wisp (x: 736..896, y: 44..88)
    drawCumulusFormation([
      [758, 76, 24, 8], [794, 68, 30, 11], [830, 60, 28, 13],
      [866, 72, 24, 9], [890, 78, 16, 6]
    ], 86);

    // Right towering cumulus (x: 1000..1280, y: 40..192) — organic painterly base, NO hard rectangle!
    drawCumulusFormation([
      [1028, 136, 30, 20], [1062, 108, 34, 24], [1086, 68, 32, 26],
      [1116, 84, 36, 26], [1142, 112, 32, 22], [1096, 122, 44, 28],
      [1168, 128, 38, 24], [1214, 112, 34, 20], [1248, 126, 34, 22],
      [1274, 144, 28, 18], [1052, 156, 46, 20], [1118, 158, 52, 22],
      [1192, 160, 48, 20], [1246, 162, 40, 18]
    ], 192);

    // Horizon glow strip
    ctx.fillStyle = PAL.skyHorizon;
    ctx.fillRect(0, 188, 1280, 10);
  }

  // =========================================================================
  // 2. DISTANT ISLANDS, 100% ORGANIC LEAFY MOUNTAINS & VERTICAL GRANITE CLIFF
  // =========================================================================
  function drawDistantPalm(ctx, bx, by, cx, cy, s, darkCol, midCol, hiCol) {
    // Curved trunk
    ctx.strokeStyle = darkCol;
    ctx.lineWidth = Math.max(1.8, 2.4 * s);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo((bx + cx) * 0.5 - 3 * s, (by + cy) * 0.5, cx, cy);
    ctx.stroke();

    // 7 natural curved drooping palm fronds
    const angs = [-2.7, -2.15, -1.55, -0.9, -0.25, 0.35, 0.88];
    for (let i = 0; i < angs.length; i++) {
      const a = angs[i];
      const len = (12 + (i % 3) * 2) * s;
      const mx = cx + Math.cos(a) * len * 0.56;
      const my = cy + Math.sin(a) * len * 0.38 - 2.5 * s;
      const tx = cx + Math.cos(a) * len;
      const ty = cy + Math.sin(a) * len * 0.52 + 5 * s;
      ctx.strokeStyle = darkCol;
      ctx.lineWidth = Math.max(1.8, 2.4 * s);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
      ctx.strokeStyle = i < 4 ? hiCol : midCol;
      ctx.lineWidth = Math.max(1.0, 1.4 * s);
      ctx.beginPath(); ctx.moveTo(cx, cy - 1); ctx.quadraticCurveTo(mx, my - 1, tx, ty - 1); ctx.stroke();
    }
  }

  function drawMountainsAndIslands(ctx) {
    const rng = makeRng(202608);

    // Far-right misty island silhouette (x: 1005..1160, y: 168..203)
    fillPoly(ctx, [
      [996, 200], [1028, 188], [1066, 174], [1100, 168],
      [1132, 176], [1166, 192], [1182, 200]
    ], PAL.farIsland);
    fillPoly(ctx, [
      [1048, 182], [1084, 171], [1106, 170], [1124, 179], [1082, 184]
    ], PAL.farIslandHi);

    // --- A. MID-DISTANCE RIDGE (x: 280..550, y: 100..225) — 100% organic leafy silhouette ---
    const coolCols = [PAL.midRidgeDeep, PAL.midRidgeDark, PAL.midRidgeMid, PAL.midRidgeHi, PAL.midRidgeRim];
    // Interior core (kept recessed inside the leafy edge so no bare smooth edge ever shows!)
    fillPoly(ctx, [
      [285, 224], [322, 148], [406, 114], [490, 136], [546, 222]
    ], PAL.midRidgeDeep);
    // Blanket entire mid-ridge & crest silhouette with overlapping leafy crowns
    const midRidgePts = [
      [318, 152], [352, 130], [386, 114], [414, 108], [446, 114], [478, 128], [512, 144],
      [304, 182], [344, 164], [382, 148], [420, 142], [458, 150], [496, 166], [528, 182],
      [326, 204], [368, 190], [412, 182], [456, 188], [498, 202]
    ];
    for (let i = 0; i < midRidgePts.length; i++) {
      drawLeafCluster(ctx, midRidgePts[i][0], midRidgePts[i][1], 48, 30, rng, coolCols);
    }

    // --- B. PROJECTING ROCKY HEADLAND (x: 476..690, y: 135..225) ---
    fillPoly(ctx, [
      [486, 224], [514, 158], [592, 144], [654, 174], [682, 224]
    ], PAL.midRidgeDeep);
    // Craggy vertical granite strata on headland cliff (x: 576..640, y: 162..220)
    fillPoly(ctx, [
      [576, 220], [584, 172], [608, 162], [630, 176], [640, 220]
    ], PAL.cliffMid);
    fillPoly(ctx, [[584, 218], [590, 172], [604, 166], [602, 218]], PAL.cliffCream);
    fillPoly(ctx, [[606, 218], [608, 168], [618, 172], [616, 218]], PAL.cliffHi);
    fillPoly(ctx, [[618, 220], [620, 174], [632, 178], [638, 220]], PAL.cliffShade);
    ctx.strokeStyle = PAL.cliffDeep;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(594, 170); ctx.lineTo(591, 214);
    ctx.moveTo(606, 168); ctx.lineTo(604, 216);
    ctx.moveTo(620, 174); ctx.lineTo(624, 216);
    ctx.stroke();

    // Organic leafy crown blanket covering headland ridge & flanks
    const headlandPts = [
      [510, 164], [546, 148], [582, 144], [618, 150], [648, 166], [668, 192],
      [502, 194], [538, 182], [566, 188], [656, 206]
    ];
    for (let i = 0; i < headlandPts.length; i++) {
      drawLeafCluster(ctx, headlandPts[i][0], headlandPts[i][1], 42, 26, rng, coolCols);
    }

    // Tiny sandy cove strip at base of headland (x: 472..558, y: 222..232)
    fillPoly(ctx, [
      [468, 224], [516, 220], [562, 224], [550, 231], [480, 232]
    ], PAL.sandLit);
    fillPoly(ctx, [
      [482, 229], [554, 228], [550, 232], [480, 233]
    ], PAL.sandWet);

    // --- C. STEEP NW JUNGLE MASSIF (x: 0..478, y: 45..265) — 100% organic leafy silhouette! ---
    const nwCols = [PAL.jungleCrevice, PAL.jungleDark, PAL.jungleMid, PAL.jungleLight, PAL.jungleRim];
    // Recessed interior core so ZERO smooth bare dark-green triangle edges show at the silhouette
    fillPoly(ctx, [
      [0, 270], [0, 122], [62, 102], [148, 62], [218, 72],
      [272, 138], [358, 184], [442, 234], [412, 260], [260, 268]
    ], PAL.jungleCrevice);

    // Rugged vertical granite cliff strata (x: 154..258, y: 95..198) — ZERO dark square!
    fillPoly(ctx, [
      [154, 196], [160, 122], [186, 98], [224, 102], [250, 130], [258, 196]
    ], PAL.cliffMid);
    // Vertical stepped sunlit ochre-cream granite columns
    fillPoly(ctx, [[162, 190], [166, 122], [182, 106], [186, 144], [178, 192]], PAL.cliffCream);
    fillPoly(ctx, [[188, 192], [192, 106], [206, 108], [204, 152], [198, 192]], PAL.cliffHi);
    fillPoly(ctx, [[214, 190], [218, 112], [234, 118], [230, 160], [224, 192]], PAL.cliffCream);
    fillPoly(ctx, [[236, 194], [240, 126], [252, 138], [256, 194]], PAL.cliffShade);
    // Deep vertical jagged granite fissures & shadow overhangs
    fillPoly(ctx, [[180, 188], [184, 112], [192, 116], [188, 190]], PAL.cliffShade);
    fillPoly(ctx, [[204, 190], [208, 112], [216, 116], [212, 192]], PAL.cliffDeep);
    fillPoly(ctx, [[230, 192], [234, 124], [240, 130], [238, 192]], PAL.cliffDeep);
    // Stepped horizontal rock ledges & shadow overhangs
    ctx.fillStyle = PAL.cliffDeep;
    ctx.fillRect(166, 138, 16, 3);
    ctx.fillRect(190, 148, 16, 3);
    ctx.fillRect(216, 144, 16, 3);
    ctx.fillRect(172, 168, 22, 3);
    ctx.fillRect(210, 172, 20, 3);
    ctx.fillStyle = PAL.cliffCream;
    ctx.fillRect(166, 136, 14, 2);
    ctx.fillRect(216, 142, 14, 2);
    // Crisp jagged vertical crack lines
    ctx.strokeStyle = PAL.cliffDeep;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(174, 114); ctx.lineTo(170, 146); ctx.lineTo(175, 184);
    ctx.moveTo(198, 110); ctx.lineTo(202, 144); ctx.lineTo(196, 186);
    ctx.moveTo(224, 118); ctx.lineTo(220, 154); ctx.lineTo(226, 188);
    ctx.stroke();

    // Dense organic treetop canopy blanketing EVERY inch of NW mountain silhouette & flanks
    const nwCanopy = [
      // Upper ridge silhouette crowns (eliminate any smooth edge!)
      [118, 62, 54, 34], [156, 54, 58, 36], [196, 58, 56, 34], [228, 76, 48, 30],
      [82, 82, 56, 36], [42, 108, 58, 38], [10, 124, 48, 34],
      [252, 104, 46, 30], [278, 132, 50, 32], [314, 152, 52, 34],
      [354, 172, 54, 34], [394, 192, 52, 32], [434, 212, 48, 30], [462, 228, 38, 24],
      // Cascading overhanging moss & jungle clusters hugging cliff top & sides
      [164, 98, 34, 22], [190, 94, 38, 24], [216, 100, 34, 22], [240, 116, 30, 20],
      [150, 128, 34, 24], [148, 162, 36, 26], [258, 152, 36, 24], [262, 184, 40, 26],
      // Dense mid & lower hillside canopy
      [124, 92, 54, 34], [92, 116, 58, 36], [44, 148, 62, 38], [98, 154, 60, 38],
      [22, 188, 64, 40], [82, 192, 62, 38], [142, 200, 58, 36], [202, 198, 58, 36],
      [304, 188, 56, 34], [356, 206, 54, 34], [404, 222, 50, 30]
    ];
    for (let i = 0; i < nwCanopy.length; i++) {
      const z = nwCanopy[i];
      drawLeafCluster(ctx, z[0], z[1], z[2], z[3], rng, nwCols);
    }
    // Subtle natural palms emerging from the mid-slope ridge
    drawDistantPalm(ctx, 364, 196, 372, 164, 0.9, PAL.jungleCrevice, PAL.jungleMid, PAL.jungleRim);
    drawDistantPalm(ctx, 412, 216, 422, 188, 0.85, PAL.jungleCrevice, PAL.jungleMid, PAL.jungleRim);

    // --- D. NE RIGHT JUNGLE HEADLAND (x: 1096..1280, y: 145..235) — 100% blanketed to top ridge! ---
    // Recessed interior base only
    fillPoly(ctx, [
      [1106, 228], [1148, 196], [1228, 164], [1280, 166], [1280, 230]
    ], PAL.jungleCrevice);
    // Fuller natural curved-frond palms rising from the right headland ridge
    drawDistantPalm(ctx, 1144, 196, 1136, 162, 1.15, PAL.jungleCrevice, PAL.jungleMid, PAL.jungleRim);
    drawDistantPalm(ctx, 1188, 178, 1196, 146, 1.20, PAL.jungleCrevice, PAL.jungleMid, PAL.jungleRim);
    drawDistantPalm(ctx, 1236, 166, 1228, 138, 1.10, PAL.jungleCrevice, PAL.jungleMid, PAL.jungleRim);
    // Dense overlapping treetop crowns covering the ENTIRE right headland all the way to the top ridge
    const rightCanopy = [
      [1122, 206, 42, 26], [1152, 186, 46, 28], [1186, 170, 48, 30],
      [1224, 158, 50, 30], [1262, 156, 48, 30],
      [1144, 214, 46, 26], [1182, 202, 50, 28], [1222, 192, 52, 30],
      [1264, 190, 50, 30], [1214, 216, 48, 26], [1258, 216, 48, 26]
    ];
    for (let i = 0; i < rightCanopy.length; i++) {
      const rc = rightCanopy[i];
      drawLeafCluster(ctx, rc[0], rc[1], rc[2], rc[3], rng, nwCols);
    }

    // Coastal multi-faceted boulders with white sea-spray foam on right headland waterline
    const rightRocks = [
      [1124, 224, 16, 9], [1156, 226, 22, 11], [1196, 224, 26, 12],
      [1238, 226, 24, 11], [1268, 225, 18, 10]
    ];
    for (let i = 0; i < rightRocks.length; i++) {
      drawCraggyBoulder(ctx, rightRocks[i][0], rightRocks[i][1], rightRocks[i][2], rightRocks[i][3], { foam: true, mossy: i % 2 === 0 });
    }

    // Coastal multi-faceted boulders on left bay shore (x: 340..505, y: 225..262) & headland base
    const leftRocks = [
      [352, 250, 22, 13], [386, 246, 28, 16], [422, 238, 30, 17],
      [458, 246, 24, 13], [488, 248, 18, 10], [524, 246, 16, 9],
      [584, 220, 20, 8], [622, 220, 24, 9], [662, 219, 18, 8]
    ];
    for (let i = 0; i < leftRocks.length; i++) {
      drawCraggyBoulder(ctx, leftRocks[i][0], leftRocks[i][1], leftRocks[i][2], leftRocks[i][3], { foam: true, mossy: i < 4 });
    }
  }

  // =========================================================================
  // 3. OCEAN, NATURAL SINUOUS CAUSTIC LAGOON & ORGANIC DAPPLED CORAL REEF
  // =========================================================================
  function drawOceanAndReef(ctx) {
    const rng = makeRng(99041);

    // Horizon-to-foreground azure -> turquoise lagoon gradient bands
    const seaBands = [
      { y: 196, h: 28, col: PAL.sea0 },
      { y: 224, h: 36, col: PAL.sea1 },
      { y: 260, h: 44, col: PAL.sea2 },
      { y: 304, h: 66, col: PAL.sea3 },
      { y: 370, h: 108, col: PAL.sea4 },
      { y: 478, h: 120, col: PAL.sea5 },
      { y: 598, h: 122, col: PAL.sea4 }
    ];
    for (let i = 0; i < seaBands.length; i++) {
      ctx.fillStyle = seaBands[i].col;
      ctx.fillRect(0, seaBands[i].y, 1280, seaBands[i].h);
    }
    drawDitherBand(ctx, 218, 12, PAL.sea1);
    drawDitherBand(ctx, 254, 12, PAL.sea2);
    drawDitherBand(ctx, 298, 14, PAL.sea3);
    drawDitherBand(ctx, 362, 16, PAL.sea4);
    drawDitherBand(ctx, 470, 18, PAL.sea5);

    // Bright shallow turquoise reef shelf along far-right island shore
    fillPoly(ctx, [
      [1082, 226], [1142, 222], [1280, 224], [1280, 248],
      [1192, 252], [1114, 244]
    ], '#4cd0c8');
    ctx.fillStyle = PAL.surfMid;
    ctx.fillRect(1108, 232, 46, 2);
    ctx.fillRect(1168, 234, 62, 2);
    ctx.fillRect(1240, 233, 38, 2);

    // Smooth beach-to-lagoon shallow turquoise wash
    ctx.save();
    ctx.globalAlpha = 0.48;
    fillPoly(ctx, [
      [148, 340], [340, 330], [560, 355], [645, 435], [690, 540],
      [620, 665], [470, 715], [130, 715], [65, 595], [140, 460]
    ], PAL.sea5);
    ctx.globalAlpha = 0.34;
    fillPoly(ctx, [
      [175, 365], [310, 362], [475, 405], [535, 495], [465, 575],
      [270, 565], [135, 520]
    ], PAL.sea6);
    ctx.restore();

    // Deeper blue-teal open bay channel on far right
    ctx.save();
    ctx.globalAlpha = 0.42;
    fillPoly(ctx, [
      [880, 200], [1280, 200], [1280, 450], [1080, 430], [920, 320]
    ], PAL.sea1);
    ctx.restore();

    // Gentle organic depth mottling in SW lagoon (wide horizontal soft strips, ZERO bullseyes or hexagons!)
    ctx.save();
    for (let i = 0; i < 110; i++) {
      const mx = 145 + rng() * 545;
      const my = 385 + rng() * 315;
      const mw = 28 + rng() * 58;
      const mh = 6 + rng() * 14;
      ctx.globalAlpha = 0.10 + rng() * 0.10;
      ctx.fillStyle = (my > 540 || rng() > 0.52) ? PAL.reefDeep : PAL.reefMid;
      fillPixelEllipse(ctx, mx, my, mw, mh);
    }
    // Fine stippled sandy seabed flecks
    ctx.globalAlpha = 0.22;
    for (let i = 0; i < 180; i++) {
      const sx = 155 + rng() * 525;
      const sy = 395 + rng() * 310;
      ctx.fillStyle = rng() > 0.48 ? PAL.reefShadow : PAL.sea6;
      ctx.fillRect(Math.round(sx), Math.round(sy), 6 + Math.floor(rng() * 12), 2);
    }
    ctx.restore();

    // Natural sinuous sunlit caustic ribbons across shallow turquoise lagoon (x: 150..720, y: 360..715)
    ctx.save();
    for (let band = 0; band < 13; band++) {
      const yBase = 374 + band * 26;
      ctx.strokeStyle = (band % 2 === 0) ? PAL.causticA : PAL.causticB;
      ctx.globalAlpha = 0.28 + (band % 3) * 0.05;
      ctx.lineWidth = 1.5;
      let x = 152 + (band % 3) * 24;
      ctx.beginPath();
      ctx.moveTo(x, yBase);
      while (x < 706) {
        const step = 36 + rng() * 28;
        const dy1 = Math.sin(x * 0.045 + band * 1.3) * 7;
        const dy2 = Math.cos((x + step) * 0.038 + band) * 6;
        ctx.quadraticCurveTo(x + step * 0.5, yBase + dy1, x + step, yBase + dy2);
        x += step;
      }
      ctx.stroke();

      // Delicate branching secondary caustic filament
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 1;
      for (let k = 0; k < 5; k++) {
        const bx = 180 + k * 96 + (rng() - 0.5) * 32;
        ctx.beginPath();
        ctx.moveTo(bx, yBase);
        ctx.quadraticCurveTo(bx + 16, yBase + 10, bx + 28, yBase + 22);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Sunlit sparkle path on water right of the lighthouse (x: 920..1085, y: 204..340)
    for (let i = 0; i < 95; i++) {
      const sy = 202 + rng() * 136;
      const spread = 24 + (sy - 202) * 0.45;
      const sx = 988 + (rng() - 0.5) * spread * 2;
      ctx.fillStyle = rng() > 0.35 ? PAL.seaGlint : PAL.seaSparkle;
      ctx.fillRect(Math.round(sx), Math.round(sy), rng() > 0.6 ? 4 : 2, 2);
    }

    // Gentle horizontal wave ripples across open water
    for (let i = 0; i < 210; i++) {
      const wx = 120 + rng() * 1140;
      const wy = 204 + rng() * 490;
      const len = 8 + Math.floor(rng() * 18);
      ctx.fillStyle = wy < 310 ? 'rgba(205, 242, 248, 0.32)' : 'rgba(224, 250, 248, 0.24)';
      ctx.fillRect(Math.round(wx), Math.round(wy), len, 2);
      if (rng() > 0.55) {
        ctx.fillStyle = 'rgba(32, 112, 128, 0.18)';
        ctx.fillRect(Math.round(wx + 2), Math.round(wy + 2), Math.max(4, len - 4), 2);
      }
    }

    // Craggy multi-faceted emergent boulder at (440, 585) with curved white water-line ripples
    ctx.save();
    ctx.globalAlpha = 0.38;
    ctx.fillStyle = PAL.reefBase;
    fillPixelEllipse(ctx, 442, 600, 44, 14);
    ctx.restore();
    // Curved organic water ripples ringing the boulder
    ctx.strokeStyle = PAL.surfTeal;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(441, 598, 42, 13, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.strokeStyle = PAL.surfHi;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(441, 596, 38, 11, 0, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(240, 252, 252, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(441, 603, 48, 15, 0, 0.45, Math.PI - 0.45);
    ctx.stroke();
    drawCraggyBoulder(ctx, 440, 583, 33, 21, { mossy: true, foam: false });

    // Organic dappled foreground coral reef garden (x: 150..590, y: 540..720) — ZERO straight polygon border!
    drawCoralGarden(ctx, rng);
  }

  function drawCoralGarden(ctx, rng) {
    // Organic irregular dappled reef floor made of soft overlapping submerged depth pools (NO sharp border!)
    ctx.save();
    const floorPools = [
      [215, 646, 68, 28], [304, 634, 76, 30], [398, 650, 74, 30], [492, 648, 66, 26],
      [252, 688, 86, 34], [362, 694, 92, 34], [472, 692, 82, 32], [546, 672, 54, 24]
    ];
    for (let i = 0; i < floorPools.length; i++) {
      const fp = floorPools[i];
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = PAL.reefShadow;
      fillPixelEllipse(ctx, fp[0], fp[1], fp[2] * 1.18, fp[3] * 1.18);
      ctx.globalAlpha = 0.30;
      ctx.fillStyle = PAL.reefBase;
      fillPixelEllipse(ctx, fp[0] + 4, fp[1] + 4, fp[2] * 0.84, fp[3] * 0.84);
    }
    ctx.restore();

    // Helper: layered table coral plate
    function drawTableCoral(cx, cy, rx, ry, topCol, hiCol, shadeCol) {
      ctx.fillStyle = shadeCol;
      fillPixelEllipse(ctx, cx, cy + 4, rx * 0.45, ry * 0.6);
      fillPixelEllipse(ctx, cx, cy + 2, rx, ry);
      ctx.fillStyle = topCol;
      fillPixelEllipse(ctx, cx, cy, rx * 0.96, ry * 0.86);
      ctx.fillStyle = hiCol;
      fillPixelEllipse(ctx, cx - rx * 0.16, cy - ry * 0.18, rx * 0.62, ry * 0.50);
      // Fine scalloped coral plate ridges
      ctx.fillStyle = shadeCol;
      for (let i = -3; i <= 3; i++) {
        ctx.fillRect(Math.round(cx + i * (rx * 0.22)), Math.round(cy - 1), 2, Math.round(ry * 0.45));
      }
    }

    // Helper: textured meandering brain coral dome
    function drawBrainCoral(cx, cy, rx, ry, mainCol, hiCol, grooveCol) {
      ctx.fillStyle = grooveCol;
      fillPixelEllipse(ctx, cx, cy + 2, rx, ry);
      ctx.fillStyle = mainCol;
      fillPixelEllipse(ctx, cx - 1, cy - 1, rx * 0.90, ry * 0.84);
      ctx.fillStyle = hiCol;
      fillPixelEllipse(ctx, cx - rx * 0.22, cy - ry * 0.26, rx * 0.48, ry * 0.42);
      ctx.strokeStyle = grooveCol;
      ctx.lineWidth = 1.5;
      for (let gy = -ry * 0.46; gy <= ry * 0.40; gy += 5) {
        ctx.beginPath();
        ctx.moveTo(cx - rx * 0.64, cy + gy);
        ctx.quadraticCurveTo(cx - rx * 0.18, cy + gy - 3, cx + rx * 0.16, cy + gy + 2);
        ctx.quadraticCurveTo(cx + rx * 0.46, cy + gy + 4, cx + rx * 0.60, cy + gy - 1);
        ctx.stroke();
      }
    }

    // Helper: multi-branched staghorn & sea-fan coral thicket
    function drawCoralThicket(bx, by, radius, mainCol, hiCol, shadeCol) {
      const stems = 6;
      for (let s = 0; s < stems; s++) {
        const ang = -Math.PI * 0.88 + (s / (stems - 1)) * (Math.PI * 0.76) + (rng() - 0.5) * 0.14;
        const len = radius * (0.72 + rng() * 0.36);
        const mx = bx + Math.cos(ang) * len * 0.52;
        const my = by + Math.sin(ang) * len * 0.52;
        const tx = bx + Math.cos(ang) * len;
        const ty = by + Math.sin(ang) * len;

        ctx.strokeStyle = shadeCol;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(mx, my); ctx.lineTo(tx, ty); ctx.stroke();

        ctx.strokeStyle = mainCol;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(mx, my); ctx.lineTo(tx, ty); ctx.stroke();

        for (let tw = -1; tw <= 1; tw += 2) {
          const tang = ang + tw * (0.42 + rng() * 0.20);
          const tlen = len * 0.42;
          const fx = mx + Math.cos(tang) * tlen;
          const fy = my + Math.sin(tang) * tlen;
          ctx.strokeStyle = mainCol;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(fx, fy); ctx.stroke();
          ctx.fillStyle = hiCol;
          ctx.fillRect(Math.round(fx - 1), Math.round(fy - 1), 3, 3);
        }
        ctx.fillStyle = hiCol;
        ctx.fillRect(Math.round(tx - 1), Math.round(ty - 1), 3, 3);
      }
    }

    // Layered submerged reef stones
    const subRocks = [
      [208, 652, 24, 13], [276, 668, 30, 15], [352, 654, 26, 13],
      [432, 676, 26, 12], [508, 654, 22, 11], [244, 704, 34, 15],
      [396, 708, 34, 15], [320, 686, 28, 13]
    ];
    ctx.save();
    ctx.globalAlpha = 0.68;
    for (let i = 0; i < subRocks.length; i++) {
      drawCraggyBoulder(ctx, subRocks[i][0], subRocks[i][1], subRocks[i][2], subRocks[i][3], { mossy: false, foam: false });
    }
    ctx.restore();

    // Back-layer staghorn thickets
    drawCoralThicket(238, 634, 26, PAL.coralPink, '#f7a4ab', '#8f3942');
    drawCoralThicket(294, 622, 28, PAL.coralOrange, '#f7ba86', '#945227');
    drawCoralThicket(352, 642, 26, PAL.coralPink, '#f7a4ab', '#8f3942');
    drawCoralThicket(416, 666, 26, PAL.coralBlue, '#a1d0f2', '#3c678a');
    drawCoralThicket(484, 652, 24, PAL.coralOrange, '#f7ba86', '#945227');
    drawCoralThicket(536, 648, 20, PAL.coralPink, '#f7a4ab', '#8f3942');

    // Hero yellow-ochre table coral & detailed brain corals
    drawTableCoral(316, 642, 28, 14, PAL.coralTableGold, '#f7e59e', '#94782b');
    drawBrainCoral(262, 616, 18, 12, PAL.coralBrainSage, '#aed49a', '#486e3b');
    drawBrainCoral(384, 664, 20, 13, PAL.coralCream, '#fff7de', '#998b68');
    drawBrainCoral(452, 666, 18, 12, PAL.coralBrainSage, '#aed49a', '#486e3b');
    drawBrainCoral(240, 680, 22, 14, PAL.coralBrainYellow, '#f2df8e', '#8a7228');
    drawTableCoral(342, 678, 22, 11, PAL.coralBlue, '#a1d0f2', '#3c678a');

    // Foreground overlapping coral thickets
    drawCoralThicket(276, 694, 28, PAL.coralOrange, '#f7ba86', '#945227');
    drawCoralThicket(336, 702, 28, PAL.coralBlue, '#a1d0f2', '#3c678a');
    drawCoralThicket(396, 706, 28, PAL.coralPink, '#f7a4ab', '#8f3942');
    drawCoralThicket(476, 698, 24, PAL.coralCream, '#fff7de', '#998b68');
    drawCoralThicket(526, 690, 22, PAL.coralOrange, '#f7ba86', '#945227');

    // Fine coral rubble & anemone flecks
    const cols = [PAL.coralPink, PAL.coralOrange, PAL.coralBrainYellow, PAL.coralBlue, PAL.coralCream];
    for (let i = 0; i < 60; i++) {
      const cx = 175 + rng() * 395;
      const cy = 588 + rng() * 126;
      ctx.fillStyle = cols[Math.floor(rng() * cols.length)];
      ctx.fillRect(Math.round(cx), Math.round(cy), 4, 3);
    }

    // Soft underwater turquoise glaze (organic ellipses, no sharp edge)
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = PAL.sea5;
    fillPixelEllipse(ctx, 355, 662, 210, 64);
    ctx.restore();
  }

  // =========================================================================
  // 4. CRESCENT SANDY BEACH, WARM WET-SAND MARGIN & FROTHY LAPPING SURF
  // =========================================================================
  function drawCrescentBeach(ctx) {
    const surfOuter = [
      [348, 255], [306, 267], [274, 293], [268, 330], [262, 370],
      [250, 408], [222, 448], [180, 492], [138, 540], [100, 594],
      [66, 642], [0, 650], [0, 255]
    ];
    fillPoly(ctx, surfOuter, PAL.surfTeal);

    const surfInner = [
      [341, 256], [300, 267], [267, 293], [261, 329], [254, 368],
      [240, 406], [211, 445], [170, 488], [129, 534], [91, 586],
      [55, 636], [0, 642], [0, 256]
    ];
    fillPoly(ctx, surfInner, PAL.surfMid);

    const shoreCurve = [
      [336, 256], [296, 266], [262, 292], [256, 328], [248, 366],
      [234, 404], [204, 442], [162, 484], [122, 530], [84, 582],
      [48, 630]
    ];
    ctx.strokeStyle = PAL.surfHi;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(shoreCurve[0][0], shoreCurve[0][1]);
    for (let i = 1; i < shoreCurve.length; i++) {
      ctx.lineTo(shoreCurve[i][0], shoreCurve[i][1]);
    }
    ctx.stroke();

    const wetSand = shoreCurve.concat([[0, 638], [0, 256]]);
    fillPoly(ctx, wetSand, PAL.sandWet);

    const drySand = [
      [324, 256], [282, 266], [248, 292], [242, 328], [232, 366],
      [216, 404], [184, 442], [142, 484], [102, 530], [64, 582],
      [26, 632], [0, 632], [0, 256]
    ];
    fillPoly(ctx, drySand, PAL.sandMid);

    const litSand = [
      [268, 272], [236, 298], [228, 332], [216, 372], [198, 412],
      [162, 452], [122, 492], [82, 540], [42, 594], [0, 594], [0, 278]
    ];
    fillPoly(ctx, litSand, PAL.sandLit);

    const rng = makeRng(44109);
    for (let i = 0; i < 120; i++) {
      const sx = rng() * 230;
      const sy = 278 + rng() * 290;
      if (sx > 240 - (sy - 280) * 0.65) continue;
      ctx.fillStyle = rng() > 0.5 ? PAL.sandMid : '#fff4d6';
      ctx.fillRect(Math.round(sx), Math.round(sy), 3, 2);
    }

    ctx.strokeStyle = 'rgba(214, 247, 242, 0.62)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(316, 274);
    ctx.lineTo(280, 304);
    ctx.lineTo(274, 344);
    ctx.lineTo(260, 396);
    ctx.lineTo(224, 456);
    ctx.lineTo(178, 512);
    ctx.lineTo(130, 574);
    ctx.stroke();
  }

  // =========================================================================
  // 5. LIGHTHOUSE ROCKY ISLET & WOODEN PIER SUBSTRUCTURE + AO WATER SHADOWS
  // =========================================================================
  function drawLighthouseIslet(ctx) {
    ctx.fillStyle = PAL.surfTeal;
    fillPixelEllipse(ctx, 918, 278, 46, 13);
    ctx.fillStyle = PAL.surfHi;
    fillPixelEllipse(ctx, 918, 277, 42, 10);

    drawCraggyBoulder(ctx, 888, 274, 16, 9, { foam: true, mossy: false });
    drawCraggyBoulder(ctx, 946, 274, 15, 9, { foam: true, mossy: false });
    drawCraggyBoulder(ctx, 904, 268, 20, 11, { foam: false, mossy: true });
    drawCraggyBoulder(ctx, 932, 269, 20, 11, { foam: false, mossy: true });
    drawCraggyBoulder(ctx, 918, 265, 22, 11, { foam: false, mossy: true });
    // Outlying sea rock on right
    drawCraggyBoulder(ctx, 978, 273, 7, 4, { foam: true, mossy: false });
  }

  function drawPiling(ctx, x, topY, bottomY, w) {
    const px = Math.round(x - w * 0.5);
    const h = Math.max(4, Math.round(bottomY - topY));
    ctx.save();
    ctx.globalAlpha = 0.34;
    ctx.fillStyle = PAL.aoShadow2;
    ctx.fillRect(px, Math.round(bottomY), w, Math.min(20, Math.round(h * 0.6)));
    ctx.restore();
    ctx.fillStyle = PAL.surfMid;
    ctx.fillRect(px - 2, Math.round(bottomY - 1), w + 4, 2);
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(px - 1, Math.round(topY), w + 2, h);
    ctx.fillStyle = PAL.woodDeep;
    ctx.fillRect(px, Math.round(topY), w, h);
    if (w >= 4) {
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(px, Math.round(topY), Math.max(1, w - 2), h);
    }
    if (w >= 6) {
      ctx.fillStyle = PAL.woodMid;
      ctx.fillRect(px + 1, Math.round(topY), 2, h);
    }
  }

  function drawPierSubstructure(ctx) {
    // --- AMBIENT OCCLUSION WATER SHADOWS UNDER PIERS & STILT VILLAGE ---
    ctx.save();
    ctx.globalAlpha = 0.42;
    fillPoly(ctx, [
      [158, 358], [608, 358], [608, 382], [158, 382]
    ], PAL.aoShadow1);
    fillPoly(ctx, [
      [608, 356], [902, 272], [908, 294], [616, 376]
    ], PAL.aoShadow1);
    fillPoly(ctx, [
      [564, 374], [640, 356], [1072, 496], [1280, 680],
      [1280, 720], [1090, 720], [938, 588], [768, 566],
      [646, 564], [562, 486]
    ], PAL.aoShadow1);
    ctx.globalAlpha = 0.32;
    fillPoly(ctx, [
      [584, 366], [830, 446], [1048, 562], [1165, 720],
      [1102, 720], [954, 582], [774, 480], [584, 384]
    ], PAL.aoShadow2);
    ctx.restore();

    // --- A. NE LIGHTHOUSE PIER: (605, 344) -> (895, 266) ---
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const px = 612 + t * 278;
      const py = 352 - t * 76;
      const depth = 22 - t * 6;
      drawPiling(ctx, px, py, py + depth, 4);
      if (i % 2 === 0) {
        drawPiling(ctx, px - 6, py - 8, py - 8 + depth, 3);
      }
    }

    const neDeck = [
      [594, 342], [892, 260], [902, 272], [612, 356]
    ];
    fillPoly(ctx, [
      [612, 356], [902, 272], [902, 278], [612, 362]
    ], PAL.woodDeep);
    fillPoly(ctx, neDeck, PAL.woodMid);
    fillPoly(ctx, [
      [598, 344], [890, 262], [897, 270], [610, 353]
    ], PAL.woodLight);
    ctx.strokeStyle = PAL.woodDark;
    ctx.lineWidth = 1;
    for (let i = 1; i < 34; i++) {
      const t = i / 34;
      const x1 = 594 + t * (892 - 594);
      const y1 = 342 + t * (260 - 342);
      const x2 = 612 + t * (902 - 612);
      const y2 = 356 + t * (272 - 356);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(594, 342); ctx.lineTo(892, 260);
    ctx.moveTo(612, 356); ctx.lineTo(902, 272);
    ctx.stroke();

    // --- B. WEST HORIZONTAL PIER: x: 158..605, y: 336..356 ---
    for (let x = 166; x <= 596; x += 30) {
      drawPiling(ctx, x, 356, 378, 5);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(x, 362, 30, 3);
    }
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(157, 335, 450, 26);
    ctx.fillStyle = PAL.woodDeep;
    ctx.fillRect(158, 355, 448, 5);
    ctx.fillStyle = PAL.woodLight;
    ctx.fillRect(158, 336, 448, 19);
    const westTones = [PAL.woodLight, PAL.woodMid, PAL.woodLight, PAL.woodDark];
    for (let x = 160, idx = 0; x < 604; x += 6, idx++) {
      ctx.fillStyle = westTones[idx % westTones.length];
      ctx.fillRect(x, 337, 5, 17);
      ctx.fillStyle = PAL.woodDeep;
      ctx.fillRect(x + 5, 336, 1, 19);
    }
    ctx.fillStyle = PAL.woodHi;
    ctx.fillRect(158, 337, 446, 2);

    // --- C. MAIN DIAGONAL PIER SPINE: (595, 344) -> (1280, 718) ---
    const swEdge = [
      [588, 356], [775, 446], [970, 562], [1120, 718]
    ];
    const neEdge = [
      [622, 336], [840, 420], [1055, 535], [1280, 675]
    ];

    function samplePolyline(pts, t) {
      const segs = pts.length - 1;
      const f = t * segs;
      const idx = Math.min(segs - 1, Math.floor(f));
      const lt = f - idx;
      return [
        pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * lt,
        pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * lt
      ];
    }

    for (let i = 1; i <= 16; i++) {
      const t = i / 16;
      const p = samplePolyline(swEdge, t);
      const w = Math.round(4 + t * 5);
      const depth = Math.round(24 + t * 34);
      drawPiling(ctx, p[0] + 4, p[1] + 4, Math.min(719, p[1] + depth), w);
    }
    for (let i = 11; i <= 15; i++) {
      const t = i / 16;
      const p = samplePolyline(neEdge, t);
      const w = Math.round(4 + t * 4);
      const depth = Math.round(26 + t * 28);
      drawPiling(ctx, p[0] - 4, p[1] + 8, Math.min(719, p[1] + depth), w);
    }

    fillPoly(ctx, [
      [585, 355], [775, 445], [970, 560], [1120, 718],
      [1112, 720], [964, 570], [772, 454], [585, 362]
    ], PAL.woodDeep);

    const mainDeck = [
      [585, 355], [620, 336], [840, 420], [1055, 535], [1280, 675],
      [1280, 720], [1120, 720], [970, 560], [775, 445]
    ];
    fillPoly(ctx, mainDeck, PAL.woodLight);

    const plankCount = 58;
    const plankPalette = [PAL.woodLight, PAL.woodMid, PAL.woodLight, PAL.woodDark, PAL.woodMid];
    for (let i = 0; i < plankCount; i++) {
      const t0 = i / plankCount;
      const t1 = Math.min(1, (i + 1) / plankCount);
      const pL = samplePolyline(swEdge, t0);
      const pR = samplePolyline(neEdge, t0);
      const pL2 = samplePolyline(swEdge, t1);
      const pR2 = samplePolyline(neEdge, t1);
      fillPoly(ctx, [pL, pR, pR2, pL2], plankPalette[(i * 7 + 3) % plankPalette.length]);
      if (i % 4 === 0) {
        ctx.strokeStyle = PAL.woodHi;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pL[0] + (pR[0] - pL[0]) * 0.25, pL[1] + (pR[1] - pL[1]) * 0.25);
        ctx.lineTo(pL[0] + (pR[0] - pL[0]) * 0.72, pL[1] + (pR[1] - pL[1]) * 0.72);
        ctx.stroke();
      }
      ctx.strokeStyle = PAL.woodDeep;
      ctx.lineWidth = t0 > 0.7 ? 1.5 : 1;
      ctx.beginPath();
      ctx.moveTo(pL[0], pL[1]);
      ctx.lineTo(pR[0], pR[1]);
      ctx.stroke();
    }

    for (let j = 1; j <= 5; j++) {
      const f = j / 6;
      const xL = 1120 + f * 145;
      const yL = 720;
      const xR = 1280;
      const yR = 675 + f * 45;
      ctx.strokeStyle = PAL.woodDeep;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(xL, yL);
      ctx.lineTo(xR, yR);
      ctx.stroke();
    }

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(585, 355); ctx.lineTo(775, 445); ctx.lineTo(970, 560); ctx.lineTo(1120, 720);
    ctx.moveTo(620, 336); ctx.lineTo(840, 420); ctx.lineTo(1055, 535); ctx.lineTo(1280, 675);
    ctx.stroke();

    // Foreground wooden pier railing posts on SW edge meeting archway left post at (1097, 668)
    const railPts = [
      [978, 568], [1008, 598], [1038, 630], [1068, 662], [1097, 692]
    ];
    for (let i = 0; i < railPts.length; i++) {
      const rx = railPts[i][0];
      const ry = railPts[i][1];
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(rx - 3, ry - 26, 7, 28);
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(rx - 2, ry - 25, 5, 26);
      ctx.fillStyle = PAL.woodLight;
      ctx.fillRect(rx - 2, ry - 25, 2, 24);
    }
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(978, 544); ctx.lineTo(1097, 668);
    ctx.moveTo(978, 556); ctx.lineTo(1097, 680);
    ctx.stroke();
    ctx.strokeStyle = PAL.woodMid;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(978, 544); ctx.lineTo(1097, 668);
    ctx.moveTo(978, 556); ctx.lineTo(1097, 680);
    ctx.stroke();
  }

  // =========================================================================
  // EXPORT PASS 1
  // =========================================================================
  PixelCity.CityPasses.bangBaoPass1 = function (ctx, mask, cfg, kits) {
    ctx.imageSmoothingEnabled = false;
    if (mask && typeof mask.addPoly === 'function') {
      mask.addPoly('water', [
        [320, 196], [1090, 196], [1090, 265], [1280, 265],
        [1280, 720], [0, 720], [0, 450], [320, 450]
      ]);
    }
    drawSkyAndClouds(ctx);
    drawOceanAndReef(ctx);
    drawMountainsAndIslands(ctx);
    drawCrescentBeach(ctx);
    drawLighthouseIslet(ctx);
    drawPierSubstructure(ctx);
  };
})(window);
