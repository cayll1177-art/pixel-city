/* ==========================================================================
   World Pack: Preikestolen (Norway) — backdrop-pass1.js (7th Master Finish)
   640x360 Offscreen ImageData Pixel Shader (upscaled 2x nearest-neighbor):
   - Crisp, clean cream-yellow semicircular sunset sun (cx=408, cy=84, r=23,
     #fff6ce -> #fce296) rising cleanly from behind the distant horizon ridge
     (far1Y ~ 85) with ZERO horizontal white band!
   - Preserves 100% intact: 5-tone painterly cumulus clouds + 4 horizon streaks,
     sculpted distant fjord mountains, S-curve golden upper fjord & deep
     Nordic teal lower fjord water!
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

  function fbm3(x, y) {
    return 0.5714 * vnoise(x, y) +
           0.2857 * vnoise(x * 2.03 + 17.1, y * 2.01 + 31.7) +
           0.1429 * vnoise(x * 4.07 + 53.3, y * 4.03 + 11.9);
  }

  function ridge2(x, y) {
    const a = 1.0 - Math.abs(vnoise(x, y) * 2.0 - 1.0);
    const b = 1.0 - Math.abs(vnoise(x * 2.07 + 13.1, y * 2.05 + 29.3) * 2.0 - 1.0);
    return a * 0.6667 + b * 0.3333;
  }

  function sampleGradient(stops, t, bayer, quantSteps) {
    const u = clamp(t, 0, 1) * (stops.length - 1);
    const i0 = Math.floor(u);
    const i1 = Math.min(stops.length - 1, i0 + 1);
    const f = u - i0;
    const r = lerp(stops[i0][0], stops[i1][0], f);
    const g = lerp(stops[i0][1], stops[i1][1], f);
    const b = lerp(stops[i0][2], stops[i1][2], f);
    const s = 255 / quantSteps;
    return [
      clamp(Math.round(r / s + bayer * 0.40) * s, 0, 255),
      clamp(Math.round(g / s + bayer * 0.40) * s, 0, 255),
      clamp(Math.round(b / s + bayer * 0.40) * s, 0, 255)
    ];
  }

  function quantizePalette(pal, t, bayer, ditherSpan) {
    const maxIdx = pal.length - 1;
    const scaled = clamp(t, 0, 1) * maxIdx;
    const idx0 = Math.floor(scaled);
    const frac = scaled - idx0;
    let idx = idx0;
    if (idx0 < maxIdx && frac > 0.5 + bayer * ditherSpan) {
      idx = idx0 + 1;
    }
    return pal[idx];
  }

  const SKY_STOPS = [
    [110,  86, 108], // #6e566c top plum
    [150, 109, 120], // #966d78 rose-mauve
    [196, 134, 114], // #c48672 warm coral
    [228, 158, 106], // #e49e6a apricot
    [244, 188, 114], // #f4bc72 warm gold
    [250, 212, 136]  // #fad488 soft golden horizon (no white horizon bar)
  ];

  const CLOUD_PAL = [
    [110,  88, 109],
    [150, 109, 120],
    [204, 138, 116],
    [240, 173, 120],
    [252, 226, 166]
  ];

  const FAR1_PAL = [
    [123, 107, 122],
    [154, 130, 132],
    [194, 156, 134],
    [220, 180, 144]
  ];
  const FAR2_PAL = [
    [102,  88, 106],
    [123, 107, 122],
    [154, 130, 132],
    [194, 156, 134],
    [216, 174, 138]
  ];
  const FAR3_PAL = [
    [ 74,  66,  80],
    [104,  90, 100],
    [142, 118, 114],
    [182, 148, 122]
  ];

  const CLOUD_LOBES = [
    [ 38, 44, 64, 12, 0.92],
    [112, 46, 68, 12, 0.94],
    [186, 46, 70, 12, 0.96],
    [250, 50, 48, 10, 0.86],
    [ 22, 22, 40, 18, 0.84],
    [ 76, 24, 38, 18, 0.88],
    [134, 26, 32, 22, 0.96],
    [148, 14, 24, 16, 0.88],
    [186, 16, 30, 24, 1.06],
    [206, 26, 28, 20, 0.96],
    [244, 36, 26, 16, 0.88],
    [268, 42, 22, 13, 0.80],
    [ 52, 16, 22, 12, 0.72],
    [104, 18, 24, 13, 0.78],
    [168, 10, 20, 13, 0.82],
    [224, 24, 20, 12, 0.78],
    [486, 42, 54, 10, 0.88],
    [556, 40, 66, 11, 0.94],
    [618, 40, 56, 11, 0.92],
    [512, 26, 36, 16, 0.86],
    [564, 18, 44, 19, 0.96],
    [612, 16, 46, 20, 0.98],
    [464, 46, 32,  8, 0.76],
    [540, 50, 40,  7, 0.74],
    [536, 16, 24, 12, 0.76],
    [588, 12, 26, 13, 0.80],
    [140, 56, 68,  3.6, 0.72],
    [304, 54, 62,  3.4, 0.74],
    [488, 56, 66,  3.6, 0.72],
    [362, 62, 58,  3.0, 0.66]
  ];

  function sampleCloudDensity(x, y, turbBig, turbFine) {
    if (y > 72) return 0;
    let sum = 0;
    for (let i = 0; i < CLOUD_LOBES.length; i++) {
      const p = CLOUD_LOBES[i];
      const dx = (x - p[0]) / p[2];
      const dy = (y - p[1]) / p[3];
      const r2 = dx * dx + dy * dy;
      if (r2 < 1.0) {
        const w = (1.0 - r2);
        sum += w * w * p[4];
      }
    }
    if (sum <= 0.02) return 0;
    return sum + (turbBig - 0.5) * 0.34 + (turbFine - 0.5) * 0.22;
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

  const FAR1_PTS = [
    [  0,  85], [ 80,  83], [160,  85], [240,  84], [315,  85],
    [352,  86], [372,  88], [394,  86], [430,  85], [520,  84], [640,  85]
  ];

  const FAR2_TOP = [
    [  0,  88], [ 75,  90], [150,  91], [218,  89], [276,  91],
    [318,  95], [344, 102], [360, 114]
  ];

  const FAR3_TOP = [
    [  0,  97], [ 85,  99], [160,  99], [214,  95], [250,  98],
    [276, 108], [292, 126], [308, 148]
  ];

  const LEFT_FJORD_X_OF_Y = [
    [ 86, 364], [ 96, 356], [108, 344], [122, 326], [138, 304],
    [154, 278], [170, 250], [186, 232]
  ];
  const RIGHT_FJORD_X_OF_Y = [
    [ 86, 376], [ 98, 386], [112, 394], [126, 392], [140, 382],
    [152, 380], [166, 404], [182, 440], [200, 488], [218, 548],
    [232, 602], [240, 640]
  ];

  const RIGHT_SHORE_Y_OF_X = [
    [378, 150], [400, 166], [438, 182], [486, 200], [546, 218], [600, 232], [640, 238]
  ];

  function renderPass1Shader(ctx) {
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const octx = off.getContext('2d');
    const img = octx.createImageData(W, H);
    const data = img.data;

    // True semicircular cream-yellow sunset sun seated cleanly behind horizon ridge
    const sunX = 408.0;
    const sunY = 84.0;
    const sunR = 23.0;

    const far1Y   = new Float32Array(W);
    const far2Top = new Float32Array(W);
    const far3Top = new Float32Array(W);
    const rShoreY = new Float32Array(W);

    for (let x = 0; x < W; x++) {
      far1Y[x]   = evalProfile(FAR1_PTS, x) + (fbm3(x * 0.032, 3.1) - 0.5) * 3.0;
      far2Top[x] = evalProfile(FAR2_TOP, x) + (fbm3(x * 0.040 + 11.4, 9.7) - 0.5) * 4.5;
      far3Top[x] = evalProfile(FAR3_TOP, x) + (fbm3(x * 0.044 + 23.2, 17.3) - 0.5) * 5.5;
      rShoreY[x] = evalProfile(RIGHT_SHORE_Y_OF_X, x) + (vnoise(x * 0.06, 4.2) - 0.5) * 2.5;
    }

    const leftShoreX  = new Float32Array(H);
    const rightShoreX = new Float32Array(H);
    for (let y = 0; y < H; y++) {
      const wnL = (vnoise(2.1, y * 0.08) - 0.5) * 4.5;
      const wnR = (vnoise(7.3, y * 0.08) - 0.5) * 4.5;
      leftShoreX[y]  = evalProfile(LEFT_FJORD_X_OF_Y, y) + wnL;
      rightShoreX[y] = evalProfile(RIGHT_FJORD_X_OF_Y, y) + wnR;
    }

    for (let y = 0; y < H; y++) {
      const rowOff = y * W * 4;
      const by4 = (y & 3) << 2;
      const lX = leftShoreX[y];
      const rX = rightShoreX[y];

      for (let x = 0; x < W; x++) {
        const bayer = BAYER4[by4 + (x & 3)];
        let r = 0, g = 0, b = 0;

        const sdx = x - sunX;
        const sdy = y - sunY;
        const sdist = Math.sqrt(sdx * sdx + sdy * sdy);

        // ====================================================================
        // 1. SKY, CRISP CREAM-YELLOW SEMICIRCULAR SUN & 5-TONE CLOUDS
        // ====================================================================
        if (y <= far1Y[x]) {
          const hGrad = clamp(y / 88, 0, 1);
          const sunGlow = Math.exp(-sdist / 94.0) * 0.24;
          const skyT = clamp(Math.pow(hGrad, 0.92) * 0.86 + sunGlow, 0, 1);
          const skyCol = sampleGradient(SKY_STOPS, skyT, bayer, 24);
          r = skyCol[0];
          g = skyCol[1];
          b = skyCol[2];

          // Gentle circular warm golden halo around sun (no washed-out horizontal white stripe)
          if (sdist < 76) {
            const halo = Math.exp(-sdist * sdist / (46 * 46)) * 0.26;
            r = Math.round(lerp(r, 252, halo));
            g = Math.round(lerp(g, 218, halo));
            b = Math.round(lerp(b, 142, halo));
          }

          // Crisp, clear cream-yellow semicircular sun disc (#fff6ce -> #fce296)
          if (sdist <= sunR + 0.5) {
            const radialT = clamp(1.0 - (sdist / sunR) * 0.78, 0, 1);
            const discEdge = smoothstep(sunR + 0.5, sunR - 0.7, sdist);
            const sr = lerp(252, 255, radialT);
            const sg = lerp(226, 246, radialT);
            const sb = lerp(150, 206, radialT);
            r = Math.round(lerp(r, sr, discEdge));
            g = Math.round(lerp(g, sg, discEdge));
            b = Math.round(lerp(b, sb, discEdge));
          }

          // Painterly 5-tone 16-bit cumulus clouds (preserved 100% intact)
          if (y < 72) {
            const turbBig  = fbm3(x * 0.055 + 4.2, y * 0.072 + 1.7);
            const turbFine = fbm3(x * 0.145 + 11.3, y * 0.175 + 6.8);
            const dens = sampleCloudDensity(x, y, turbBig, turbFine);
            if (dens > 0.22) {
              const invD = 1.0 / (sdist + 16.0);
              const lx = x + (sunX - x) * invD * 5.2;
              const ly = y + (sunY - y) * invD * 5.2;
              const turbBigL  = fbm3(lx * 0.055 + 4.2, ly * 0.072 + 1.7);
              const turbFineL = fbm3(lx * 0.145 + 11.3, ly * 0.175 + 6.8);
              const densL = sampleCloudDensity(lx, ly, turbBigL, turbFineL);

              const sunFacing = clamp((dens - densL) * 1.65 + 0.46, 0, 1);
              const puffRelief = (turbFine - 0.5) * 0.32 + (turbBig - 0.5) * 0.18;
              const bottomGlow = smoothstep(8, 56, y) * 0.40;
              const sunProx = Math.exp(-sdist / 168.0) * 0.34;
              const topShadow = (1.0 - smoothstep(0, 32, y)) * 0.30;

              const lit = clamp(sunFacing * 0.50 + bottomGlow + sunProx - topShadow + puffRelief, 0, 1);
              const cCol = quantizePalette(CLOUD_PAL, lit, bayer, 0.34);

              const edgeA = smoothstep(0.22, 0.38, dens);
              if (edgeA > 0.50 + bayer * 0.42) {
                r = cCol[0];
                g = cCol[1];
                b = cCol[2];
              }
            }
          }
        }
        // ====================================================================
        // 2. SCULPTED DISTANT FJORD HEADLANDS (Preserved 100% intact)
        // ====================================================================
        else if (
          (y < 185 && x <= lX) ||
          (y < 238 && x >= rX)
        ) {
          if (x <= lX) {
            if (y >= far3Top[x] && x < 312) {
              const depth = y - far3Top[x];
              const h0 = ridge2(x * 0.036, y * 0.058) * 0.65 + fbm3(x * 0.055, y * 0.075) * 0.35;
              const hx = ridge2((x + 2.0) * 0.036, y * 0.058) * 0.65 + fbm3((x + 2.0) * 0.055, y * 0.075) * 0.35;
              const hy = ridge2(x * 0.036, (y + 2.0) * 0.058) * 0.65 + fbm3(x * 0.055, (y + 2.0) * 0.075) * 0.35;
              const slopeLit = (hx - h0) * 4.2 - (hy - h0) * 3.0;
              const rightFace = smoothstep(235, 292, x) * 0.24;
              const topSun = (1.0 - smoothstep(0, 22, depth)) * 0.32;
              const lit = clamp(0.40 + slopeLit + rightFace + topSun + (h0 - 0.5) * 0.26, 0, 1);
              const col = quantizePalette(FAR3_PAL, lit, bayer, 0.26);
              r = col[0]; g = col[1]; b = col[2];
            } else if (y >= far2Top[x]) {
              const depth = y - far2Top[x];
              const h0 = ridge2(x * 0.032 + 5.1, y * 0.052 + 2.3) * 0.65 + fbm3(x * 0.048, y * 0.068) * 0.35;
              const hx = ridge2((x + 2.2) * 0.032 + 5.1, y * 0.052 + 2.3) * 0.65 + fbm3((x + 2.2) * 0.048, y * 0.068) * 0.35;
              const hy = ridge2(x * 0.032 + 5.1, (y + 2.2) * 0.052 + 2.3) * 0.65 + fbm3(x * 0.048, (y + 2.2) * 0.068) * 0.35;
              const valleyLit = (hx - h0) * 4.0 - (hy - h0) * 2.8;
              const topSun = (1.0 - smoothstep(0, 16, depth)) * 0.34;
              const haze = smoothstep(240, 355, x) * 0.22;
              const lit = clamp(0.36 + valleyLit + topSun + haze + (h0 - 0.5) * 0.28, 0, 1);
              const col = quantizePalette(FAR2_PAL, lit, bayer, 0.26);
              r = col[0]; g = col[1]; b = col[2];
            } else {
              const depth = y - far1Y[x];
              const h0 = ridge2(x * 0.030, y * 0.052) * 0.65 + fbm3(x * 0.045, y * 0.065) * 0.35;
              const hx = ridge2((x + 2.2) * 0.030, y * 0.052) * 0.65 + fbm3((x + 2.2) * 0.045, y * 0.065) * 0.35;
              const sunProx = Math.exp(-Math.abs(x - sunX) / 88.0) * 0.38;
              const lit = clamp(0.34 + (hx - h0) * 3.6 + (1.0 - smoothstep(0, 15, depth)) * 0.30 + sunProx + (h0 - 0.5) * 0.24, 0, 1);
              const col = quantizePalette(FAR1_PAL, lit, bayer, 0.26);
              r = col[0]; g = col[1]; b = col[2];
            }
          } else {
            const depth = y - far1Y[x];
            const n = fbm3(x * 0.038, y * 0.062);
            const sunProx = Math.exp(-Math.abs(x - sunX) / 90.0) * 0.38;
            const lit = clamp(0.32 + (1.0 - smoothstep(0, 20, depth)) * 0.26 + sunProx + (n - 0.5) * 0.18, 0, 1);
            const col = quantizePalette(FAR1_PAL, lit, bayer, 0.26);
            r = col[0]; g = col[1]; b = col[2];
          }
        }
        // ====================================================================
        // 3. LYSEFJORD WATER (Preserved 100% intact)
        // ====================================================================
        else {
          const wy = Math.max(1, y - 86);
          const persp = 18.0 / (wy + 12.0);
          const rip1 = fbm3(x * 0.040 + 3.1, y * (0.58 + persp * 0.40));
          const rip2 = vnoise(x * 0.16 + 11.7, y * 1.45);
          const ripple = (rip1 * 0.58 + rip2 * 0.42) - 0.5;

          const lowerT = smoothstep(156, 226, y);
          const colCenter = 372 + smoothstep(94, 290, y) * 34;
          const colDist = Math.abs(x - colCenter);

          const upperEdge = smoothstep(12, 68, colDist);
          const chanW = Math.max(12, rX - lX);
          const distBankL = x - lX;
          const distBankR = rX - x;
          const nearBank = 1.0 - smoothstep(0, Math.min(26, chanW * 0.32), Math.min(distBankL, distBankR));
          const hiStreak = (vnoise(x * 0.08 + 7.4, y * 1.85) > 0.72 && colDist < 54) ? 1.0 : 0.0;

          let uR = lerp(248, 236, upperEdge) + ripple * 20;
          let uG = lerp(210, 168, upperEdge) + ripple * 16;
          let uB = lerp(136, 100, upperEdge) + ripple * 12;

          uR = lerp(uR, 184, nearBank * 0.62);
          uG = lerp(uG, 136, nearBank * 0.62);
          uB = lerp(uB, 116, nearBank * 0.62);

          if (hiStreak > 0.5) {
            uR = lerp(uR, 254, 0.55);
            uG = lerp(uG, 232, 0.55);
            uB = lerp(uB, 168, 0.55);
          }

          const depthDark = smoothstep(185, 355, y);
          let lR = lerp(50, 30, depthDark) + ripple * 18;
          let lG = lerp(82, 56, depthDark) + ripple * 22;
          let lB = lerp(94, 68, depthDark) + ripple * 20;

          const spread = 26 + smoothstep(170, 340, y) * 46;
          const wideGlow = Math.exp(-(colDist * colDist) / (2.0 * spread * spread));
          const coreGlow = Math.exp(-(colDist * colDist) / (2.0 * 17.0 * 17.0));
          const reflAmt = clamp(
            (wideGlow * 0.72 + coreGlow * 0.48) * (1.0 - depthDark * 0.46) +
            ripple * (0.30 * wideGlow + 0.06),
            0, 1
          );

          if (reflAmt > 0.01) {
            const tMid = smoothstep(0.05, 0.54, reflAmt);
            const tHot = smoothstep(0.48, 0.94, reflAmt);
            let refR = lerp(115, 204, tMid);
            let refG = lerp(110, 148, tMid);
            let refB = lerp(116, 112, tMid);
            refR = lerp(refR, 252, tHot);
            refG = lerp(refG, 222, tHot);
            refB = lerp(refB, 148, tHot);

            const mix = smoothstep(0.02, 0.85, reflAmt);
            lR = lerp(lR, refR, mix);
            lG = lerp(lG, refG, mix);
            lB = lerp(lB, refB, mix);
          }

          let wr = lerp(uR, lR, lowerT);
          let wg = lerp(uG, lG, lowerT);
          let wb = lerp(uB, lB, lowerT);

          if (y > 145) {
            const distToRightWall = (y < 238) ? (rX - x) : (y - rShoreY[x]);
            const verticalDist = y - rShoreY[x];
            const coastD = Math.min(
              distToRightWall > 0 ? distToRightWall : 999,
              verticalDist > 0 ? verticalDist : 999
            );
            if (coastD < 38) {
              const sh = (1.0 - smoothstep(0, 38, coastD)) * 0.50 * smoothstep(145, 192, y);
              wr = lerp(wr, 24, sh);
              wg = lerp(wg, 42, sh);
              wb = lerp(wb, 52, sh);
            }
          }

          if (x < 420 && y > 225) {
            const lsh = (1.0 - smoothstep(374, 420, x)) * 0.42;
            wr = lerp(wr, 24, lsh);
            wg = lerp(wg, 40, lsh);
            wb = lerp(wb, 50, lsh);
          }

          const qStep = 8;
          r = clamp(Math.round(wr / qStep + bayer * 0.50) * qStep, 0, 255);
          g = clamp(Math.round(wg / qStep + bayer * 0.50) * qStep, 0, 255);
          b = clamp(Math.round(wb / qStep + bayer * 0.50) * qStep, 0, 255);
        }

        data[rowOff + x * 4]     = r;
        data[rowOff + x * 4 + 1] = g;
        data[rowOff + x * 4 + 2] = b;
        data[rowOff + x * 4 + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off, 0, 0, 1280, 720);
    ctx.restore();
  }

  PixelCity.PreikestolenPasses.pass1 = function (ctx, mask, cfg, kits) {
    renderPass1Shader(ctx);

    if (mask && typeof mask.addPoly === 'function') {
      mask.addPoly('water', [
        [705, 215], [790, 215], [795, 240], [745, 308], [820, 345],
        [930, 388], [1060, 428], [1210, 468], [1280, 475], [1280, 720],
        [750, 720], [768, 385], [640, 358], [485, 340], [560, 290], [660, 245]
      ]);
      mask.addPoly('plateau', [
        [240, 405], [475, 348], [585, 355], [735, 386], [715, 412],
        [610, 446], [475, 488], [395, 515], [295, 475], [230, 440]
      ]);
    }
  };
})(window);
