/* ==========================================================================
   World Pack: Preikestolen (Norway) — backdrop-pass2.js (7th Master Finish)
   - [Finish #1] Preikestolen Plateau Top (x=305..768, y=350..525):
     ZERO thick snake trenches! Dense, rugged 16-bit fbm3+ridge3 granite
     bedrock relief (#ecc482 sunlit rock, #d09e66 mid granite, #a8784e
     shallow ochre hollows, micro moss/pebble specks) + sharp 1-2px broken
     granite cracks (#4e3936, #6e5042) with crisp upper-right #f6d696 sunset rim
   - [Finish #2] Left Mountain Ranges (x=0..500, y=145..425): Preserves 6th-pass
     curved granite strata geometry, warmed +18% into sunset granite (#b89572,
     #9c7d64) with subtle dark olive conifer/moss pockets (#354024, #4a542e)
     nestled in concave valleys (x=40..280, y=220..340)
   - Preserves 100% intact: Right Fjord Mountain, 604m Sheer Vertical Cliff,
     SW High-Contrast Outcrop & Dirt Trail, and Chunky Lower-Right Conifers!
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.PreikestolenPasses = PixelCity.PreikestolenPasses || {};

  const W = 640;
  const H = 360;

  const BAYER4 = [
    -0.46875,  0.03125, -0.34375,  0.15625,
     0.28125, -0.21875,  0.40625, -0.09375,
    -0.28125,  0.21875, -0.40625,  0.09375,
     0.46875, -0.03125,  0.34375, -0.15625
  ];

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function hash2(ix, iy) {
    let n = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) * 2.3283064365386963e-10;
  }

  function vnoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm2(x, y) {
    return 0.6667 * vnoise(x, y) + 0.3333 * vnoise(x * 2.03 + 17.1, y * 2.01 + 9.7);
  }

  function fbm3(x, y) {
    return 0.5714 * vnoise(x, y) +
           0.2857 * vnoise(x * 2.04 + 19.3, y * 2.02 + 7.1) +
           0.1429 * vnoise(x * 4.09 + 41.7, y * 4.05 + 23.9);
  }

  function ridge3(x, y) {
    const a = 1.0 - Math.abs(vnoise(x, y) * 2.0 - 1.0);
    const b = 1.0 - Math.abs(vnoise(x * 2.05 + 11.3, y * 2.03 + 23.1) * 2.0 - 1.0);
    const c = 1.0 - Math.abs(vnoise(x * 4.11 + 31.7, y * 4.07 + 13.9) * 2.0 - 1.0);
    return a * 0.5714 + b * 0.2857 + c * 0.1429;
  }

  function evalProfile(pts, x) {
    if (x <= pts[0][0]) return pts[0][1];
    const last = pts.length - 1;
    if (x >= pts[last][0]) return pts[last][1];
    for (let i = 0; i < last; i++) {
      const x0 = pts[i][0];
      const x1 = pts[i + 1][0];
      if (x >= x0 && x <= x1) {
        const t = (x - x0) / (x1 - x0);
        const s = t * t * (3 - 2 * t);
        return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * s;
      }
    }
    return pts[last][1];
  }

  function quantize(pal, t, bayer, span) {
    const maxIdx = pal.length - 1;
    const sc = clamp(t, 0, 1) * maxIdx;
    const i0 = Math.floor(sc);
    const f = sc - i0;
    let idx = i0;
    if (i0 < maxIdx && f > 0.5 + bayer * span) {
      idx = i0 + 1;
    }
    return pal[idx];
  }

  // ==========================================================================
  // Curated High-Contrast 16-bit Pixel-Cluster Palettes
  // ==========================================================================
  const RIGHT_ROCK_PAL = [
    [ 38,  37,  44],
    [ 62,  58,  62],
    [ 98,  84,  74],
    [141, 113,  90],
    [168, 135, 102]
  ];

  const PINE_VALLEY_PAL = [
    [ 32,  40,  26],
    [ 53,  64,  36], // #354024 dark olive conifer
    [ 74,  84,  46], // #4a542e mid olive moss/pine
    [104, 106,  56]
  ];

  // Warmed +18% Sunset Granite Strata for Left Mountain (#28222a -> #9c7d64 -> #b89572 -> #d0ab82)
  const LEFT_ROCK_PAL = [
    [ 40,  34,  42], // #28222a deep purple-brown canyon shadow
    [ 64,  54,  58], // #40363a shadowed granite gorge
    [114,  94,  82], // #725e52 warm mid granite wall
    [156, 125, 100], // #9c7d64 warm sunset strata face
    [184, 149, 114], // #b89572 sunlit sunset granite ridge
    [208, 171, 130]  // #d0ab82 golden crest rim
  ];

  const CLIFF_LEFT_PAL = [
    [ 36,  31,  37],
    [ 51,  44,  50],
    [ 69,  59,  62],
    [ 89,  76,  76],
    [109,  93,  86]
  ];

  const CLIFF_RIGHT_PAL = [
    [ 68,  54,  54],
    [102,  81,  72],
    [134, 107,  86],
    [166, 132, 102],
    [194, 156, 118]
  ];

  // Rugged 16-bit Preikestolen Plateau Granite Relief Palette
  const PLATEAU_ROCK_PAL = [
    [132,  94,  68], // #845e44 deep weathered rock hollow
    [168, 120,  78], // #a8784e ochre depression shadow
    [208, 158, 102], // #d09e66 mid rough granite
    [236, 196, 130], // #ecc482 bright sunset granite ridge
    [246, 214, 150]  // #f6d696 sunlit lip & crack bevel rim
  ];

  const OUTCROP_PAL = [
    [ 33,  30,  36],
    [ 51,  45,  50],
    [ 77,  68,  68],
    [122, 104,  88],
    [166, 141, 108],
    [201, 174, 130]
  ];

  const SW_MOSS_PAL = [
    [ 30,  36,  22],
    [ 45,  54,  30],
    [ 72,  84,  44],
    [102, 106,  56]
  ];

  const TRAIL_DIRT_PAL = [
    [ 90,  66,  52],
    [117,  85,  62],
    [152, 112,  78],
    [182, 137,  93],
    [201, 156, 110]
  ];

  // ==========================================================================
  // Silhouette Profiles in 640x360 Coordinates
  // ==========================================================================
  const LEFT_UPPER_TOP = [
    [  0,  74], [ 42,  73], [ 88,  80], [134,  92], [174, 104], [212, 116]
  ];
  const LEFT_MID_TOP = [
    [  0, 138], [ 52, 130], [104, 122], [154, 114], [190, 114],
    [220, 126], [244, 156], [260, 190]
  ];
  const LEFT_BLUFF_TOP = [
    [  0, 154], [ 24, 150], [ 48, 156], [ 66, 174], [ 80, 198], [ 96, 224]
  ];

  const RIGHT_MTN_TOP = [
    [374, 116], [392,  96], [418,  80], [452,  84], [492,  70],
    [526,  74], [556,  84], [592,  72], [622,  78], [640,  75]
  ];

  const RIGHT_MTN_LEFT_X_OF_Y = [
    [ 92, 404], [104, 386], [116, 376], [128, 374], [142, 378],
    [154, 388], [168, 406], [184, 444]
  ];

  const RIGHT_SHORE = [
    [372, 116], [382, 136], [386, 156], [406, 174], [442, 190],
    [488, 208], [546, 226], [600, 240], [640, 246]
  ];

  const PLATEAU_BACK = [
    [136, 204], [174, 192], [212, 182], [244, 174],
    [284, 178], [332, 185], [382, 193]
  ];
  const PLATEAU_FRONT = [
    [136, 226], [164, 242], [190, 256], [206, 258],
    [238, 248], [272, 236], [306, 224], [344, 210], [384, 196]
  ];

  const SW_OUTCROP_TOP = [
    [  0, 282], [ 38, 276], [ 76, 282], [116, 288],
    [154, 298], [188, 316], [216, 338], [234, 360]
  ];

  function cliffRightEdge(y) {
    return 384 - smoothstep(196, 360, y) * 8 + (vnoise(y * 0.06, 2.7) - 0.5) * 3.5;
  }
  function cliffSpineX(y) {
    return 334 - smoothstep(196, 360, y) * 10 + (fbm2(4.1, y * 0.05) - 0.5) * 6.0;
  }
  function cliffLeftEdge(y) {
    return 184 + smoothstep(256, 360, y) * 28 + (vnoise(y * 0.05, 9.1) - 0.5) * 4.5;
  }

  function renderPass2Shader(ctx) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    const leftUpperY = new Float32Array(W);
    const leftMidY   = new Float32Array(W);
    const leftBluffY = new Float32Array(W);
    const rightTopY  = new Float32Array(W);
    const rightBotY  = new Float32Array(W);
    const platBackY  = new Float32Array(W);
    const platFrontY = new Float32Array(W);
    const swOutcropY = new Float32Array(W);

    for (let x = 0; x < W; x++) {
      leftUpperY[x] = evalProfile(LEFT_UPPER_TOP, x) + (fbm2(x * 0.048, 1.3) - 0.5) * 5.0;
      leftMidY[x]   = evalProfile(LEFT_MID_TOP, x)   + (fbm2(x * 0.044, 5.7) - 0.5) * 5.5;
      leftBluffY[x] = evalProfile(LEFT_BLUFF_TOP, x) + (fbm2(x * 0.06, 9.2) - 0.5) * 3.5;
      rightTopY[x]  = evalProfile(RIGHT_MTN_TOP, x)  + (fbm3(x * 0.055, 3.4) - 0.5) * 6.5;
      rightBotY[x]  = evalProfile(RIGHT_SHORE, x)    + (vnoise(x * 0.06, 4.2) - 0.5) * 2.5;
      platBackY[x]  = evalProfile(PLATEAU_BACK, x)   + (vnoise(x * 0.08, 2.1) - 0.5) * 2.0;
      const lipStep = Math.floor(vnoise(x * 0.11, 7.8) * 3.5) * 1.3 + (vnoise(x * 0.25, 1.9) - 0.5) * 1.6;
      platFrontY[x] = evalProfile(PLATEAU_FRONT, x) + lipStep;
      swOutcropY[x] = evalProfile(SW_OUTCROP_TOP, x) + (fbm2(x * 0.06, 14.2) - 0.5) * 7.5;
    }

    const rightLeftX = new Float32Array(H);
    for (let y = 0; y < H; y++) {
      rightLeftX[y] = evalProfile(RIGHT_MTN_LEFT_X_OF_Y, y) + (fbm2(3.1, y * 0.07) - 0.5) * 4.5;
    }

    // 4 razor-thin, jaggedly broken natural granite cracks across the plateau (NO thick trenches!)
    const fLine1 = new Float32Array(W);
    const fLine2 = new Float32Array(W);
    const fLine3 = new Float32Array(W);
    const fLine4 = new Float32Array(W);
    for (let x = 135; x <= 385; x++) {
      fLine1[x] = 192 - (x - 210) * 0.08 + (fbm2(x * 0.11, 1.7) - 0.5) * 6.5;
      fLine2[x] = 208 - (x - 200) * 0.14 + (fbm2(x * 0.12, 4.9) - 0.5) * 7.0;
      fLine3[x] = 224 - (x - 190) * 0.17 + (fbm2(x * 0.11, 8.3) - 0.5) * 6.8;
      fLine4[x] = 240 - (x - 190) * 0.21 + (fbm2(x * 0.12, 12.1) - 0.5) * 6.0;
    }

    for (let y = 0; y < H; y++) {
      const rowOff = y * W * 4;
      const by4 = (y & 3) << 2;

      const cRight = cliffRightEdge(y);
      const cSpine = cliffSpineX(y);
      const cLeft  = cliffLeftEdge(y);
      const rMinX  = rightLeftX[y];

      const platLeftX = 148 + Math.sin(y * 0.17) * 9.0 + (fbm2(2.7, y * 0.14) - 0.5) * 18.0;

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 + (x & 3)];
        let painted = false;
        let r = 0, g = 0, b = 0;

        // ====================================================================
        // 1. RIGHT FJORD MOUNTAIN (Preserved 100% intact)
        // ====================================================================
        if (x >= rMinX && y >= rightTopY[x] && y <= rightBotY[x]) {
          const u = x * 0.44 + y * 0.90;
          const v = -x * 0.90 + y * 0.44;
          const h0 = ridge3(u * 0.022, v * 0.044) * 0.70 + fbm3(u * 0.052, v * 0.075) * 0.30;
          const hx = ridge3((u + 1.0) * 0.022, (v - 2.0) * 0.044) * 0.70 + fbm3((u + 1.0) * 0.052, (v - 2.0) * 0.075) * 0.30;
          const hy = ridge3((u + 2.0) * 0.022, (v + 1.0) * 0.044) * 0.70 + fbm3((u + 2.0) * 0.052, (v + 1.0) * 0.075) * 0.30;

          const depth = y - rightTopY[x];
          const slopeLit = -(hx - h0) * 4.0 - (hy - h0) * 3.0;
          const crestRim = (1.0 - smoothstep(0, 26, depth)) * 0.38;
          const shoreDark = smoothstep(rightBotY[x] - 26, rightBotY[x], y) * 0.32;
          const lit = clamp(0.34 + slopeLit + crestRim - shoreDark + (h0 - 0.5) * 0.40, 0, 1);

          const vegN = fbm3(x * 0.042 + 3.2, y * 0.052 + 8.1);
          const isPine = (h0 < 0.53 && vegN > 0.40) || (depth > 28 && h0 < 0.58 && vegN > 0.48);

          const col = isPine
            ? quantize(PINE_VALLEY_PAL, lit * 0.90, bayer, 0.24)
            : quantize(RIGHT_ROCK_PAL, lit, bayer, 0.24);

          const haze = Math.exp(-Math.hypot(x - 394, y - 102) / 60.0) * 0.24;
          r = Math.round(lerp(col[0], 178, haze));
          g = Math.round(lerp(col[1], 136, haze));
          b = Math.round(lerp(col[2], 106, haze));
          painted = true;
        }

        // ====================================================================
        // 2. LEFT MOUNTAIN RANGES — WARMED SUNSET GRANITE + CONCAVE VALLEY PINE
        //    (Preserves 6th-pass rock strata; +18% warm sunset tone & subtle
        //     olive moss/conifer pockets in valley concavities x=20..140, y=110..170)
        // ====================================================================
        if (!painted && x < 260 && y < 236) {
          if (x < 96 && y >= leftBluffY[x] && y < 234) {
            const depth = y - leftBluffY[x];
            const u = x * 0.78 - y * 0.34;
            const v = x * 0.34 + y * 0.84;
            const h0 = ridge3(u * 0.034, v * 0.058) * 0.65 + fbm3(x * 0.062, y * 0.088) * 0.35;
            const hx = ridge3((u + 1.8) * 0.034, (v + 0.8) * 0.058) * 0.65 + fbm3((x + 1.8) * 0.062, y * 0.088) * 0.35;
            const hy = ridge3((u - 0.8) * 0.034, (v + 1.8) * 0.058) * 0.65 + fbm3(x * 0.062, (y + 1.8) * 0.088) * 0.35;
            const stepLedge = Math.sin(depth * 0.28 + h0 * 3.0) * 0.16;
            const topSun = (1.0 - smoothstep(0, 18, depth)) * 0.44;
            const rightSun = smoothstep(14, 78, x) * 0.28;
            const lit = clamp(0.38 + (hx - h0) * 4.4 - (hy - h0) * 4.0 + stepLedge + topSun + rightSun + (h0 - 0.5) * 0.32, 0, 1);
            const isMoss = (depth < 14 && fbm2(x * 0.08 + 4.1, y * 0.08) > 0.52) ||
                           (h0 < 0.46 && fbm3(x * 0.06, y * 0.06) > 0.54);
            const col = isMoss
              ? quantize(PINE_VALLEY_PAL, lit * 0.88, bayer, 0.22)
              : quantize(LEFT_ROCK_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
            painted = true;
          } else if (y >= leftMidY[x] && y < 224) {
            const depth = y - leftMidY[x];
            const curveY = y + Math.sin(x * 0.028) * 9.0;
            const u = x * 0.76 - curveY * 0.36;
            const v = x * 0.30 + curveY * 0.88;
            const h0 = ridge3(u * 0.030, v * 0.056) * 0.68 + fbm3(x * 0.064, y * 0.074) * 0.32;
            const hx = ridge3((u + 1.6) * 0.030, (v + 0.7) * 0.056) * 0.68 + fbm3((x + 2.0) * 0.064, y * 0.074) * 0.32;
            const hy = ridge3((u - 0.8) * 0.030, (v + 1.6) * 0.056) * 0.68 + fbm3(x * 0.064, (y + 2.0) * 0.074) * 0.32;

            const strataBand = Math.sin(depth * 0.26 + h0 * 3.2) * 0.16;
            const slopeSun = (hx - h0) * 4.6 - (hy - h0) * 4.2;
            const topSun = (1.0 - smoothstep(0, 24, depth)) * 0.42;
            const rightSun = smoothstep(115, 244, x) * 0.26;
            const gorgeDark = smoothstep(42, 92, depth) * 0.32 + (h0 < 0.44 ? 0.24 : 0.0);
            const lit = clamp(0.40 + slopeSun + strataBand + topSun + rightSun - gorgeDark + (h0 - 0.5) * 0.36, 0, 1);

            // Subtle dark olive conifer/moss clusters tucked in concave valleys (x=20..145, y=110..172)
            const inValleyBand = x > 18 && x < 148 && y > 110 && y < 176;
            const pineN = fbm3(x * 0.050 + 9.4, y * 0.060 + 2.1);
            const isPine = (inValleyBand && h0 < 0.50 && pineN > 0.48) || (h0 < 0.42 && pineN > 0.58 && depth > 16);
            const col = isPine
              ? quantize(PINE_VALLEY_PAL, lit * 0.86, bayer, 0.22)
              : quantize(LEFT_ROCK_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
            painted = true;
          } else if (x < 212 && y >= leftUpperY[x] && y < 180) {
            const depth = y - leftUpperY[x];
            const curveY = y + Math.cos(x * 0.032) * 7.0;
            const h0 = ridge3(x * 0.034, curveY * 0.056) * 0.68 + fbm3(x * 0.062, y * 0.072) * 0.32;
            const hx = ridge3((x + 2.0) * 0.034, curveY * 0.056) * 0.68 + fbm3((x + 2.0) * 0.062, y * 0.072) * 0.32;
            const hy = ridge3(x * 0.034, (curveY + 2.0) * 0.056) * 0.68 + fbm3(x * 0.062, (y + 2.0) * 0.072) * 0.32;
            const strataBand = Math.sin(depth * 0.24 + h0 * 2.8) * 0.14;
            const topSun = (1.0 - smoothstep(0, 22, depth)) * 0.40;
            const gorgeDark = h0 < 0.44 ? 0.22 : 0.0;
            const lit = clamp(0.40 + (hx - h0) * 4.2 - (hy - h0) * 3.6 + strataBand + topSun - gorgeDark + (h0 - 0.5) * 0.34, 0, 1);
            const isPine = h0 < 0.46 && fbm3(x * 0.052 + 1.7, y * 0.062 + 6.3) > 0.52 && depth > 14;
            const col = isPine
              ? quantize(PINE_VALLEY_PAL, lit * 0.86, bayer, 0.22)
              : quantize(LEFT_ROCK_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
            painted = true;
          }
        }

        // ====================================================================
        // 3. 604m SHEER VERTICAL CLIFF FACE — PRESERVED 100% INTACT!
        // ====================================================================
        if (x >= cLeft && x <= cRight && y >= platFrontY[Math.min(W - 1, Math.max(0, x))] - 2) {
          const pxIdx = Math.min(W - 1, Math.max(0, x));
          const drop = y - platFrontY[pxIdx];
          const isRightFace = x >= cSpine;

          const lipUndercut = (1.0 - smoothstep(0, 8.5, drop)) * 0.68;

          const buttressPhase = (x - 180) * 0.095 + fbm2(x * 0.03, y * 0.015) * 1.4;
          const buttressAngle = Math.sin(buttressPhase * Math.PI);
          const cragWave = ridge3(x * 0.065 + 2.1, y * 0.024 + 0.7);
          const cragDx   = ridge3((x + 1.6) * 0.065 + 2.1, y * 0.024 + 0.7) - cragWave;

          const ledgeCoord = y * 0.095 + fbm2(x * 0.04, y * 0.04) * 1.8;
          const ledgeFrac  = ledgeCoord - Math.floor(ledgeCoord);
          const isLedgeShadow = ledgeFrac < 0.14 && vnoise(x * 0.06, y * 0.08) > 0.35;
          const isLedgeRim    = ledgeFrac > 0.86 && vnoise(x * 0.06, y * 0.08) > 0.45;
          const fineGrain     = fbm3(x * 0.14, y * 0.12);

          const f1x = 290 + Math.sin(y * 0.042) * 5.0 + (vnoise(1.1, y * 0.07) - 0.5) * 4.5;
          const f2x = 242 + Math.cos(y * 0.048) * 4.0 + (vnoise(3.4, y * 0.06) - 0.5) * 3.5;
          const f3x = 315 + Math.sin(y * 0.055 + 1.2) * 3.0;
          const inFissure = !isRightFace && (
            (drop > 14 && Math.abs(x - f1x) < (1.6 + vnoise(x * 0.2, y * 0.12) * 1.8)) ||
            (drop > 24 && Math.abs(x - f2x) < 1.4) ||
            (drop > 38 && Math.abs(x - f3x) < 1.1)
          );

          if (inFissure) {
            r = 26; g = 23; b = 28;
          } else if (isRightFace) {
            const lit = clamp(
              0.54 + buttressAngle * 0.18 + cragDx * 3.6 + (cragWave - 0.5) * 0.30 +
              (fineGrain - 0.5) * 0.18 - lipUndercut * 0.55 -
              (isLedgeShadow ? 0.24 : 0) + (isLedgeRim ? 0.18 : 0),
              0, 1
            );
            const col = quantize(CLIFF_RIGHT_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
          } else {
            const depthShade = smoothstep(14, 155, drop) * 0.14;
            const prowBounce = smoothstep(cSpine - 28, cSpine, x) * 0.16;
            const lit = clamp(
              0.48 + buttressAngle * 0.22 + cragDx * 3.8 + (cragWave - 0.5) * 0.32 +
              (fineGrain - 0.5) * 0.18 - lipUndercut - depthShade + prowBounce -
              (isLedgeShadow ? 0.26 : 0) + (isLedgeRim ? 0.18 : 0),
              0, 1
            );
            const col = quantize(CLIFF_LEFT_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
          }
          painted = true;
        }

        // ====================================================================
        // 4. PREIKESTOLEN RUGGED 16-BIT GRANITE PLATEAU (ZERO snake trenches!)
        //    Dense fbm3+ridge3 granite relief (#ecc482 sunlit <-> #d09e66 mid
        //    <-> #a8784e shallow ochre hollows + micro moss/stone specks) +
        //    razor-thin 1-2px broken cracks (#4e3936, #6e5042) with crisp
        //    upper-right golden rim (#f6d696)
        // ====================================================================
        if (x >= platLeftX && x <= 384 && y >= platBackY[x] && y <= platFrontY[x]) {
          // Perspective-foreshortened 3D granite bedrock heightfield
          const px = x * 0.042 + 3.4;
          const py = y * 0.095 + 1.8;
          const h0 = ridge3(px, py) * 0.55 + fbm3(px * 1.45, py * 1.45) * 0.45;
          const hx = ridge3(px + 0.075, py) * 0.55 + fbm3((px + 0.075) * 1.45, py * 1.45) * 0.45;
          const hy = ridge3(px, py + 0.125) * 0.55 + fbm3(px * 1.45, (py + 0.125) * 1.45) * 0.45;

          // Directional sunset relief shading from upper-right
          const rockNormal = (hx - h0) * 4.2 - (hy - h0) * 3.6;
          const fineGrain  = fbm3(x * 0.19 + 8.1, y * 0.26 + 4.3);
          const eastSun    = smoothstep(145, 378, x) * 0.22;
          const distLip    = platFrontY[x] - y;
          const lipGlow    = (1.0 - smoothstep(0, 2.8, distLip)) * 0.34;

          // Sharp 1-2px jaggedly broken granite cracks (NO thick trench bands!)
          const d1 = y - fLine1[x];
          const d2 = y - fLine2[x];
          const d3 = y - fLine3[x];
          const d4 = y - fLine4[x];

          const b1 = vnoise(x * 0.09 + 1.2, 3.4);
          const b2 = vnoise(x * 0.08 + 5.7, 8.1);
          const b3 = vnoise(x * 0.085 + 9.3, 2.6);
          const b4 = vnoise(x * 0.09 + 3.1, 11.9);

          const inCrack =
            (x > 220 && x < 338 && Math.abs(d1) < 0.58 && b1 > 0.42) ||
            (x > 174 && x < 350 && Math.abs(d2) < 0.65 && b2 > 0.38) ||
            (x > 164 && x < 328 && Math.abs(d3) < 0.68 && b3 > 0.36) ||
            (x > 176 && x < 288 && Math.abs(d4) < 0.62 && b4 > 0.40);

          // Crisp 1px bright sunset rim directly upper-right of each crack (#f6d696)
          const onCrackRim =
            (x > 220 && x < 338 && d1 < -0.4 && d1 > -1.5 && b1 > 0.42) ||
            (x > 174 && x < 350 && d2 < -0.4 && d2 > -1.6 && b2 > 0.38) ||
            (x > 164 && x < 328 && d3 < -0.4 && d3 > -1.6 && b3 > 0.36) ||
            (x > 176 && x < 288 && d4 < -0.4 && d4 > -1.5 && b4 > 0.40);

          // Occasional micro lichen/pebble flecks in weathered rock depressions
          const speck = vnoise(x * 0.42 + 6.1, y * 0.48 + 2.9);
          const isMicroMoss = h0 < 0.38 && speck > 0.80 && x < 280;

          if (inCrack) {
            if (fineGrain < 0.48) {
              r = 78; g = 57; b = 54;  // #4e3936 sharp dark granite crack
            } else {
              r = 110; g = 80; b = 66; // #6e5042 weathered crack shoulder
            }
          } else if (onCrackRim) {
            r = 246; g = 214; b = 150; // #f6d696 crisp golden crack rim
          } else if (isMicroMoss) {
            r = 112; g = 104; b = 64;  // subtle lichen/moss fleck
          } else {
            const lit = clamp(
              0.46 + rockNormal + eastSun + lipGlow + (h0 - 0.5) * 0.36 + (fineGrain - 0.5) * 0.24 +
              (speck > 0.86 ? 0.14 : (speck < 0.14 ? -0.14 : 0.0)),
              0, 1
            );
            const col = quantize(PLATEAU_ROCK_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
          }
          painted = true;
        }

        // ====================================================================
        // 5. SW FOREGROUND HIGH-CONTRAST GRANITE OUTCROP & DIRT TRAIL
        //    (Preserved 100% intact)
        // ====================================================================
        if (x < 236 && y >= 204) {
          const trailCenterY = 256 - smoothstep(0, 178, x) * 44 + Math.sin(x * 0.035) * 4.0;
          const trailHalfW = 28 - smoothstep(0, 178, x) * 8.0;
          const inOutcrop = y >= swOutcropY[x];

          if (inOutcrop) {
            const depth = y - swOutcropY[x];
            const h0 = ridge3(x * 0.026 + 2.4, y * 0.034 + 1.1) * 0.68 + fbm3(x * 0.068, y * 0.078) * 0.32;
            const hx = ridge3((x + 2.2) * 0.026 + 2.4, y * 0.034 + 1.1) * 0.68 + fbm3((x + 2.2) * 0.068, y * 0.078) * 0.32;
            const hy = ridge3(x * 0.026 + 2.4, (y + 2.2) * 0.034 + 1.1) * 0.68 + fbm3(x * 0.068, (y + 2.2) * 0.078) * 0.32;

            const sunNormal = (hx - h0) * 5.2 - (hy - h0) * 5.0;
            const cairnTopSun = Math.exp(-Math.pow((x - 84) / 48.0, 2)) * (1.0 - smoothstep(10, 44, depth)) * 0.42;
            const lowerLeftDark = smoothstep(32, 74, depth) * 0.34 + (1.0 - smoothstep(0, 56, x)) * 0.24;
            const rightSlopeDark = smoothstep(138, 206, x) * 0.38;
            const creviceDark = h0 < 0.42 ? 0.28 : 0.0;

            const lit = clamp(
              0.30 + sunNormal + cairnTopSun - lowerLeftDark - rightSlopeDark - creviceDark + (h0 - 0.5) * 0.38,
              0, 1
            );

            const mossN = fbm3(x * 0.055 + 6.2, y * 0.065 + 3.1);
            const isMoss = (depth < 14 && mossN > 0.44) || (h0 < 0.44 && mossN > 0.46) || (x > 148 && mossN > 0.40);
            const col = isMoss
              ? quantize(SW_MOSS_PAL, lit * 1.10, bayer, 0.22)
              : quantize(OUTCROP_PAL, lit, bayer, 0.22);
            r = col[0]; g = col[1]; b = col[2];
            painted = true;
          } else if (!painted && x < 186 && y >= trailCenterY - trailHalfW - 12) {
            const distC = Math.abs(y - trailCenterY) / trailHalfW;
            const tn = fbm3(x * 0.068, y * 0.115);
            const rut = Math.sin((y - trailCenterY) * 0.32 + tn * 2.2) * 0.16;
            const pebble = vnoise(x * 0.38, y * 0.44);
            const rootStreak = vnoise(x * 0.09 + 12.1, y * 0.42) > 0.78 && distC > 0.25 && distC < 0.78;
            const isGrass = distC > 0.68 + (tn - 0.5) * 0.38;

            const centerBright = (1.0 - smoothstep(0.0, 0.85, distC)) * 0.42;
            const edgeShadow = smoothstep(0.45, 0.95, distC) * 0.28;
            let lit = clamp(
              0.34 + centerBright - edgeShadow + rut + (tn - 0.5) * 0.34 +
              (pebble > 0.78 ? 0.22 : (pebble < 0.18 ? -0.18 : 0.0)),
              0, 1
            );
            if (rootStreak) lit = clamp(lit - 0.32, 0, 1);

            const col = isGrass
              ? quantize(SW_MOSS_PAL, lit * 0.95, bayer, 0.24)
              : quantize(TRAIL_DIRT_PAL, lit, bayer, 0.24);
            r = col[0]; g = col[1]; b = col[2];
            painted = true;
          }
        }

        if (painted) {
          data[rowOff + x * 4]     = r;
          data[rowOff + x * 4 + 1] = g;
          data[rowOff + x * 4 + 2] = b;
          data[rowOff + x * 4 + 3] = 255;
        }
      }
    }

    octx.putImageData(img, 0, 0);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, 1280, 720);
    ctx.restore();
  }

  function snap2(v) {
    return (Math.round(v) >> 1) << 1;
  }

  function drawChunkyConiferClump(ctx, cx, cy, rx, ry, seed) {
    const x0 = snap2(cx - rx - 4);
    const x1 = snap2(cx + rx + 4);
    const y0 = snap2(cy - ry - 6);
    const y1 = snap2(cy + ry + 4);

    for (let y = y0; y <= y1; y += 2) {
      if (y >= 720) continue;
      for (let x = x0; x <= x1; x += 2) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const taper = dy < 0 ? (1.0 - dy * 0.55) : 0.92;
        const n = vnoise(x * 0.13 + seed * 2.1, y * 0.13 - seed * 1.7);
        const tuft = Math.sin(Math.atan2(dy, dx) * 7 + seed) * 0.12;
        const r = Math.hypot(dx * taper, dy) + tuft + (n - 0.5) * 0.24;

        if (r <= 0.96) {
          const lit = dx * 0.48 - dy * 0.44 + 0.44 + (n - 0.5) * 0.34;
          if (lit > 0.84) ctx.fillStyle = '#a09648';
          else if (lit > 0.66) ctx.fillStyle = '#84843a';
          else if (lit > 0.46) ctx.fillStyle = '#56622c';
          else if (lit > 0.26) ctx.fillStyle = '#344222';
          else ctx.fillStyle = '#1f281a';
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }

  function drawLowerRightConiferForest(ctx) {
    ctx.save();
    const clumps = [
      [738, 608, 22, 24,  1], [762, 622, 24, 24,  2], [734, 638, 26, 26,  3],
      [786, 640, 24, 24,  4], [756, 650, 28, 26,  5], [810, 658, 24, 24,  6],
      [736, 668, 28, 26,  7], [774, 668, 28, 26,  8], [828, 676, 24, 22,  9],
      [750, 686, 30, 24, 10], [794, 686, 28, 24, 11], [848, 694, 24, 22, 12],
      [732, 704, 30, 22, 13], [772, 706, 30, 22, 14], [814, 706, 28, 22, 15],
      [862, 710, 22, 18, 16],
      [752, 598, 16, 18, 17], [776, 616, 18, 18, 18], [798, 636, 18, 18, 19],
      [822, 658, 18, 18, 20], [844, 680, 18, 16, 21], [866, 698, 16, 14, 22]
    ];
    for (let i = 0; i < clumps.length; i++) {
      const c = clumps[i];
      drawChunkyConiferClump(ctx, c[0], c[1], c[2], c[3], c[4]);
    }
    ctx.restore();
  }

  PixelCity.PreikestolenPasses.pass2 = function (ctx, mask, cfg, kits) {
    renderPass2Shader(ctx);
    drawLowerRightConiferForest(ctx);
  };
})(window);
