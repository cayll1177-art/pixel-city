/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — backdrop-pass2.js (Full Object Detailing)
   Pass 2: Hero Architecture & Tropical Botanicals
   - 3D-Shaded Cylindrical Bang Bao Lighthouse (lit left rim -> cool shadow right)
   - All 11 Stilt Houses with Vertical Plank Siding, Framed Shuttered Windows,
     Clean 2:1 Isometric Pitched Gable Roofs + Wooden Gable Trusses, Striped
     Shop Awnings, X-Braced Stilts & Deep Teal AO Water Shadows
   - Hero Pitched Gable-Hip Thatched Stilt Restaurant with Bamboo Ridge Beam,
     Shaggy Golden-Ochre Straw Tufts & Seated Diners with Plates/Cups
   - Two Thatched Beach Huts, Organic NW Foothill Canopy, Thickened Foreground
     Coconut Palms, Serrated Ferns & Faceted SW Boulders
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.CityPasses = PixelCity.CityPasses || {};

  const PAL = {
    ink: '#3d322c',
    inkWarm: '#4f3b2e',

    // Vertical plank siding & stilts
    woodHi: '#d4ae82',
    woodLight: '#a67a50',
    woodMid: '#8c623d',
    woodDark: '#704c2e',
    woodDeep: '#543822',

    // Shaggy golden-ochre palm thatch
    thatchHi: '#e6c373',
    thatchMid: '#c79a4c',
    thatchShade: '#946b30',
    thatchDeep: '#5c3f1c',

    // Weathered corrugated zinc & rust-patched roofs
    galvHi: '#aabcc4',
    galvMid: '#8fa3ab',
    galvDark: '#6f828a',
    rustHi: '#cf825b',
    rustMid: '#b86c48',
    rustDark: '#9c563a',
    rustDeep: '#733b26',
    tealRoofHi: '#8ab8b8',
    tealRoofMid: '#689699',
    tealRoofDark: '#4a7075',
    terraHi: '#cf7461',
    terraMid: '#b35646',
    terraDark: '#853c30',
    tanRoofHi: '#d9ba86',
    tanRoofMid: '#bd9b66',
    tanRoofDark: '#917347',
    sageRoofHi: '#9cb398',
    sageRoofMid: '#799177',
    sageRoofDark: '#576b56',

    // 3D-Shaded Lighthouse
    lhWhiteLit: '#ffffff',
    lhWhiteMid: '#eaece8',
    lhWhiteShade: '#b8c4cc',
    lhRedLit: '#e05248',
    lhRedMid: '#c9453b',
    lhRedShade: '#8c2822',
    lhGlass: '#c4edf7',
    lhLamp: '#fff4a3',

    // Tropical jungle & palm foliage
    leafCrevice: '#1f4226',
    leafDeep: '#234a28',
    leafDark: '#38692e',
    leafMid: '#4c8236',
    leafLight: '#7ca640',
    leafHi: '#9ec252',
    leafSun: '#b6d45e',
    trunkHi: '#b08b64',
    trunkMid: '#8a6746',
    trunkDark: '#61462e',

    // Faceted rocks
    rockHi: '#c4b49f',
    rockMid: '#9c8870',
    rockShade: '#756452',
    rockDeep: '#52463a',

    // Water shadows & interiors
    aoWater1: '#185a6a',
    aoWater2: '#144858',
    interiorDark: '#2a1e17',
    interiorMid: '#4a3528',
    lanternGlow: '#ffe28a',
    surfMid: '#d6f7f2'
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

  function fillPixelDisc(ctx, cx, cy, r) {
    const ir = Math.floor(r);
    if (ir <= 1) {
      ctx.fillRect(Math.round(cx), Math.round(cy), 2, 2);
      return;
    }
    const rSq = ir * ir;
    for (let dy = -ir; dy <= ir; dy += 2) {
      const span = Math.floor(Math.sqrt(Math.max(0, rSq - dy * dy)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 2);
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

  function drawFacetedBoulder(ctx, cx, cy, rx, ry, mossy) {
    const pts = [
      [cx - rx, cy + ry * 0.35],
      [cx - rx * 0.82, cy - ry * 0.45],
      [cx - rx * 0.25, cy - ry * 0.96],
      [cx + rx * 0.35, cy - ry * 0.84],
      [cx + rx * 0.88, cy - ry * 0.28],
      [cx + rx, cy + ry * 0.42],
      [cx + rx * 0.55, cy + ry * 0.88],
      [cx - rx * 0.52, cy + ry * 0.85]
    ];
    fillPoly(ctx, pts, PAL.rockShade, PAL.ink);
    fillPoly(ctx, [
      [cx - rx * 0.82, cy - ry * 0.45],
      [cx - rx * 0.25, cy - ry * 0.96],
      [cx + rx * 0.35, cy - ry * 0.84],
      [cx + rx * 0.08, cy - ry * 0.05],
      [cx - rx * 0.65, cy + ry * 0.18]
    ], PAL.rockMid);
    fillPoly(ctx, [
      [cx - rx * 0.72, cy - ry * 0.38],
      [cx - rx * 0.24, cy - ry * 0.90],
      [cx + rx * 0.16, cy - ry * 0.72],
      [cx - rx * 0.18, cy - ry * 0.24]
    ], PAL.rockHi);
    fillPoly(ctx, [
      [cx + rx * 0.35, cy - ry * 0.84],
      [cx + rx * 0.88, cy - ry * 0.28],
      [cx + rx, cy + ry * 0.42],
      [cx + rx * 0.55, cy + ry * 0.88],
      [cx + rx * 0.08, cy - ry * 0.05]
    ], PAL.rockDeep);
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - rx * 0.12, cy - ry * 0.48);
    ctx.lineTo(cx + rx * 0.18, cy + ry * 0.12);
    ctx.stroke();

    if (mossy) {
      ctx.fillStyle = PAL.leafDark;
      fillPixelEllipse(ctx, cx - rx * 0.20, cy - ry * 0.62, rx * 0.26, ry * 0.18);
      ctx.fillStyle = PAL.leafLight;
      fillPixelEllipse(ctx, cx - rx * 0.26, cy - ry * 0.66, rx * 0.14, ry * 0.10);
    }
  }

  function drawLeafCluster(ctx, cx, cy, w, h, rng) {
    const rxBase = Math.max(6, w * 0.23);
    const ryBase = Math.max(5, h * 0.27);
    const puffs = 12;
    const pts = [];
    for (let i = 0; i < puffs; i++) {
      const ang = (i / puffs) * Math.PI * 2 + (rng() - 0.5) * 0.45;
      const dist = (i < 4) ? rng() * 0.28 : 0.32 + rng() * 0.50;
      pts.push([
        cx + Math.cos(ang) * w * 0.44 * dist,
        cy + Math.sin(ang) * h * 0.42 * dist,
        rxBase * (0.60 + rng() * 0.58),
        ryBase * (0.58 + rng() * 0.54)
      ]);
    }
    ctx.fillStyle = PAL.leafCrevice;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] + 2, pts[i][1] + 3, pts[i][2] * 1.05, pts[i][3] * 0.95);
    }
    ctx.fillStyle = PAL.leafDark;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] + 1, pts[i][1] + 1, pts[i][2], pts[i][3] * 0.92);
    }
    ctx.fillStyle = PAL.leafMid;
    for (let i = 0; i < pts.length; i++) {
      fillPixelEllipse(ctx, pts[i][0] - 1, pts[i][1] - 1, pts[i][2] * 0.86, pts[i][3] * 0.80);
    }
    ctx.fillStyle = PAL.leafLight;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1] <= cy + h * 0.14) {
        fillPixelEllipse(ctx, pts[i][0] - 2, pts[i][1] - 3, pts[i][2] * 0.58, pts[i][3] * 0.52);
      }
    }
    ctx.fillStyle = PAL.leafHi;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i][1] <= cy - h * 0.02 && rng() > 0.32) {
        fillPixelEllipse(ctx, pts[i][0] - 3, pts[i][1] - 4, pts[i][2] * 0.34, pts[i][3] * 0.30);
      }
    }
  }

  // =========================================================================
  // 1. 3D-SHADED CYLINDRICAL BANG BAO LIGHTHOUSE (x: 902..934, y: 185..266)
  // =========================================================================
  function drawLighthouse(ctx) {
    const cx = 918;
    const bands = [
      { y0: 217, y1: 227, w0: 15, w1: 17, lit: PAL.lhWhiteLit, mid: PAL.lhWhiteMid, sh: PAL.lhWhiteShade },
      { y0: 227, y1: 240, w0: 17, w1: 20, lit: PAL.lhRedLit,   mid: PAL.lhRedMid,   sh: PAL.lhRedShade },
      { y0: 240, y1: 252, w0: 20, w1: 23, lit: PAL.lhWhiteLit, mid: PAL.lhWhiteMid, sh: PAL.lhWhiteShade },
      { y0: 252, y1: 266, w0: 23, w1: 26, lit: PAL.lhRedLit,   mid: PAL.lhRedMid,   sh: PAL.lhRedShade }
    ];

    // Stone base plinth
    fillPoly(ctx, [
      [cx - 15, 266], [cx + 15, 266], [cx + 14, 261], [cx - 14, 261]
    ], PAL.rockMid, PAL.ink);
    fillPoly(ctx, [
      [cx + 3, 266], [cx + 15, 266], [cx + 14, 261], [cx + 3, 261]
    ], PAL.rockDeep);

    // 3-tone cylindrical tower bands: sunlit left rim -> mid center -> cool shadow right
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      const hw0 = b.w0 * 0.5;
      const hw1 = b.w1 * 0.5;
      // Mid-tone body
      fillPoly(ctx, [
        [cx - hw0, b.y0], [cx + hw0, b.y0], [cx + hw1, b.y1], [cx - hw1, b.y1]
      ], b.mid);
      // Bright sunlit left edge
      fillPoly(ctx, [
        [cx - hw0, b.y0], [cx - hw0 * 0.25, b.y0], [cx - hw1 * 0.25, b.y1], [cx - hw1, b.y1]
      ], b.lit);
      // Cool shaded right cylinder curvature
      fillPoly(ctx, [
        [cx + hw0 * 0.22, b.y0], [cx + hw0, b.y0], [cx + hw1, b.y1], [cx + hw1 * 0.22, b.y1]
      ], b.sh);
      // Crisp outer contour & band divider
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - hw0, b.y0); ctx.lineTo(cx - hw1, b.y1);
      ctx.moveTo(cx + hw0, b.y0); ctx.lineTo(cx + hw1, b.y1);
      ctx.stroke();
    }

    // Recessed framed windows & arched wooden door
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 2, 231, 4, 6);
    ctx.fillStyle = PAL.lhGlass;
    ctx.fillRect(cx - 1, 232, 2, 4);

    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 2, 244, 4, 5);
    ctx.fillStyle = PAL.lhGlass;
    ctx.fillRect(cx - 1, 245, 2, 3);

    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 3, 257, 6, 9);
    ctx.fillStyle = PAL.woodDark;
    ctx.fillRect(cx - 2, 258, 4, 7);

    // Overhanging observation gallery platform with black railing pickets
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 13, 212, 26, 5);
    ctx.fillStyle = '#6c7a85';
    ctx.fillRect(cx - 12, 213, 16, 3);
    ctx.fillStyle = '#47535c';
    ctx.fillRect(cx + 4, 213, 8, 3);
    // Gallery top rail & tiny black railing pickets
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 12, 207, 24, 1);
    for (let rx = cx - 12; rx <= cx + 11; rx += 3) {
      ctx.fillRect(rx, 208, 1, 4);
    }

    // Clear glass lantern room with warm interior glow
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 8, 198, 16, 14);
    ctx.fillStyle = PAL.lhGlass;
    ctx.fillRect(cx - 6, 200, 12, 10);
    // Warm sunlit interior lamp glow
    ctx.fillStyle = PAL.lhLamp;
    ctx.fillRect(cx - 3, 201, 6, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 1, 203, 2, 4);
    // Vertical black mullions
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 3, 199, 1, 12);
    ctx.fillRect(cx + 2, 199, 1, 12);

    // Conical red cupola with 3D lit left / shaded right + spire finial
    fillPoly(ctx, [[cx, 187], [cx + 10, 199], [cx - 10, 199]], PAL.lhRedMid, PAL.ink);
    fillPoly(ctx, [[cx, 187], [cx - 2, 199], [cx - 9, 199]], PAL.lhRedLit);
    fillPoly(ctx, [[cx, 187], [cx + 10, 199], [cx + 2, 199]], PAL.lhRedShade);
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 1, 183, 2, 5);
    ctx.fillStyle = PAL.lhWhiteLit;
    ctx.fillRect(cx - 1, 182, 2, 2);
  }

  // =========================================================================
  // 2. ARCHITECTURAL PRIMITIVES: PLANK SIDING, SHUTTERED WINDOWS, X-STILTS
  // =========================================================================
  function drawPlankWall(ctx, pts, baseCol, hiCol, darkCol, plankCount) {
    fillPoly(ctx, pts, baseCol, PAL.ink);
    const n = plankCount || 8;
    // Vertical wooden plank siding & alternating plank tones
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const tx = pts[0][0] + (pts[1][0] - pts[0][0]) * t;
      const ty = pts[0][1] + (pts[1][1] - pts[0][1]) * t;
      const bx = pts[3][0] + (pts[2][0] - pts[3][0]) * t;
      const by = pts[3][1] + (pts[2][1] - pts[3][1]) * t;
      if (i % 3 === 0) {
        ctx.strokeStyle = hiCol;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(tx - 1, ty + 1); ctx.lineTo(bx - 1, by - 1); ctx.stroke();
      }
      ctx.strokeStyle = darkCol;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
    }
    // Deep roof-overhang shadow cast onto the top 4px of wall
    ctx.save();
    ctx.globalAlpha = 0.36;
    fillPoly(ctx, [
      pts[0], pts[1],
      [pts[1][0], pts[1][1] + 5], [pts[0][0], pts[0][1] + 5]
    ], PAL.ink);
    ctx.restore();
    // Crisp wall outline
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.stroke();
  }

  function drawFramedWindow(ctx, x, y, w, h, warmGlow) {
    // Timber window frame
    ctx.fillStyle = PAL.ink;
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = PAL.interiorDark;
    ctx.fillRect(x, y, w, h);
    if (warmGlow) {
      ctx.fillStyle = 'rgba(255, 226, 138, 0.42)';
      ctx.fillRect(x + 1, y + 1, w - 2, h - 3);
    }
    // Cross muntin
    ctx.fillStyle = PAL.woodDeep;
    ctx.fillRect(x + Math.floor(w * 0.5), y, 1, h);
    // Open side wooden shutters
    ctx.fillStyle = PAL.woodDark;
    ctx.fillRect(x - 3, y, 2, h);
    ctx.fillRect(x + w + 1, y, 2, h);
    // Sunlit window sill
    ctx.fillStyle = PAL.woodHi;
    ctx.fillRect(x - 2, y + h, w + 4, 2);
  }

  function drawStiltsWithBracing(ctx, x0, x1, topY, waterY, count, thickness, crossBrace) {
    const w = thickness || 3;
    ctx.save();
    ctx.globalAlpha = 0.42;
    fillPoly(ctx, [
      [x0 - 4, waterY - 4], [x1 + 6, waterY - 4],
      [x1 + 10, waterY + 12], [x0 - 8, waterY + 12]
    ], PAL.aoWater1);
    ctx.globalAlpha = 0.28;
    fillPoly(ctx, [
      [x0 + 4, waterY - 2], [x1 - 2, waterY - 2],
      [x1 + 2, waterY + 8], [x0, waterY + 8]
    ], PAL.aoWater2);
    ctx.restore();

    const step = count > 1 ? (x1 - x0) / (count - 1) : 0;
    const xs = [];
    for (let i = 0; i < count; i++) {
      const sx = Math.round(x0 + i * step);
      xs.push(sx);
      const h = Math.max(4, Math.round(waterY - topY));
      ctx.save();
      ctx.globalAlpha = 0.30;
      ctx.fillStyle = PAL.aoWater2;
      ctx.fillRect(sx, Math.round(waterY), w, Math.min(14, Math.round(h * 0.48)));
      ctx.restore();
      ctx.fillStyle = PAL.surfMid;
      ctx.fillRect(sx - 2, Math.round(waterY - 1), w + 4, 2);
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(sx - 1, Math.round(topY), w + 2, h);
      ctx.fillStyle = PAL.woodDeep;
      ctx.fillRect(sx, Math.round(topY), w, h);
      if (w >= 4) {
        ctx.fillStyle = PAL.woodDark;
        ctx.fillRect(sx, Math.round(topY), 2, h);
      }
    }

    ctx.fillStyle = PAL.woodDark;
    ctx.fillRect(Math.round(x0), Math.round(topY + 4), Math.round(x1 - x0), 3);

    if (crossBrace && xs.length >= 2) {
      ctx.strokeStyle = PAL.woodDeep;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < xs.length - 1; i += 2) {
        ctx.moveTo(xs[i], topY + 6); ctx.lineTo(xs[i + 1], waterY - 3);
        ctx.moveTo(xs[i + 1], topY + 6); ctx.lineTo(xs[i], waterY - 3);
      }
      ctx.stroke();
    }
  }

  function drawCorrugatedSlope(ctx, pts, mainCol, hiCol, darkCol, ribCount, patches) {
    fillPoly(ctx, pts, mainCol, PAL.ink);
    // Ridge highlight
    ctx.strokeStyle = hiCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] + 2, pts[0][1] + 2);
    ctx.lineTo(pts[1][0] - 2, pts[1][1] + 2);
    ctx.stroke();

    const n = ribCount || 12;
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const rx0 = pts[0][0] + (pts[1][0] - pts[0][0]) * t;
      const ry0 = pts[0][1] + (pts[1][1] - pts[0][1]) * t;
      const rx1 = pts[3][0] + (pts[2][0] - pts[3][0]) * t;
      const ry1 = pts[3][1] + (pts[2][1] - pts[3][1]) * t;
      ctx.strokeStyle = (i % 2 === 0) ? darkCol : hiCol;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(rx0, ry0); ctx.lineTo(rx1, ry1); ctx.stroke();
    }

    if (patches && patches.length) {
      for (let p = 0; p < patches.length; p++) {
        const pa = patches[p];
        function interp(t, s) {
          const topX = pts[0][0] + (pts[1][0] - pts[0][0]) * t;
          const topY = pts[0][1] + (pts[1][1] - pts[0][1]) * t;
          const botX = pts[3][0] + (pts[2][0] - pts[3][0]) * t;
          const botY = pts[3][1] + (pts[2][1] - pts[3][1]) * t;
          return [topX + (botX - topX) * s, topY + (botY - topY) * s];
        }
        fillPoly(ctx, [
          interp(pa.t0, pa.s0), interp(pa.t1, pa.s0),
          interp(pa.t1, pa.s1), interp(pa.t0, pa.s1)
        ], pa.col);
      }
    }

    // Crisp ridge cap & eave border
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.stroke();
  }

  function drawStripedAwning(ctx, x0, y0, x1, y1, depth, colA, colB) {
    const stripes = 7;
    for (let i = 0; i < stripes; i++) {
      const t0 = i / stripes;
      const t1 = (i + 1) / stripes;
      const ax0 = x0 + (x1 - x0) * t0;
      const ay0 = y0 + (y1 - y0) * t0;
      const ax1 = x0 + (x1 - x0) * t1;
      const ay1 = y0 + (y1 - y0) * t1;
      fillPoly(ctx, [
        [ax0, ay0], [ax1, ay1],
        [ax1 - 3, ay1 + depth], [ax0 - 3, ay0 + depth]
      ], (i % 2 === 0) ? colA : colB);
    }
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    ctx.lineTo(x1 - 3, y1 + depth); ctx.lineTo(x0 - 3, y0 + depth);
    ctx.closePath();
    ctx.stroke();
  }

  // Richly textured pitched gable-hip thatch roof (with bamboo ridge & optional SE wooden gable peak)
  function drawDetailedThatchRoof(ctx, x0, y0, w, h, hasGablePeak) {
    const split = x0 + Math.round(w * 0.48);
    const ridgeL = x0 + Math.round(w * 0.24);
    const ridgeR = x0 + Math.round(w * 0.68);
    const eaveL = y0 + h - 8;
    const eaveM = y0 + h + 4;
    const eaveR = y0 + h - 8;

    // Deep eave overhang shadow strip
    ctx.fillStyle = PAL.thatchDeep;
    fillPoly(ctx, [[x0 + 2, eaveL + 2], [split + 4, eaveM + 4], [x0 + w - 2, eaveR + 2], [split + 4, eaveM - 4]]);

    // Sunlit left thatch slope (#e6c373 -> #c79a4c)
    fillPoly(ctx, [
      [ridgeL, y0], [ridgeR, y0 + 2], [split + 4, eaveM], [x0, eaveL]
    ], PAL.thatchMid, PAL.ink);
    fillPoly(ctx, [
      [ridgeL, y0], [split + 6, y0 + 1], [split - 10, eaveM - 2], [x0, eaveL]
    ], PAL.thatchHi);

    // Shaded right gable-hip slope (#946b30 -> #5c3f1c)
    fillPoly(ctx, [
      [ridgeR, y0 + 2], [x0 + w, eaveR], [split + 4, eaveM]
    ], PAL.thatchShade, PAL.ink);

    // Layered horizontal shaggy straw courses & ochre tufts
    const courses = 6;
    for (let c = 1; c <= courses; c++) {
      const f = c / (courses + 0.35);
      const lx = ridgeL + (x0 - ridgeL) * f;
      const ly = y0 + (eaveL - y0) * f;
      const mx = ridgeR + (split + 4 - ridgeR) * f;
      const my = (y0 + 2) + (eaveM - (y0 + 2)) * f;
      const rx = ridgeR + (x0 + w - ridgeR) * f;
      const ry = (y0 + 2) + (eaveR - (y0 + 2)) * f;

      ctx.strokeStyle = PAL.thatchDeep;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(lx + 2, ly); ctx.lineTo(mx, my); ctx.lineTo(rx - 2, ry); ctx.stroke();

      for (let sx = Math.round(lx + 4); sx < Math.round(mx - 2); sx += 4) {
        const st = (sx - lx) / Math.max(1, mx - lx);
        const sy = ly + (my - ly) * st;
        ctx.fillStyle = ((sx + c * 3) % 3 === 0) ? PAL.thatchHi : PAL.thatchMid;
        ctx.fillRect(sx, Math.round(sy - 5), 2, 5);
      }
      for (let sx = Math.round(mx + 3); sx < Math.round(rx - 3); sx += 4) {
        const st = (sx - mx) / Math.max(1, rx - mx);
        const sy = my + (ry - my) * st;
        ctx.fillStyle = ((sx + c) % 2 === 0) ? PAL.thatchShade : PAL.thatchDeep;
        ctx.fillRect(sx, Math.round(sy - 5), 2, 5);
      }
    }

    // Triangular shaded wooden gable truss inset on SE right side for hero restaurant
    if (hasGablePeak) {
      const gxTop = ridgeR + 2;
      const gyTop = y0 + 18;
      const gxL = split + 10;
      const gyL = eaveM - 2;
      const gxR = x0 + w - 8;
      const gyR = eaveR - 2;
      fillPoly(ctx, [[gxTop, gyTop], [gxR, gyR], [gxL, gyL]], PAL.woodDeep, PAL.ink);
      // Gable rafters
      ctx.strokeStyle = PAL.woodLight;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gxTop, gyTop + 2); ctx.lineTo((gxL + gxR) * 0.5, (gyL + gyR) * 0.5);
      ctx.moveTo(gxL + 8, gyL - 4); ctx.lineTo(gxR - 8, gyR - 4);
      ctx.stroke();
      // Shaggy thatch brow over gable triangle
      ctx.strokeStyle = PAL.thatchHi;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gxL - 4, gyL + 1); ctx.lineTo(gxTop, gyTop - 2); ctx.lineTo(gxR + 4, gyR + 1); ctx.stroke();
    }

    // Shaggy notched straw eave fringe
    for (let i = 0; i < 16; i++) {
      const f = i / 16;
      const ex = Math.round(x0 + (split + 4 - x0) * f);
      const ey = Math.round(eaveL + (eaveM - eaveL) * f);
      ctx.fillStyle = (i % 2 === 0) ? PAL.thatchMid : PAL.thatchDeep;
      ctx.fillRect(ex, ey - 1, 3, 4 + (i % 3));
    }
    for (let i = 0; i < 14; i++) {
      const f = i / 14;
      const ex = Math.round((split + 4) + (x0 + w - (split + 4)) * f);
      const ey = Math.round(eaveM + (eaveR - eaveM) * f);
      ctx.fillStyle = (i % 2 === 0) ? PAL.thatchDeep : PAL.ink;
      ctx.fillRect(ex, ey - 1, 3, 4 + ((i + 1) % 3));
    }

    // Clear bamboo ridge beam
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(ridgeL - 2, y0); ctx.lineTo(ridgeR + 2, y0 + 2); ctx.stroke();
    ctx.strokeStyle = PAL.thatchHi;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(ridgeL - 2, y0); ctx.lineTo(ridgeR + 2, y0 + 2); ctx.stroke();
  }

  function drawAllStiltHouses(ctx) {
    // -----------------------------------------------------------------------
    // NE PIER NORTH SIDE (4 houses, back-to-front — plank siding, framed windows, X-stilts!)
    // -----------------------------------------------------------------------

    // House 1: Warm tan/gold-roof stilt house (x: 725..800, y: 246..294)
    drawStiltsWithBracing(ctx, 732, 792, 276, 294, 4, 3, true);
    drawPlankWall(ctx, [[732, 263], [768, 268], [768, 282], [732, 277]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 6);
    drawPlankWall(ctx, [[768, 268], [794, 262], [794, 276], [768, 282]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 4);
    drawFramedWindow(ctx, 740, 268, 9, 7, true);
    drawFramedWindow(ctx, 754, 270, 8, 7, false);
    drawFramedWindow(ctx, 776, 268, 8, 8, true);
    drawCorrugatedSlope(ctx, [
      [740, 246], [786, 248], [800, 264], [725, 263]
    ], PAL.tanRoofMid, PAL.tanRoofHi, PAL.tanRoofDark, 10);

    // House 2: Terracotta-red roof stilt house (x: 672..755, y: 256..308)
    drawStiltsWithBracing(ctx, 680, 746, 286, 308, 4, 3, true);
    drawPlankWall(ctx, [[678, 273], [718, 278], [718, 294], [678, 289]], PAL.woodLight, PAL.woodHi, PAL.woodDark, 7);
    drawPlankWall(ctx, [[718, 278], [748, 272], [748, 288], [718, 294]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 5);
    drawFramedWindow(ctx, 686, 278, 10, 8, false);
    drawFramedWindow(ctx, 702, 280, 9, 8, true);
    // Open doorway on right facade
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(726, 277, 10, 13);
    ctx.fillStyle = PAL.lanternGlow; ctx.fillRect(729, 279, 4, 3);
    drawCorrugatedSlope(ctx, [
      [690, 256], [738, 258], [755, 275], [672, 273]
    ], PAL.terraMid, PAL.terraHi, PAL.terraDark, 11);

    // House 3: Galvanized blue-grey corrugated roof stilt house (x: 615..705, y: 268..322)
    drawStiltsWithBracing(ctx, 622, 696, 298, 322, 5, 3, true);
    drawPlankWall(ctx, [[622, 286], [666, 292], [666, 309], [622, 303]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 8);
    drawPlankWall(ctx, [[666, 292], [698, 285], [698, 302], [666, 309]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 5);
    drawFramedWindow(ctx, 631, 292, 11, 9, true);
    drawFramedWindow(ctx, 649, 294, 10, 9, false);
    // Small front porch railing
    ctx.fillStyle = PAL.woodLight; ctx.fillRect(668, 299, 28, 2);
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(676, 290, 11, 13);
    drawCorrugatedSlope(ctx, [
      [632, 268], [686, 270], [705, 288], [615, 286]
    ], PAL.galvMid, PAL.galvHi, PAL.galvDark, 12);

    // House 4: Corrugated rust/brown stilt shop (x: 530..645, y: 280..340)
    drawStiltsWithBracing(ctx, 538, 636, 316, 342, 6, 4, true);
    drawPlankWall(ctx, [[538, 303], [596, 310], [596, 328], [538, 321]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 9);
    drawPlankWall(ctx, [[596, 310], [636, 302], [636, 320], [596, 328]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 6);
    drawFramedWindow(ctx, 548, 308, 12, 9, false);
    drawFramedWindow(ctx, 568, 310, 12, 9, true);
    // Open storefront & striped awning on right side
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(602, 308, 28, 16);
    ctx.fillStyle = PAL.lanternGlow; ctx.fillRect(610, 310, 10, 4);
    drawStripedAwning(ctx, 598, 305, 636, 301, 6, '#c95c48', '#f5efe0');
    drawCorrugatedSlope(ctx, [
      [554, 280], [620, 282], [645, 305], [530, 303]
    ], PAL.rustMid, PAL.rustHi, PAL.rustDark, 14, [
      { t0: 0.25, t1: 0.45, s0: 0.2, s1: 0.75, col: PAL.tanRoofMid },
      { t0: 0.62, t1: 0.78, s0: 0.35, s1: 0.85, col: PAL.galvMid }
    ]);

    // -----------------------------------------------------------------------
    // NE PIER SOUTH SIDE (1 house)
    // -----------------------------------------------------------------------
    // House 5: Small green-grey roof stilt pavilion (x: 762..832, y: 278..332)
    drawStiltsWithBracing(ctx, 770, 824, 308, 332, 4, 3, true);
    drawPlankWall(ctx, [[770, 295], [802, 300], [802, 315], [770, 310]], PAL.woodLight, PAL.woodHi, PAL.woodDark, 6);
    drawPlankWall(ctx, [[802, 300], [824, 294], [824, 309], [802, 315]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 4);
    drawFramedWindow(ctx, 778, 299, 11, 9, true);
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(808, 299, 10, 11);
    // Veranda rail along south deck
    ctx.fillStyle = PAL.woodLight; ctx.fillRect(770, 307, 54, 2);
    drawCorrugatedSlope(ctx, [
      [776, 278], [818, 280], [832, 296], [762, 294]
    ], PAL.sageRoofMid, PAL.sageRoofHi, PAL.sageRoofDark, 10);

    // -----------------------------------------------------------------------
    // MAIN DIAGONAL PIER NE SIDE (4 houses — clean 2:1 isometric pitched gables!)
    // -----------------------------------------------------------------------

    // House 6: Golden thatch-roof village hut (x: 678..782, y: 314..382)
    drawStiltsWithBracing(ctx, 688, 770, 356, 382, 5, 4, true);
    drawPlankWall(ctx, [[688, 341], [736, 348], [736, 366], [688, 359]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 8);
    drawPlankWall(ctx, [[736, 348], [770, 340], [770, 358], [736, 366]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 5);
    drawFramedWindow(ctx, 700, 346, 14, 12, true);
    drawDetailedThatchRoof(ctx, 678, 314, 104, 30, false);

    // House 7: Striped rust-and-galvanized corrugated shop (x: 730..865, y: 334..424)
    drawStiltsWithBracing(ctx, 742, 854, 392, 424, 6, 4, true);
    drawPlankWall(ctx, [[742, 366], [802, 384], [802, 412], [742, 394]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 9);
    drawPlankWall(ctx, [[802, 384], [854, 370], [854, 398], [802, 412]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 7);
    // Warm lit open shopfront & hanging colorful souvenirs
    fillPoly(ctx, [[748, 374], [796, 388], [796, 408], [748, 394]], PAL.interiorDark);
    ctx.fillStyle = PAL.lanternGlow; ctx.fillRect(768, 381, 8, 4);
    ctx.fillStyle = '#e07a5f'; ctx.fillRect(753, 387, 8, 10);
    ctx.fillStyle = '#4ea89e'; ctx.fillRect(764, 390, 8, 10);
    ctx.fillStyle = '#f0c854'; ctx.fillRect(775, 393, 8, 10);
    ctx.fillStyle = '#d96c82'; ctx.fillRect(786, 396, 7, 10);
    drawStripedAwning(ctx, 744, 367, 799, 384, 9, '#d96857', '#f5efe0');
    drawFramedWindow(ctx, 818, 382, 16, 11, true);
    // Clean 2:1 pitched gable roof + wooden gable triangle facing right
    fillPoly(ctx, [[828, 348], [858, 370], [802, 384]], PAL.woodDeep, PAL.ink);
    drawCorrugatedSlope(ctx, [
      [756, 336], [828, 348], [802, 384], [730, 366]
    ], PAL.galvMid, PAL.galvHi, PAL.galvDark, 14, [
      { t0: 0.16, t1: 0.40, s0: 0.08, s1: 0.92, col: PAL.rustMid },
      { t0: 0.58, t1: 0.80, s0: 0.12, s1: 0.88, col: PAL.rustDark }
    ]);

    // House 8: Galvanized & teal corrugated shop (x: 794..938, y: 360..464)
    drawStiltsWithBracing(ctx, 808, 930, 428, 464, 6, 4, true);
    drawPlankWall(ctx, [[808, 396], [872, 418], [872, 448], [808, 426]], PAL.woodLight, PAL.woodHi, PAL.woodDark, 10);
    drawPlankWall(ctx, [[872, 418], [930, 402], [930, 434], [872, 448]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 8);
    // Warm lit open storefront & striped turquoise/cream awning
    fillPoly(ctx, [[814, 406], [864, 422], [864, 443], [814, 425]], PAL.interiorDark);
    ctx.fillStyle = PAL.lanternGlow; ctx.fillRect(832, 413, 10, 5);
    ctx.fillStyle = '#f0c854'; ctx.fillRect(819, 419, 8, 9);
    ctx.fillStyle = '#e07a5f'; ctx.fillRect(830, 422, 8, 9);
    ctx.fillStyle = '#6ec4b0'; ctx.fillRect(842, 426, 8, 9);
    drawStripedAwning(ctx, 810, 398, 868, 417, 10, '#3e9eb0', '#f5efe0');
    // Framed doorway, shuttered window & red-white lifebuoy ring on right wall
    ctx.fillStyle = PAL.interiorMid; ctx.fillRect(882, 418, 15, 23);
    ctx.strokeStyle = PAL.ink; ctx.strokeRect(882, 418, 15, 23);
    drawFramedWindow(ctx, 906, 412, 15, 11, false);
    ctx.fillStyle = PAL.lhRedMid; fillPixelDisc(ctx, 916, 431, 5);
    ctx.fillStyle = PAL.lhWhiteLit; fillPixelDisc(ctx, 916, 431, 2);
    // Clean 2:1 pitched gable roof + triangular wooden gable truss facing right
    fillPoly(ctx, [[898, 376], [936, 402], [872, 418]], PAL.woodDeep, PAL.ink);
    drawCorrugatedSlope(ctx, [
      [822, 360], [898, 376], [872, 418], [794, 396]
    ], PAL.galvMid, PAL.galvHi, PAL.galvDark, 15, [
      { t0: 0.34, t1: 0.56, s0: 0.1, s1: 0.9, col: PAL.tealRoofMid },
      { t0: 0.68, t1: 0.86, s0: 0.18, s1: 0.85, col: PAL.rustMid }
    ]);

    // House 9: SE RIGHT SEAFOOD PAVILION (x: 906..1080, y: 382..504)
    // Geometrically clean 2:1 isometric pitched gable roof (parallel ridge & eaves, triangular wooden gable truss facing right!)
    drawStiltsWithBracing(ctx, 916, 1068, 462, 506, 7, 5, true);
    // Open wooden dining deck floor
    fillPoly(ctx, [
      [912, 452], [998, 480], [1072, 460], [988, 434]
    ], PAL.woodLight, PAL.ink);
    // Shaded open pavilion interior
    fillPoly(ctx, [
      [918, 418], [998, 444], [1066, 426], [1066, 460], [998, 478], [918, 452]
    ], 'rgba(42, 30, 23, 0.72)');
    // Wooden dining tables, stools & warm hanging lanterns inside
    const pavTables = [[942, 444], [986, 456], [1028, 446]];
    for (let i = 0; i < pavTables.length; i++) {
      const tx = pavTables[i][0], ty = pavTables[i][1];
      ctx.fillStyle = PAL.woodHi; ctx.fillRect(tx, ty, 24, 5);
      ctx.fillStyle = PAL.woodDeep;
      ctx.fillRect(tx + 3, ty + 5, 3, 12);
      ctx.fillRect(tx + 18, ty + 5, 3, 12);
      // Small wooden dining stools
      ctx.fillStyle = PAL.woodMid;
      ctx.fillRect(tx - 6, ty + 7, 5, 7);
      ctx.fillRect(tx + 25, ty + 7, 5, 7);
      ctx.fillStyle = PAL.lanternGlow;
      ctx.fillRect(tx + 9, ty - 15, 5, 5);
    }
    // Support posts & 2-sided railings
    const pavPosts = [[918, 452], [958, 466], [998, 478], [1034, 469], [1066, 460]];
    for (let i = 0; i < pavPosts.length; i++) {
      const px = pavPosts[i][0], py = pavPosts[i][1];
      ctx.fillStyle = PAL.ink; ctx.fillRect(px - 1, py - 38, 6, 40);
      ctx.fillStyle = PAL.woodMid; ctx.fillRect(px, py - 37, 4, 38);
    }
    ctx.strokeStyle = PAL.woodDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(918, 440); ctx.lineTo(998, 466); ctx.lineTo(1066, 448);
    ctx.moveTo(918, 448); ctx.lineTo(998, 474); ctx.lineTo(1066, 456);
    ctx.stroke();

    // Red-and-white striped cloth valance awning under the right eave!
    drawStripedAwning(ctx, 998, 446, 1068, 428, 7, '#c9453b', '#f5efe0');

    // Clean triangular wooden gable truss facing right: peak (1026, 406), left eave (996, 446), right eave (1072, 426)
    fillPoly(ctx, [[1026, 406], [1072, 426], [996, 446]], PAL.woodDeep, PAL.ink);
    ctx.strokeStyle = PAL.woodLight;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1026, 408); ctx.lineTo(1034, 436);
    ctx.moveTo(1010, 434); ctx.lineTo(1056, 422);
    ctx.stroke();

    // Clean 2:1 isometric pitched corrugated zinc & rust-patched roof (strictly parallel ridge & front eave!)
    // Ridge: (940, 380) -> (1026, 406)  [dx=86, dy=26]
    // Front eave: (904, 418) -> (996, 446) [dx=92, dy=28]
    drawCorrugatedSlope(ctx, [
      [940, 380], [1026, 406], [996, 446], [904, 418]
    ], PAL.rustMid, PAL.rustHi, PAL.rustDark, 16, [
      { t0: 0.14, t1: 0.34, s0: 0.10, s1: 0.78, col: PAL.galvMid },
      { t0: 0.44, t1: 0.64, s0: 0.22, s1: 0.88, col: PAL.tanRoofMid },
      { t0: 0.72, t1: 0.90, s0: 0.12, s1: 0.72, col: PAL.galvDark }
    ]);
    // Crisp dark timber bargeboard along right gable roofline
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(996, 446); ctx.lineTo(1026, 406); ctx.lineTo(1076, 428);
    ctx.stroke();

    // -----------------------------------------------------------------------
    // MAIN DIAGONAL PIER SW SIDE (2 houses, back-to-front)
    // -----------------------------------------------------------------------

    // House 10: Galvanized corrugated stilt house (x: 560..702, y: 378..475)
    drawStiltsWithBracing(ctx, 566, 694, 446, 480, 7, 4, true);
    for (let st = 0; st < 6; st++) {
      ctx.fillStyle = PAL.woodMid; ctx.fillRect(584 + st * 2, 448 + st * 5, 18, 3);
      ctx.fillStyle = PAL.ink; ctx.fillRect(584 + st * 2, 451 + st * 5, 18, 1);
    }
    fillPoly(ctx, [[562, 444], [610, 444], [610, 452], [562, 452]], PAL.woodLight, PAL.ink);
    ctx.fillStyle = PAL.woodDeep;
    ctx.fillRect(566, 418, 3, 28);
    ctx.fillRect(602, 418, 3, 28);
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(568, 422); ctx.quadraticCurveTo(585, 428, 603, 422); ctx.stroke();
    ctx.fillStyle = '#f2f0e8'; ctx.fillRect(573, 424, 7, 9);
    ctx.fillStyle = '#e07a5f'; ctx.fillRect(583, 425, 7, 8);
    ctx.fillStyle = '#5eb0c4'; ctx.fillRect(592, 424, 7, 9);

    drawPlankWall(ctx, [[604, 410], [658, 420], [658, 454], [604, 444]], PAL.woodLight, PAL.woodHi, PAL.woodDark, 8);
    drawPlankWall(ctx, [[658, 420], [696, 408], [696, 442], [658, 454]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 6);
    drawFramedWindow(ctx, 616, 420, 14, 11, false);
    drawFramedWindow(ctx, 638, 424, 13, 11, true);
    ctx.fillStyle = PAL.lhWhiteLit; fillPixelDisc(ctx, 636, 446, 4);
    ctx.fillStyle = PAL.galvDark; fillPixelDisc(ctx, 636, 446, 2);
    fillPoly(ctx, [[672, 386], [700, 408], [658, 422]], PAL.woodDeep, PAL.ink);
    drawCorrugatedSlope(ctx, [
      [602, 378], [672, 386], [658, 422], [566, 412]
    ], PAL.galvMid, PAL.galvHi, PAL.galvDark, 13, [
      { t0: 0.55, t1: 0.74, s0: 0.18, s1: 0.78, col: PAL.rustMid }
    ]);

    // House 11: HERO PITCHED GABLE-HIP THATCHED STILT RESTAURANT (x: 644..810, y: 416..562)
    drawStiltsWithBracing(ctx, 656, 796, 514, 562, 7, 5, true);

    // 2-sided angled wooden veranda floor
    fillPoly(ctx, [
      [650, 506], [732, 526], [802, 508], [724, 490]
    ], PAL.woodLight, PAL.ink);
    fillPoly(ctx, [
      [656, 462], [732, 480], [796, 464], [796, 508], [732, 524], [656, 506]
    ], 'rgba(42, 30, 23, 0.76)');

    // Clear seated diners at wooden tables with white plates & cups
    const restTables = [[680, 496], [736, 504]];
    for (let i = 0; i < restTables.length; i++) {
      const tx = restTables[i][0], ty = restTables[i][1];
      ctx.fillStyle = PAL.woodHi; ctx.fillRect(tx, ty, 32, 6);
      // Plates & cups on table
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tx + 4, ty - 2, 7, 3);
      ctx.fillRect(tx + 19, ty - 2, 7, 3);
      ctx.fillStyle = '#6ec4b0';
      ctx.fillRect(tx + 13, ty - 3, 3, 4);
      // Table legs
      ctx.fillStyle = PAL.woodDeep;
      ctx.fillRect(tx + 4, ty + 6, 3, 12);
      ctx.fillRect(tx + 25, ty + 6, 3, 12);
      // Seated diners (head, hair, shirt)
      ctx.fillStyle = i === 0 ? '#e87854' : '#4ea89e';
      ctx.fillRect(tx - 9, ty - 8, 8, 12);
      ctx.fillStyle = '#f0c49a'; ctx.fillRect(tx - 8, ty - 14, 6, 6);
      ctx.fillStyle = '#3d2e26'; ctx.fillRect(tx - 8, ty - 15, 6, 2);

      ctx.fillStyle = i === 0 ? '#f0c854' : '#d96c82';
      ctx.fillRect(tx + 33, ty - 8, 8, 12);
      ctx.fillStyle = '#ecc29b'; ctx.fillRect(tx + 34, ty - 14, 6, 6);
      ctx.fillStyle = '#3d2e26'; ctx.fillRect(tx + 34, ty - 15, 6, 2);

      // Hanging warm bamboo lantern
      ctx.fillStyle = PAL.lanternGlow; ctx.fillRect(tx + 13, ty - 22, 6, 6);
    }

    // 2-sided angled veranda corner posts & baluster railings
    const rPosts = [[654, 506], [692, 516], [732, 526], [766, 517], [796, 508]];
    for (let i = 0; i < rPosts.length; i++) {
      const px = rPosts[i][0], py = rPosts[i][1];
      ctx.fillStyle = PAL.ink; ctx.fillRect(px - 1, py - 44, 6, 46);
      ctx.fillStyle = PAL.woodMid; ctx.fillRect(px, py - 43, 4, 44);
    }
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(654, 492); ctx.lineTo(732, 512); ctx.lineTo(796, 494);
    ctx.moveTo(654, 502); ctx.lineTo(732, 522); ctx.lineTo(796, 504);
    ctx.stroke();
    ctx.strokeStyle = PAL.woodLight;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(654, 492); ctx.lineTo(732, 512); ctx.lineTo(796, 494);
    ctx.moveTo(654, 502); ctx.lineTo(732, 522); ctx.lineTo(796, 504);
    ctx.stroke();
    for (let i = 1; i < 11; i++) {
      const f = i / 11;
      ctx.fillStyle = PAL.woodDark;
      ctx.fillRect(Math.round(654 + (732 - 654) * f), Math.round(492 + (512 - 492) * f), 2, 14);
    }
    for (let i = 1; i < 9; i++) {
      const f = i / 9;
      ctx.fillStyle = PAL.woodDeep;
      ctx.fillRect(Math.round(732 + (796 - 732) * f), Math.round(512 + (494 - 512) * f), 2, 14);
    }

    // Wooden swim ladder descending into the water
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(796, 508); ctx.lineTo(806, 560);
    ctx.moveTo(810, 508); ctx.lineTo(820, 560);
    ctx.stroke();
    ctx.strokeStyle = PAL.woodMid;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(796, 508); ctx.lineTo(806, 560);
    ctx.moveTo(810, 508); ctx.lineTo(820, 560);
    ctx.stroke();
    for (let r = 0; r < 6; r++) {
      ctx.fillStyle = PAL.woodHi;
      ctx.fillRect(Math.round(797 + r * 1.6), Math.round(514 + r * 7.5), 14, 2);
    }

    // Hero pitched gable-hip thatched roof with bamboo ridge & SE wooden gable truss
    drawDetailedThatchRoof(ctx, 644, 416, 166, 58, true);
  }

  // =========================================================================
  // 3. TWO THATCHED BEACH HUTS (hammock & loungers owned by Worker 2)
  // =========================================================================
  function drawBeachHutsAndProps(ctx) {
    // Upper-right beach hut (x: 138..210, y: 278..330)
    drawStiltsWithBracing(ctx, 146, 200, 316, 330, 4, 3, false);
    drawPlankWall(ctx, [[146, 299], [180, 303], [180, 318], [146, 314]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 6);
    drawPlankWall(ctx, [[180, 303], [200, 298], [200, 313], [180, 318]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 4);
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(156, 304, 14, 13);
    drawDetailedThatchRoof(ctx, 138, 276, 72, 26, false);

    // Left beach hut (x: 10..98, y: 310..378)
    drawStiltsWithBracing(ctx, 18, 88, 360, 378, 5, 4, false);
    drawPlankWall(ctx, [[18, 338], [62, 344], [62, 364], [18, 358]], PAL.woodMid, PAL.woodLight, PAL.woodDeep, 7);
    drawPlankWall(ctx, [[62, 344], [88, 338], [88, 358], [62, 364]], PAL.woodDark, PAL.woodMid, PAL.woodDeep, 5);
    ctx.fillStyle = PAL.interiorDark; ctx.fillRect(30, 344, 18, 17);
    ctx.fillStyle = PAL.woodLight;
    ctx.fillRect(58, 358, 28, 4);
    ctx.fillRect(64, 364, 14, 3);
    ctx.fillRect(66, 369, 14, 3);
    drawDetailedThatchRoof(ctx, 10, 308, 88, 34, false);
  }

  // =========================================================================
  // 4. ORGANIC TROPICAL JUNGLE CANOPY, THICKENED PALMS & SW FERNS/BOULDERS
  // =========================================================================
  function drawCoconutPalm(ctx, baseX, baseY, crownX, crownY, trunkW, frondLen, scale, hero) {
    const s = scale || 1;
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#3d4d32';
    fillPoly(ctx, [
      [baseX - 8 * s, baseY + 2], [baseX + 26 * s, baseY - 2],
      [baseX + 34 * s, baseY + 6], [baseX, baseY + 7]
    ]);
    ctx.restore();

    const ctrlX = (baseX + crownX) * 0.5 - (crownX - baseX) * 0.25;
    const ctrlY = (baseY + crownY) * 0.5 - 10 * s;
    const steps = hero ? 22 : 16;
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = (i + 1) / steps;
      const x0 = (1 - t0) * (1 - t0) * baseX + 2 * (1 - t0) * t0 * ctrlX + t0 * t0 * crownX;
      const y0 = (1 - t0) * (1 - t0) * baseY + 2 * (1 - t0) * t0 * ctrlY + t0 * t0 * crownY;
      const x1 = (1 - t1) * (1 - t1) * baseX + 2 * (1 - t1) * t1 * ctrlX + t1 * t1 * crownX;
      const y1 = (1 - t1) * (1 - t1) * baseY + 2 * (1 - t1) * t1 * ctrlY + t1 * t1 * crownY;
      const w = Math.max(2, Math.round(trunkW * (1 - t0 * 0.42)));

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = w + 2.5;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();

      ctx.strokeStyle = (i % 2 === 0) ? PAL.trunkMid : PAL.trunkDark;
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();

      ctx.strokeStyle = PAL.trunkHi;
      ctx.lineWidth = Math.max(1, Math.round(w * 0.35));
      ctx.beginPath(); ctx.moveTo(x0 - w * 0.25, y0); ctx.lineTo(x1 - w * 0.25, y1); ctx.stroke();
    }

    const nuts = [[-3, 3], [3, 4], [0, 6], [-5, 6]];
    for (let n = 0; n < nuts.length; n++) {
      ctx.fillStyle = PAL.ink;
      fillPixelDisc(ctx, crownX + nuts[n][0] * s, crownY + nuts[n][1] * s, Math.max(2, 3.2 * s));
      ctx.fillStyle = PAL.woodDark;
      fillPixelDisc(ctx, crownX + nuts[n][0] * s, crownY + nuts[n][1] * s, Math.max(1, 2.2 * s));
    }

    const angles = hero
      ? [-2.95, -2.55, -2.15, -1.72, -1.25, -0.78, -0.32, 0.12, 0.56, 1.02, 2.55]
      : [-2.75, -2.25, -1.75, -1.15, -0.55, -0.1, 0.38, 0.85, 2.55];

    for (let a = 0; a < angles.length; a++) {
      const ang = angles[a];
      const len = frondLen * (0.86 + ((a * 37) % 10) * 0.026);
      const midX = crownX + Math.cos(ang) * len * 0.54;
      const midY = crownY + Math.sin(ang) * len * 0.40 - 8 * s;
      const tipX = crownX + Math.cos(ang) * len;
      const tipY = crownY + Math.sin(ang) * len * 0.56 + 16 * s;

      const leaflets = hero ? 16 : 11;
      for (let f = 1; f <= leaflets; f++) {
        const ft = f / leaflets;
        const fx = (1 - ft) * (1 - ft) * crownX + 2 * (1 - ft) * ft * midX + ft * ft * tipX;
        const fy = (1 - ft) * (1 - ft) * crownY + 2 * (1 - ft) * ft * midY + ft * ft * tipY;
        const droop = (1 - Math.abs(ft - 0.48) * 1.35) * (hero ? 18 * s : 12 * s);
        const dir = Math.cos(ang) >= 0 ? 1 : -1;

        ctx.strokeStyle = PAL.leafDeep;
        ctx.lineWidth = Math.max(2, (hero ? 4.2 : 3) * s);
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - dir * 4 * s, fy + droop); ctx.stroke();

        ctx.strokeStyle = PAL.leafMid;
        ctx.lineWidth = Math.max(1.5, (hero ? 3.0 : 2) * s);
        ctx.beginPath(); ctx.moveTo(fx, fy - 1); ctx.lineTo(fx - dir * 3 * s, fy + droop * 0.82); ctx.stroke();

        if (ang < -0.35 || f % 2 === 0) {
          ctx.strokeStyle = (ang < -1.0) ? PAL.leafSun : PAL.leafLight;
          ctx.lineWidth = Math.max(1, (hero ? 1.8 : 1.2) * s);
          ctx.beginPath(); ctx.moveTo(fx, fy - 1.5); ctx.lineTo(fx - dir * 2 * s, fy + droop * 0.48); ctx.stroke();
        }
      }

      ctx.strokeStyle = (ang < -0.5) ? PAL.leafSun : PAL.leafLight;
      ctx.lineWidth = Math.max(1.5, (hero ? 2.6 : 2.0) * s);
      ctx.beginPath(); ctx.moveTo(crownX, crownY); ctx.quadraticCurveTo(midX, midY, tipX, tipY); ctx.stroke();
    }
  }

  function drawTropicalFernFrond(ctx, bx, by, ang, len, colDark, colMid, colHi) {
    const tipX = bx + Math.cos(ang) * len;
    const tipY = by + Math.sin(ang) * len;
    const midX = (bx + tipX) * 0.5;
    const midY = (by + tipY) * 0.5 - 6;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang);

    const pairs = 9;
    for (let i = 1; i <= pairs; i++) {
      const t = i / (pairs + 1);
      const px = (1 - t) * (1 - t) * bx + 2 * (1 - t) * t * midX + t * t * tipX;
      const py = (1 - t) * (1 - t) * by + 2 * (1 - t) * t * midY + t * t * tipY;
      const span = (1 - Math.abs(t - 0.35) * 1.1) * (len * 0.24);
      ctx.strokeStyle = colDark;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(px + nx * span, py + ny * span + 2);
      ctx.moveTo(px, py); ctx.lineTo(px - nx * span, py - ny * span + 2);
      ctx.stroke();

      ctx.strokeStyle = i < 5 ? colMid : colHi;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(px + nx * span * 0.85, py + ny * span * 0.85);
      ctx.moveTo(px, py); ctx.lineTo(px - nx * span * 0.85, py - ny * span * 0.85);
      ctx.stroke();
    }
    ctx.strokeStyle = colHi;
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(midX, midY, tipX, tipY); ctx.stroke();
  }

  function drawJungleAndPalms(ctx) {
    const rng = makeRng(77123);

    // Dense organic multi-cluster tropical foliage along NW foothills (x: 0..460, y: 165..310)
    const bushClusters = [
      [18, 224, 68, 36], [66, 212, 74, 38], [122, 206, 70, 36], [174, 214, 66, 34],
      [230, 226, 62, 32], [282, 224, 58, 30], [330, 228, 54, 28], [376, 226, 50, 26],
      [24, 272, 70, 38], [82, 264, 70, 36], [138, 256, 64, 34], [198, 258, 54, 30],
      [252, 252, 48, 26], [302, 246, 44, 24]
    ];
    for (let i = 0; i < bushClusters.length; i++) {
      const b = bushClusters[i];
      drawLeafCluster(ctx, b[0], b[1], b[2], b[3], rng);
    }

    // Leaning coconut palms along crescent beach
    drawCoconutPalm(ctx, 292, 252, 304, 202, 4, 28, 0.55, false);
    drawCoconutPalm(ctx, 248, 272, 234, 210, 5, 34, 0.65, false);
    drawCoconutPalm(ctx, 204, 304, 242, 254, 6, 42, 0.78, false);
    drawCoconutPalm(ctx, 188, 288, 196, 218, 5, 38, 0.72, false);
    drawCoconutPalm(ctx, 94,  394, 126, 274, 8, 56, 0.96, false);
    drawCoconutPalm(ctx, 12,  398, 42,  258, 9, 62, 1.04, false);

    for (let i = 0; i < 10; i++) {
      drawLeafCluster(ctx, rng() * 175, 272 + rng() * 48, 34, 20, rng);
    }

    // Hero foreground framing coconut palms, serrated ferns & faceted SW boulders
    drawCoconutPalm(ctx, 116, 718, 162, 556, 13, 92, 1.32, true);
    drawCoconutPalm(ctx, 24,  718, 56,  486, 15, 106, 1.48, true);

    const fgRocks = [
      [196, 684, 36, 22, true],
      [154, 698, 38, 24, true],
      [96,  706, 42, 22, true],
      [38,  708, 44, 24, true]
    ];
    for (let i = 0; i < fgRocks.length; i++) {
      drawFacetedBoulder(ctx, fgRocks[i][0], fgRocks[i][1], fgRocks[i][2], fgRocks[i][3], fgRocks[i][4]);
    }

    fillPoly(ctx, [
      [0, 610], [48, 636], [108, 668], [164, 690], [228, 706],
      [238, 720], [0, 720]
    ], PAL.leafCrevice);

    const fernAnchors = [
      [6, 650, -1.9, 58], [12, 654, -1.2, 66], [18, 662, -0.55, 62],
      [44, 678, -2.1, 56], [52, 682, -1.35, 64], [58, 688, -0.6, 58],
      [96, 698, -2.2, 52], [104, 700, -1.45, 58], [112, 702, -0.65, 54],
      [152, 710, -2.1, 46], [164, 712, -1.3, 52], [178, 714, -0.55, 48],
      [212, 716, -1.6, 38], [220, 718, -0.8, 36]
    ];
    for (let i = 0; i < fernAnchors.length; i++) {
      const f = fernAnchors[i];
      drawTropicalFernFrond(
        ctx, f[0], f[1], f[2], f[3],
        PAL.leafDeep, PAL.leafMid, (i % 2 === 0) ? PAL.leafLight : PAL.leafSun
      );
    }

    const broadLeaves = [
      [28, 698, 22, 14, -0.4], [76, 708, 24, 15, -0.2],
      [132, 712, 22, 13, 0.15], [14, 622, 18, 12, -0.8]
    ];
    for (let i = 0; i < broadLeaves.length; i++) {
      const l = broadLeaves[i];
      ctx.save();
      ctx.translate(l[0], l[1]);
      ctx.rotate(l[4]);
      fillPoly(ctx, [
        [-l[2], 0], [-l[2] * 0.5, -l[3]], [l[2] * 0.3, -l[3] * 0.85],
        [l[2], 0], [l[2] * 0.3, l[3] * 0.85], [-l[2] * 0.5, l[3]]
      ], PAL.leafMid, PAL.ink);
      ctx.strokeStyle = PAL.leafSun;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-l[2] * 0.7, 0); ctx.lineTo(l[2] * 0.8, 0); ctx.stroke();
      ctx.restore();
    }
  }

  // =========================================================================
  // EXPORT PASS 2
  // =========================================================================
  PixelCity.CityPasses.bangBaoPass2 = function (ctx, mask, cfg, kits) {
    ctx.imageSmoothingEnabled = false;
    drawLighthouse(ctx);
    drawAllStiltHouses(ctx);
    drawBeachHutsAndProps(ctx);
    drawJungleAndPalms(ctx);
  };
})(window);
