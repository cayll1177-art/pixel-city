/* ==========================================================================
   World Pack: Niagara Falls — backdrop-pass1.js (Iteration 5 Masterpiece)
   Pass 1:
   - Atmospheric sky & tall asymmetrical sunlit cumulus towers
   - Brightened sunlit upper Niagara River rapids (#7ea5a4-#9ebec0 base,
     dense horizontal #c8dede/#eaf3f3 breaks & #4e7874 crevices)
   - Soft, Layered Swirling Seafoam Currents in Plunge Pool & Lower River
     (x=440..940, y=455..700): ZERO spiderweb/lightning lines! Broad, smooth,
     horizontally-stretched concentric feathered seafoam currents (#85b1ad ->
     #b4d3cf -> #e8f2f2 over #4a7d8a deep water) flowing continuously from
     the mist base around the SE parapet out toward the SW river
   - Broad, frothy, feathered V-wake underlays strictly behind both Maid of
     the Mist boats
   - SE Promenade base shifted ~25-35px up-left along reference spline
     (675,720 -> 880,625 -> 1000,560 -> 1075,495 -> 1195,460)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  PixelCity.CityPasses = PixelCity.CityPasses || {};

  function makeRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function fillPoly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    if (col) ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  }

  function fillPixelDisc(ctx, cx, cy, r) {
    if (r <= 1) {
      ctx.fillRect(Math.round(cx), Math.round(cy), 2, 2);
      return;
    }
    const rSq = r * r;
    const ir = Math.floor(r);
    for (let dy = -ir; dy <= ir; dy += 2) {
      const span = Math.floor(Math.sqrt(Math.max(0, rSq - dy * dy)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 2);
    }
  }

  function fillPixelEllipse(ctx, cx, cy, rx, ry) {
    if (rx <= 1 || ry <= 1) return;
    const iry = Math.floor(ry);
    for (let dy = -iry; dy <= iry; dy += 2) {
      const ratio = dy / ry;
      const span = Math.floor(rx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 2);
    }
  }

  // Soft horizontally-stretched radial wash for silky seafoam currents (static pass1 only)
  function drawSoftEllipticalWash(ctx, cx, cy, rx, ry, r, g, b, centerAlpha, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    if (rot) ctx.rotate(rot);
    ctx.scale(1, ry / Math.max(1, rx));
    const grad = ctx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',' + centerAlpha + ')');
    grad.addColorStop(0.55, 'rgba(' + r + ',' + g + ',' + b + ',' + (centerAlpha * 0.52).toFixed(3) + ')');
    grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // Cohesive Upper-Right Lit Cel-Shaded Cumulus Cloud Bank
  // --------------------------------------------------------------------------
  function drawCelCumulus(ctx, lobes, baseY) {
    ctx.fillStyle = '#aec7d6';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      fillPixelEllipse(ctx, p[0] - 5, p[1] + 5, p[2] * 1.03, p[3] * 0.93);
    }
    if (typeof baseY === 'number') {
      let minX = 9999, maxX = -9999;
      for (let i = 0; i < lobes.length; i++) {
        const p = lobes[i];
        if (p[1] + p[3] >= baseY - 20) {
          if (p[0] - p[2] < minX) minX = p[0] - p[2];
          if (p[0] + p[2] > maxX) maxX = p[0] + p[2];
        }
      }
      if (maxX > minX) {
        ctx.fillRect(Math.round(minX + 6), baseY - 6, Math.round(maxX - minX - 12), 6);
      }
    }

    ctx.fillStyle = '#b7cedb';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      fillPixelEllipse(ctx, p[0] - 2, p[1] + 2, p[2] * 0.98, p[3] * 0.88);
    }
    if (typeof baseY === 'number') {
      for (let i = 0; i < lobes.length; i++) {
        const p = lobes[i];
        if (p[1] + p[3] >= baseY - 18) {
          const bw = Math.round(p[2] * 1.88);
          ctx.fillRect(Math.round(p[0] - bw * 0.5), baseY - 8, bw, 5);
        }
      }
    }

    ctx.fillStyle = '#e6eeee';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      fillPixelEllipse(ctx, p[0] + 1, p[1] - 1, p[2] * 0.92, p[3] * 0.83);
      if (p[2] >= 22) {
        fillPixelEllipse(ctx, p[0] - p[2] * 0.34, p[1] - p[3] * 0.16, p[2] * 0.46, p[3] * 0.50);
        fillPixelEllipse(ctx, p[0] + p[2] * 0.36, p[1] - p[3] * 0.18, p[2] * 0.46, p[3] * 0.50);
      }
    }

    ctx.fillStyle = '#f5f6ef';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      if (p[4] === 0) continue;
      fillPixelEllipse(ctx, p[0] + 4, p[1] - 4, p[2] * 0.78, p[3] * 0.68);
      if (p[2] >= 22) {
        fillPixelEllipse(ctx, p[0] + p[2] * 0.34, p[1] - p[3] * 0.32, p[2] * 0.40, p[3] * 0.44);
      }
    }

    ctx.fillStyle = '#f8f9f3';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      if (p[4] === 0) continue;
      fillPixelEllipse(ctx, p[0] + 6, p[1] - 6, Math.max(4, p[2] * 0.48), Math.max(3, p[3] * 0.36));
      // Crisp sunlit upper-right rim highlight crest
      if (p[2] >= 18) {
        fillPixelEllipse(ctx, p[0] + p[2] * 0.30, p[1] - p[3] * 0.48, Math.max(4, p[2] * 0.32), Math.max(2, p[3] * 0.22));
      }
    }
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < lobes.length; i++) {
      const p = lobes[i];
      if (p[4] === 0 || p[2] < 24) continue;
      ctx.fillRect(Math.round(p[0] + p[2] * 0.10), Math.round(p[1] - p[3] * 0.72), Math.round(p[2] * 0.38), 2);
      ctx.fillRect(Math.round(p[0] + p[2] * 0.24), Math.round(p[1] - p[3] * 0.62), Math.round(p[2] * 0.32), 2);
    }

    if (typeof baseY === 'number') {
      ctx.save();
      ctx.fillStyle = '#d3e3ec';
      ctx.globalAlpha = 0.55;
      for (let i = 0; i < lobes.length; i += 2) {
        const p = lobes[i];
        if (p[1] + p[3] >= baseY - 14) {
          ctx.fillRect(Math.round(p[0] - p[2] * 1.1), baseY - 2, Math.round(p[2] * 2.2), 2);
        }
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 1. Atmospheric Sky & Taller Asymmetrical Sunlit Cumulus Towers (y: 0..228)
  // --------------------------------------------------------------------------
  function drawSkyAndClouds(ctx) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 228);
    skyGrad.addColorStop(0.00, '#82bce4');
    skyGrad.addColorStop(0.26, '#8cc2e6');
    skyGrad.addColorStop(0.56, '#acd3e7');
    skyGrad.addColorStop(0.84, '#c3e0eb');
    skyGrad.addColorStop(1.00, '#d6ebf2');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 1280, 228);

    drawCelCumulus(ctx, [
      [175, 25, 48, 36, 1], [142, 16, 42, 30, 1], [208, 34, 44, 30, 1],
      [96, 12, 48, 32, 1], [44, 18, 46, 30, 1], [8, 28, 38, 26, 1],
      [256, 58, 44, 28, 1], [315, 65, 52, 38, 1], [292, 48, 36, 26, 1],
      [354, 76, 38, 24, 1], [394, 92, 30, 16, 1],
      [28, 54, 54, 26, 1], [94, 54, 58, 28, 1], [168, 58, 56, 28, 1],
      [234, 68, 48, 22, 1],
      [56, 86, 54, 18, 0], [128, 86, 60, 18, 0], [202, 88, 54, 16, 0],
      [272, 96, 50, 14, 0], [336, 100, 48, 14, 0], [388, 104, 30, 10, 0]
    ], 112);

    drawCelCumulus(ctx, [
      [14, 136, 34, 15, 1], [48, 142, 28, 12, 1], [82, 148, 22, 8, 1],
      [114, 152, 16, 6, 0]
    ], 158);
    drawCelCumulus(ctx, [
      [158, 156, 22, 8, 1], [186, 160, 18, 7, 1], [214, 164, 14, 5, 0]
    ], 168);

    drawCelCumulus(ctx, [
      [474, 108, 22, 8, 1], [508, 96, 28, 16, 1], [540, 106, 20, 8, 1],
      [576, 112, 16, 6, 0]
    ], 118);

    // 3 delicate wispy cloud fragments in the NW/mid sky
    drawCelCumulus(ctx, [
      [392, 46, 18, 6, 1], [414, 42, 14, 6, 1], [434, 48, 12, 4, 0]
    ], 51);
    drawCelCumulus(ctx, [
      [272, 134, 16, 5, 1], [294, 131, 14, 5, 1], [314, 136, 11, 4, 0]
    ], 139);
    drawCelCumulus(ctx, [
      [608, 86, 18, 6, 1], [630, 82, 16, 6, 1], [652, 88, 12, 4, 0]
    ], 91);

    drawCelCumulus(ctx, [
      [974, 162, 28, 10, 1], [1016, 148, 34, 14, 1], [1054, 130, 38, 18, 1],
      [1082, 102, 44, 30, 1], [1124, 114, 42, 26, 1], [1162, 98, 40, 26, 1],
      [1198, 122, 34, 18, 1], [1238, 96, 46, 30, 1], [1272, 80, 38, 28, 1],
      [1044, 162, 46, 14, 0], [1108, 158, 52, 16, 0],
      [1174, 156, 54, 16, 0], [1238, 154, 56, 18, 0]
    ], 172);
  }

  // --------------------------------------------------------------------------
  // 2. Horizon, Distant Treelines, Rainbow Bridge Water & Sunlit Upper Rapids
  // --------------------------------------------------------------------------
  function drawHorizonAndUpperRiver(ctx, rng) {
    ctx.fillStyle = '#c3e0eb';
    ctx.fillRect(0, 206, 1280, 20);
    ctx.fillStyle = '#547457';
    ctx.fillRect(0, 224, 1280, 146);

    const usTreeCols = ['#4d6e52', '#3d5c42', '#5f8058', '#334d37'];
    for (let x = 0; x < 525; x += 5) {
      const h = 8 + Math.floor(Math.sin(x * 0.045) * 4 + Math.cos(x * 0.11) * 3 + rng() * 5);
      const topY = 228 - h;
      ctx.fillStyle = usTreeCols[(x >> 2) % usTreeCols.length];
      fillPixelDisc(ctx, x, topY + 5, 6 + (x % 3));
      ctx.fillRect(x - 3, topY + 5, 7, 236 - (topY + 5));
    }

    ctx.fillStyle = '#8fa9b4';
    ctx.fillRect(712, 217, 84, 4);
    ctx.fillStyle = '#b4ccce';
    ctx.fillRect(712, 215, 84, 2);

    const caTreeCols = ['#446444', '#355236', '#56784c', '#2d452e'];
    for (let x = 785; x < 1284; x += 5) {
      const boost = x > 1020 ? 12 : 4;
      const h = 9 + boost + Math.floor(Math.sin(x * 0.038) * 5 + Math.cos(x * 0.09) * 4 + rng() * 5);
      const topY = 232 - h;
      ctx.fillStyle = caTreeCols[(x >> 2) % caTreeCols.length];
      fillPixelDisc(ctx, x, topY + 6, 7 + (x % 3));
      ctx.fillRect(x - 3, topY + 6, 7, 240 - (topY + 6));
    }

    const underBridgeGrad = ctx.createLinearGradient(0, 246, 0, 365);
    underBridgeGrad.addColorStop(0.0, '#6298a4');
    underBridgeGrad.addColorStop(0.42, '#4f8592');
    underBridgeGrad.addColorStop(1.0, '#447a89');
    ctx.fillStyle = underBridgeGrad;
    ctx.fillRect(0, 246, 188, 122);

    ctx.save();
    ctx.strokeStyle = '#36616e';
    ctx.globalAlpha = 0.42;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 282);
    ctx.quadraticCurveTo(46, 268, 114, 294);
    ctx.stroke();
    ctx.restore();

    for (let y = 258; y < 362; y += 4) {
      const count = 3 + (y % 3);
      for (let k = 0; k < count; k++) {
        const rx = Math.floor(rng() * 140);
        const rw = 10 + Math.floor(rng() * 24);
        const r = rng();
        ctx.fillStyle = r < 0.35 ? '#4a7d8a' : (r < 0.78 ? '#6b9ca3' : '#a8c4c7');
        ctx.fillRect(rx, y + (k & 1), rw, 2);
      }
    }

    fillPoly(ctx, [
      [0, 236], [92, 240], [108, 258], [62, 264], [0, 258]
    ], '#3d583c');
    fillPoly(ctx, [
      [0, 254], [62, 259], [104, 259], [100, 267], [0, 265]
    ], '#6e685c');
    ctx.fillStyle = '#878f57';
    for (let x = 4; x < 92; x += 9) {
      ctx.fillRect(x, 253 + (x % 3), 5, 3);
    }
    ctx.fillStyle = '#a8c4c7';
    ctx.fillRect(0, 266, 98, 2);

    const upperGrad = ctx.createLinearGradient(0, 222, 0, 345);
    upperGrad.addColorStop(0.00, '#9ebec0');
    upperGrad.addColorStop(0.32, '#8bb2b2');
    upperGrad.addColorStop(0.68, '#7ea5a4');
    upperGrad.addColorStop(1.00, '#69a29a');
    ctx.fillStyle = upperGrad;
    ctx.fillRect(590, 222, 690, 138);
    ctx.fillRect(210, 236, 285, 42);

    for (let i = 0; i < 240; i++) {
      const rx = 592 + Math.floor(rng() * 684);
      const ry = 224 + Math.floor(rng() * 84);
      const rw = 10 + Math.floor(rng() * 28);
      const r = rng();
      if (r < 0.24) {
        ctx.fillStyle = '#4e7874';
        ctx.fillRect(rx, ry, rw, 2);
      } else if (r < 0.50) {
        ctx.fillStyle = '#9ebec0';
        ctx.fillRect(rx, ry, rw, 2);
      } else if (r < 0.80) {
        ctx.fillStyle = '#c8dede';
        ctx.fillRect(rx, ry, Math.max(6, rw - 3), 2);
        ctx.fillStyle = '#4e7874';
        ctx.fillRect(rx + 2, ry + 2, Math.max(4, rw - 8), 1);
      } else {
        ctx.fillStyle = '#eaf3f3';
        ctx.fillRect(rx, ry, Math.max(5, rw - 6), 2);
        ctx.fillStyle = '#c8dede';
        ctx.fillRect(rx - 3, ry + 1, Math.max(8, rw - 2), 2);
      }
    }

    for (let i = 0; i < 52; i++) {
      const rx = 218 + Math.floor(rng() * 240);
      const ry = 238 + Math.floor(rng() * 24);
      const rw = 6 + Math.floor(rng() * 18);
      ctx.fillStyle = (i % 3 === 0) ? '#eaf3f3' : ((i % 3 === 1) ? '#c8dede' : '#4e7874');
      ctx.fillRect(rx, ry, rw, 2);
    }
  }

  // --------------------------------------------------------------------------
  // 3. Soft, Layered Swirling Seafoam Currents & Broad Boat V-Wakes
  //    Region: x=0..960, y=380..720 (ZERO cracked-ice spiderweb lines!)
  //    3 concentric feathered tone layers (#85b1ad -> #b4d3cf -> #e8f2f2 over
  //    #4a7d8a deep water) flowing continuously from mist base around SE parapet
  //    and out toward the SW river.
  // --------------------------------------------------------------------------
  function drawUndulatingWavelet(ctx, x0, y0, len, amp, freq, phase, thickness, col, alpha) {
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    for (let dx = 0; dx < len; dx += 3) {
      const t = dx / len;
      const taper = Math.sin(t * Math.PI);
      const h = Math.max(1, Math.round(thickness * (0.45 + 0.55 * taper)));
      const dy = Math.round(Math.sin(dx * freq + phase) * amp);
      ctx.fillRect(Math.round(x0 + dx), Math.round(y0 + dy), 3, h);
    }
  }

  // Smooth horizontally-stretched curved seafoam current ribbon with 3 feathered tone layers
  function drawSeafoamCurrentArc(ctx, x0, y0, cx1, cy1, x1, y1, width, rng) {
    // Sample smooth quadratic Bezier and stamp overlapping soft seafoam washes + broken highlights
    const steps = 28;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const inv = 1 - t;
      const px = inv * inv * x0 + 2 * inv * t * cx1 + t * t * x1;
      const py = inv * inv * y0 + 2 * inv * t * cy1 + t * t * y1;
      const env = Math.sin(t * Math.PI);
      const rx = Math.max(8, width * (0.55 + 0.65 * env));
      const ry = Math.max(4, rx * 0.34);

      // Layer 1: Broad feathered seafoam base (#85b1ad = rgb 133, 177, 173)
      drawSoftEllipticalWash(ctx, px, py, rx * 1.45, ry * 1.45, 133, 177, 173, 0.24 * env, -0.14);
      // Layer 2: Luminous mid-swirl (#b4d3cf = rgb 180, 211, 207)
      if ((s & 1) === 0) {
        drawSoftEllipticalWash(ctx, px, py - 1, rx * 0.96, ry * 0.88, 180, 211, 207, 0.32 * env, -0.14);
      }
      // Layer 3: Broken frothy sunlit highlights along outer curve (#e8f2f2)
      if (env > 0.28 && rng() > 0.34) {
        ctx.save();
        ctx.fillStyle = '#e8f2f2';
        ctx.globalAlpha = (0.36 + rng() * 0.36) * env;
        const fx = Math.round(px + (rng() - 0.5) * rx * 0.65);
        const fy = Math.round(py - ry * 0.35 + (rng() - 0.5) * ry * 0.55);
        const fw = Math.max(4, Math.round(6 + rng() * 14 * env));
        ctx.fillRect(fx - (fw >> 1), fy, fw, 2);
        if (rng() > 0.55) {
          ctx.fillStyle = '#f0f7f7';
          ctx.fillRect(fx - (fw >> 2), fy - 1, Math.max(3, fw >> 1), 2);
        }
        ctx.restore();
      }
    }
  }

  // Feathered boat wake ribbon (preserving awesome Iteration 4 V-wakes!)
  function drawWakeRibbon(ctx, pts, baseWidth, col, alpha, rng) {
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    for (let i = 0; i < pts.length - 1; i++) {
      const x0 = pts[i][0], y0 = pts[i][1];
      const x1 = pts[i + 1][0], y1 = pts[i + 1][1];
      const dist = Math.hypot(x1 - x0, y1 - y0);
      const steps = Math.max(5, Math.floor(dist / 3));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const globalT = (i + t) / Math.max(1, pts.length - 1);
        const bulge = 0.55 + 0.45 * Math.sin(globalT * Math.PI * 3.0 + i) + (rng() - 0.5) * 0.30;
        const w = Math.max(3, Math.round(baseWidth * bulge));
        const h = Math.max(2, Math.round(w * 0.50));
        const wobX = Math.sin((i * 9 + s) * 0.55) * 2.0;
        const wobY = Math.cos((i * 5 + s) * 0.48) * 1.5;
        const px = Math.round(x0 + (x1 - x0) * t + wobX - w * 0.5);
        const py = Math.round(y0 + (y1 - y0) * t + wobY - h * 0.5);
        ctx.fillRect(px, py, w, h);
        if (rng() > 0.74) {
          ctx.fillRect(px + Math.round((rng() - 0.5) * (w + 8)), py + Math.round((rng() - 0.5) * (h + 6)), 3, 2);
        }
      }
    }
  }

  function drawGorgeWater(ctx, rng) {
    // 1. Deep turquoise-teal base gradient (#3d717f -> #4a7d8a -> #5c929c -> #85b1ad)
    const baseGrad = ctx.createLinearGradient(0, 710, 860, 445);
    baseGrad.addColorStop(0.00, '#3d717f');
    baseGrad.addColorStop(0.28, '#4a7d8a');
    baseGrad.addColorStop(0.56, '#568d96');
    baseGrad.addColorStop(0.80, '#6a9d9e');
    baseGrad.addColorStop(0.94, '#85b1ad');
    baseGrad.addColorStop(1.00, '#b4d3cf');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 355, 1280, 365);

    // 2. Soft radial plunge-pool glow & American Falls surf transition
    drawSoftEllipticalWash(ctx, 735, 515, 290, 145, 224, 240, 240, 0.62, -0.10);
    drawSoftEllipticalWash(ctx, 640, 560, 245, 120, 180, 211, 207, 0.44, -0.16);
    drawSoftEllipticalWash(ctx, 295, 434, 185, 70, 180, 211, 207, 0.52, -0.08);

    // 3. Deep emerald-teal plunge-pool pockets (#4c868d, #629a99) for lush swirl contrast
    const deepTroughs = [
      [595, 522, 62, 18], [712, 542, 68, 20], [826, 526, 54, 16],
      [536, 578, 72, 22], [656, 594, 74, 22], [758, 586, 58, 18],
      [488, 636, 76, 22], [602, 648, 70, 20], [708, 638, 54, 16],
      [430, 682, 74, 22], [534, 694, 68, 20], [648, 502, 52, 15]
    ];
    for (let i = 0; i < deepTroughs.length; i++) {
      const tr = deepTroughs[i];
      drawSoftEllipticalWash(ctx, tr[0], tr[1], tr[2], tr[3], 76, 134, 141, 0.62, -0.16);
      drawSoftEllipticalWash(ctx, tr[0] + 6, tr[1] + 2, tr[2] * 0.72, tr[3] * 0.68, 62, 118, 128, 0.46, -0.16);
    }

    // Smooth cubic-Bezier S-swirl seafoam eddy helper (6-18px lush 3-tone bands, ZERO sharp angles!)
    function drawSeafoamSSwirl(x0, y0, cx1, cy1, cx2, cy2, x1, y1, bandW) {
      const steps = 34;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const inv = 1 - t;
        const px = inv * inv * inv * x0 + 3 * inv * inv * t * cx1 + 3 * inv * t * t * cx2 + t * t * t * x1;
        const py = inv * inv * inv * y0 + 3 * inv * inv * t * cy1 + 3 * inv * t * t * cy2 + t * t * t * y1;
        const env = Math.sin(t * Math.PI);
        const rx = Math.max(6, bandW * (0.55 + 0.75 * env));
        const ry = Math.max(3, rx * 0.36);
        // Outer feathered seafoam halo (#8eb9b4 = rgb 142, 185, 180)
        drawSoftEllipticalWash(ctx, px, py, rx * 1.42, ry * 1.42, 142, 185, 180, 0.30 * env, -0.12);
        // Mid creamy-teal swirl (#b8d7d3 = rgb 184, 215, 211)
        drawSoftEllipticalWash(ctx, px, py - 1, rx * 0.94, ry * 0.86, 184, 215, 211, 0.42 * env, -0.12);
        // Luminous whitewater crest (#e6f0f0 / #f4f9f9) along outer sunlit curve
        if (env > 0.22 && (s % 2 === 0 || rng() > 0.35)) {
          drawSoftEllipticalWash(ctx, px + 1, py - 2, rx * 0.56, ry * 0.48, 236, 246, 246, 0.46 * env, -0.10);
          if (rng() > 0.42) {
            ctx.save();
            ctx.fillStyle = rng() > 0.45 ? '#f4f9f9' : '#e6f0f0';
            ctx.globalAlpha = (0.42 + rng() * 0.38) * env;
            const fw = Math.max(4, Math.round(5 + rng() * 11 * env));
            ctx.fillRect(Math.round(px - fw * 0.5 + (rng() - 0.5) * 4), Math.round(py - 2 + (rng() - 0.5) * 3), fw, 2);
            ctx.restore();
          }
        }
      }
    }

    // 10 lush S-swirl seafoam eddies wrapping around emerald-teal pockets in x=500..940, y=460..680
    const sSwirls = [
      [918, 474, 835, 510, 745, 476, 648, 514, 16],
      [890, 506, 804, 548, 706, 510, 598, 554, 18],
      [856, 544, 768, 588, 668, 550, 548, 596, 17],
      [808, 582, 718, 628, 616, 592, 504, 638, 16],
      [742, 622, 654, 664, 568, 632, 468, 676, 15],
      [674, 656, 594, 692, 516, 664, 424, 704, 13],
      // Secondary counter-curling eddy ribbons hugging the plunge cauldron
      [796, 488, 738, 534, 666, 518, 592, 574, 13],
      [726, 526, 652, 574, 584, 558, 508, 612, 12],
      [874, 524, 822, 566, 756, 562, 692, 608, 12],
      [632, 496, 586, 536, 538, 522, 484, 562, 11]
    ];
    for (let i = 0; i < sSwirls.length; i++) {
      const sw = sSwirls[i];
      drawSeafoamSSwirl(sw[0], sw[1], sw[2], sw[3], sw[4], sw[5], sw[6], sw[7], sw[8]);
    }

    // 4. Broad, smooth, horizontally-stretched swirling seafoam currents
    //    flowing continuously from mist base (y=460) around SE parapet toward SW river!
    const currentArcs = [
      // Upper cauldron broad seafoam bands sweeping out from Horseshoe mist base
      [885, 474, 740, 494, 560, 504, 34],
      [910, 502, 765, 526, 585, 544, 36],
      [865, 536, 720, 560, 540, 578, 34],
      // Sweeping mid-pool swirls curving around the SE parapet toward SW river
      [815, 568, 668, 600, 488, 624, 32],
      [755, 608, 610, 642, 438, 666, 30],
      [685, 650, 545, 680, 382, 706, 28],
      // Secondary concentric eddy loops inside the plunge pool
      [785, 492, 685, 518, 602, 560, 26],
      [675, 514, 575, 542, 468, 566, 24],
      [630, 568, 520, 596, 408, 614, 22],
      // American Falls surf outflow currents curving smoothly down-left
      [415, 434, 305, 464, 155, 466, 22],
      [360, 422, 245, 448, 92,  444, 18],
      [435, 468, 340, 504, 228, 516, 20],
      // Subtle lower SW river currents (strictly clear of boat hulls!)
      [252, 560, 145, 592, 26,  614, 16],
      [216, 620, 118, 656, 12,  686, 16]
    ];
    for (let i = 0; i < currentArcs.length; i++) {
      const a = currentArcs[i];
      drawSeafoamCurrentArc(ctx, a[0], a[1], a[2], a[3], a[4], a[5], a[6], rng);
    }

    ctx.save();

    // 5. Fine horizontally-undulating 2-4px pixel-art wavelets across the gorge river
    for (let i = 0; i < 460; i++) {
      const wx = Math.floor(rng() * 940);
      const wy = 365 + Math.floor(rng() * 352);
      const poolDist = Math.hypot((wx - 700) / 265, (wy - 535) / 155);
      const amerDist = Math.hypot((wx - 295) / 160, (wy - 432) / 65);
      const bright = Math.max(0, 1 - Math.min(poolDist, amerDist * 1.18));

      const len = 14 + Math.floor(rng() * 30);
      const amp = 1.0 + rng() * 1.8;
      const freq = 0.07 + rng() * 0.08;
      const phase = rng() * Math.PI * 2;
      const thick = 2 + Math.floor(rng() * 2);

      let col;
      const r = rng();
      if (bright > 0.50) {
        col = r < 0.24 ? '#639997' : (r < 0.58 ? '#85b1ad' : (r < 0.86 ? '#b4d3cf' : '#e8f2f2'));
      } else if (bright > 0.22) {
        col = r < 0.30 ? '#4a7d8a' : (r < 0.64 ? '#639997' : (r < 0.88 ? '#85b1ad' : '#b4d3cf'));
      } else {
        col = r < 0.36 ? '#3a6e7c' : (r < 0.70 ? '#4a7d8a' : (r < 0.90 ? '#639997' : '#85b1ad'));
      }
      drawUndulatingWavelet(ctx, wx, wy, len, amp, freq, phase, thick, col, 0.44 + rng() * 0.32);
    }

    // 6. Broad Frothy Feathered V-Wake Underlays Strictly Behind Both Maid of the Mist Boats
    const b1WakeTop = [[60, 526], [42, 518], [24, 510], [8, 504]];
    const b1WakeBot = [[60, 532], [44, 538], [26, 544], [10, 550]];
    drawWakeRibbon(ctx, b1WakeTop, 12, '#85b1ad', 0.62, rng);
    drawWakeRibbon(ctx, b1WakeTop, 7, '#d8e8e8', 0.80, rng);
    drawWakeRibbon(ctx, b1WakeTop, 4, '#eef5f6', 0.88, rng);
    drawWakeRibbon(ctx, b1WakeBot, 12, '#85b1ad', 0.58, rng);
    drawWakeRibbon(ctx, b1WakeBot, 7, '#d8e8e8', 0.76, rng);
    drawWakeRibbon(ctx, b1WakeBot, 4, '#eef5f6', 0.84, rng);

    const b2WakeTop = [[286, 636], [244, 648], [198, 660], [154, 672], [116, 682]];
    const b2WakeMid = [[284, 644], [242, 658], [196, 674], [152, 690], [118, 700]];
    const b2WakeBot = [[282, 652], [240, 670], [194, 688], [150, 704], [122, 712]];
    drawWakeRibbon(ctx, b2WakeTop, 16, '#85b1ad', 0.66, rng);
    drawWakeRibbon(ctx, b2WakeTop, 10, '#d8e8e8', 0.84, rng);
    drawWakeRibbon(ctx, b2WakeTop, 5, '#eef5f6', 0.92, rng);
    drawWakeRibbon(ctx, b2WakeMid, 18, '#b4d3cf', 0.62, rng);
    drawWakeRibbon(ctx, b2WakeMid, 10, '#d8e8e8', 0.78, rng);
    drawWakeRibbon(ctx, b2WakeBot, 16, '#85b1ad', 0.62, rng);
    drawWakeRibbon(ctx, b2WakeBot, 9, '#d8e8e8', 0.80, rng);
    drawWakeRibbon(ctx, b2WakeBot, 4, '#eef5f6', 0.88, rng);

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 4. Shifted SE Promenade Base & Expanded Sunlit Park Lawn
  //    Parapet spline shifted ~25-35px up-left:
  //    (675,720) -> (880,625) -> (1000,560) -> (1075,495) -> (1195,460)
  //    Inner curb:
  //    [1280,528] -> [1168,536] -> [1096,566] -> [1012,602] -> [906,650] -> [792,710] -> [772,720]
  // --------------------------------------------------------------------------
  function drawPromenadeAndParkBase(ctx) {
    fillPoly(ctx, [
      [646, 720], [728, 678], [802, 646], [872, 614], [936, 584],
      [994, 550], [1038, 520], [1068, 486], [1136, 462], [1195, 452],
      [1218, 452], [1218, 504], [1090, 554], [946, 632], [750, 720]
    ], '#354537');

    fillPoly(ctx, [
      [660, 720], [736, 682], [808, 650], [876, 618], [940, 588],
      [998, 554], [1042, 524], [1072, 490], [1138, 466], [1195, 456],
      [1235, 456], [1235, 478], [1098, 490], [1036, 554], [954, 594],
      [796, 666], [684, 720]
    ], '#7c756c');

    const promPoly = [
      [675, 720], [742, 688], [812, 656], [880, 625], [940, 594],
      [1000, 560], [1044, 530], [1075, 495], [1140, 472], [1195, 460],
      [1248, 460], [1280, 508], [1280, 528], [1168, 536], [1096, 566],
      [1012, 602], [906, 650], [792, 710], [772, 720]
    ];
    fillPoly(ctx, promPoly, '#c4b8a6');

    const lawnPoly = [
      [772, 720], [792, 710], [906, 650], [1012, 602], [1096, 566], [1168, 536], [1280, 528], [1280, 720]
    ];
    fillPoly(ctx, lawnPoly, '#819446');
  }

  PixelCity.CityPasses.pass1 = function (ctx, mask, cfg, kits) {
    const rng = makeRng(18850715);

    drawSkyAndClouds(ctx);
    drawHorizonAndUpperRiver(ctx, rng);
    drawGorgeWater(ctx, rng);
    drawPromenadeAndParkBase(ctx);

    if (mask && typeof mask.addPoly === 'function') {
      mask.addPoly('water', [
        [0, 224], [1280, 224], [1280, 342], [1202, 342], [1160, 458],
        [1070, 488], [1038, 526], [992, 558], [875, 622], [670, 720], [0, 720]
      ]);
      mask.addPoly('plaza', [
        [675, 720], [742, 688], [812, 656], [880, 625], [940, 594],
        [1000, 560], [1044, 530], [1075, 495], [1140, 472], [1195, 460],
        [1248, 460], [1280, 508], [1280, 528], [1168, 536], [1096, 566],
        [1012, 602], [906, 650], [792, 710], [772, 720]
      ]);
      mask.addPoly('park', [
        [772, 720], [792, 710], [906, 650], [1012, 602], [1096, 566], [1168, 536], [1280, 528], [1280, 720]
      ]);
    }
  };
})(window);
