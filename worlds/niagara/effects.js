/* ==========================================================================
   World Pack: Niagara Falls — effects.js (Iteration 4 Masterpiece)
   STRICT ZERO-GC (zero dynamic rgba/hsla strings, zero per-frame allocations!)
   - Behind:
     * Animated cascading waterfall shimmer streaks aligned to Horseshoe &
       American/Bridal Veil Falls
     * Ragged organic boiling plunge-pool mist wisps
     * Fine undulating pixel-art water ripples & churning cauldron foam flecks
     * Maid of the Mist boats at (115, 525) & (355, 610) with broad, frothy,
       feathered V-wakes (25-42px wide) churning strictly behind each stern +
       crisp bright white bow-splash collars hugging each hull's waterline
     * Seamless circular-arc rainbow shimmer pulse
   - Above:
     * Boosted luminous rising mist tendrils drifting diagonally up-left
     * Iconic 16-bit gliding hero seagull (42px banking swept wings, #f5f7f8
       sunlit tops, #bcccd4 underwing, #36424a primary wingtips, #c48e44 beak)
       around (795, 165) + 3 cleanly shaded secondary gulls at (430, 145),
       (1045, 105), (80, 405)
     * Subtle 2px blinking red aviation beacon atop Skylon Tower spire (1205, 54)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds && PixelCity.Worlds.niagara;
  if (!world) return;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (ZERO per-frame allocations!)
  // --------------------------------------------------------------------------

  // 1. American Falls + Bridal Veil Falls downward shimmer streaks
  const AMER_X = [
    208, 224, 240, 256, 272, 288, 304, 320, 336, 352, 368, 384, 398,
    448, 458, 466
  ];
  const AMER_TOP = [
    255, 255, 255, 256, 257, 258, 259, 261, 263, 265, 267, 269, 271,
    278, 280, 282
  ];
  const AMER_H = [
    58, 62, 64, 66, 68, 70, 72, 72, 70, 68, 66, 66, 64,
    70, 70, 66
  ];
  const AMER_SPD = [
    1.15, 1.32, 1.08, 1.28, 1.38, 1.18, 1.35, 1.22, 1.12, 1.36, 1.25, 1.14, 1.30,
    1.28, 1.16, 1.34
  ];
  const AMER_PH = [
    0.05, 0.42, 0.78, 0.18, 0.61, 0.90, 0.33, 0.72, 0.12, 0.54, 0.85, 0.26, 0.67,
    0.22, 0.69, 0.95
  ];

  // 2. Horseshoe Falls sweeping concave curtain shimmer streaks
  const HORSE_X = [
    610, 628, 646, 666, 686, 706, 726, 746, 766, 786, 806, 826, 846,
    866, 888, 910, 932, 954, 976, 998, 1020, 1044, 1068, 1092, 1116, 1140, 1164, 1188
  ];
  const HORSE_TOP = [
    281, 280, 279, 278, 277, 276, 275, 274, 273, 273, 272, 271, 271,
    270, 270, 270, 271, 273, 275, 277, 280, 284, 288, 293, 299, 306, 315, 325
  ];
  const HORSE_H = [
    102, 106, 110, 114, 118, 122, 126, 130, 132, 134, 136, 138, 138,
    138, 136, 134, 132, 128, 124, 120, 116, 110, 104, 98, 92, 86, 80, 74
  ];
  const HORSE_SPD = [
    1.18, 1.34, 1.22, 1.40, 1.15, 1.32, 1.26, 1.38, 1.12, 1.30, 1.42, 1.20, 1.36,
    1.24, 1.16, 1.35, 1.28, 1.14, 1.39, 1.22, 1.31, 1.19, 1.37, 1.25, 1.15, 1.33, 1.21, 1.34
  ];
  const HORSE_PH = [
    0.10, 0.52, 0.84, 0.25, 0.63, 0.91, 0.37, 0.74, 0.15, 0.49, 0.82, 0.28, 0.66,
    0.04, 0.41, 0.79, 0.19, 0.56, 0.88, 0.31, 0.70, 0.12, 0.47, 0.85, 0.23, 0.61, 0.94, 0.35
  ];

  // 3. Organic Boiling Plunge-Pool Mist Wisps (x: 585..1105, y: 388..472)
  const BANK_X = [
    604, 658, 714, 772, 830, 888, 946, 1004, 1062,
    635, 698, 760, 822, 884, 948, 1012,
    678, 748, 818, 888, 958
  ];
  const BANK_Y = [
    408, 418, 426, 432, 434, 430, 422, 412, 402,
    438, 448, 456, 458, 454, 446, 434,
    462, 470, 472, 466, 456
  ];
  const BANK_W = [
    56, 64, 72, 76, 78, 74, 68, 62, 54,
    54, 64, 70, 72, 68, 62, 56,
    48, 56, 60, 56, 50
  ];
  const BANK_H = [
    18, 20, 22, 24, 24, 22, 20, 18, 16,
    16, 18, 20, 20, 18, 16, 14,
    14, 16, 16, 15, 14
  ];
  const BANK_PH = [
    0.1, 0.9, 1.7, 2.5, 0.4, 1.2, 2.0, 2.8, 0.6,
    1.4, 2.2, 3.0, 0.8, 1.6, 2.4, 0.2,
    1.1, 1.9, 2.7, 0.5, 1.3
  ];

  // 4. Fine Undulating Gorge River & Plunge-Pool Churning Wavelets
  const RIP_X = [
    62, 148, 232, 318, 404, 492, 578, 662, 742, 816,
    98, 194, 286, 448, 534, 618, 704, 778,
    78, 184, 476, 562, 646, 718,
    132, 238, 444, 538, 624, 694
  ];
  const RIP_Y = [
    436, 450, 466, 482, 498, 494, 512, 528, 540, 534,
    488, 508, 532, 550, 564, 578, 592, 584,
    604, 624, 614, 634, 652, 670,
    680, 692, 674, 684, 696, 662
  ];
  const RIP_LEN = [
    18, 22, 20, 24, 26, 28, 30, 28, 24, 20,
    16, 20, 22, 26, 28, 30, 26, 22,
    18, 22, 26, 28, 26, 22,
    20, 22, 24, 26, 22, 24
  ];
  const RIP_PH = [
    0.2, 1.1, 2.3, 0.7, 1.8, 3.0, 0.5, 2.1, 1.4, 2.8,
    2.5, 0.4, 1.9, 3.1, 1.2, 2.7, 0.8, 1.5,
    1.7, 2.4, 2.0, 1.3, 2.6, 0.1,
    2.2, 0.9, 1.5, 2.8, 0.4, 1.6
  ];

  // 4b. Plunge-Pool Swirling Seafoam Eddy Highlights (x=515..915, y=475..665, STRICT ZERO-GC!)
  const SWIRL_X  = [882, 816, 742, 668, 594, 848, 766, 682, 598, 532];
  const SWIRL_Y  = [484, 514, 504, 538, 566, 548, 582, 612, 636, 654];
  const SWIRL_W  = [ 38,  44,  42,  46,  40,  36,  42,  40,  38,  34];
  const SWIRL_PH = [0.3, 1.2, 2.1, 3.0, 0.8, 1.7, 2.6, 0.5, 1.5, 2.4];

  // 5. Seamless circular-arc rainbow shimmer bands (matching backdrop-pass3)
  const RB_COL = ['#ff6868', '#ffa854', '#ffee6c', '#80e688', '#5cdcee', '#69a5f5', '#a276f0'];
  const RB_RAD = [322, 316, 310, 304, 298, 292, 286];

  // 6. Luminous Diagonally-Drifting Rising Mist Tendrils
  const WISP_X = [
    878, 908, 938, 964, 984, 888, 920, 948, 972, 898, 928, 954,
    186, 228, 272, 316, 360, 402
  ];
  const WISP_BASE_Y = [
    404, 396, 392, 398, 402, 366, 358, 364, 372, 336, 328, 338,
    342, 352, 362, 370, 378, 382
  ];
  const WISP_RISE = [
    340, 360, 355, 330, 290, 330, 345, 315, 280, 300, 310, 285,
    40, 46, 50, 52, 48, 42
  ];
  const WISP_W = [
    72, 82, 86, 78, 68, 76, 84, 78, 70, 74, 80, 72,
    40, 46, 48, 46, 42, 38
  ];
  const WISP_H = [
    20, 24, 24, 22, 18, 20, 24, 22, 18, 20, 22, 18,
    12, 14, 14, 14, 12, 10
  ];
  const WISP_SPD = [
    0.08, 0.07, 0.07, 0.09, 0.10, 0.08, 0.07, 0.09, 0.10, 0.08, 0.07, 0.09,
    0.14, 0.13, 0.15, 0.14, 0.15, 0.14
  ];
  const WISP_PH = [
    0.06, 0.25, 0.44, 0.63, 0.82, 0.14, 0.36, 0.57, 0.76, 0.21, 0.49, 0.88,
    0.12, 0.35, 0.58, 0.81, 0.24, 0.67
  ];
  const WISP_COL = [
    '#f0f7f7', '#e4eff0', '#f0f7f7', '#e4eff0', '#f0f7f7', '#f0f7f7',
    '#e4eff0', '#f0f7f7', '#e4eff0', '#f0f7f7', '#f0f7f7', '#e4eff0',
    '#f0f7f7', '#e4eff0', '#f0f7f7', '#e4eff0', '#f0f7f7', '#f0f7f7'
  ];

  // 7. Secondary Shaded Gliding Seagulls (hero gull drawn separately at (795, 165))
  //    Positions: (430, 145), (1045, 105), (80, 405) + subtle distant gull at (805, 540)
  const SEC_GULL_X   = [430, 1045,  80, 805];
  const SEC_GULL_Y   = [145,  105, 405, 540];
  const SEC_GULL_SC  = [0.58, 0.52, 0.62, 0.54];
  const SEC_GULL_DIR = [  1,   -1,   1,  -1];
  const SEC_GULL_SPD = [ 14,   12,  14,  15];
  const SEC_GULL_PH  = [1.4,  2.5, 0.9, 1.7];

  function wrapUnit(v) {
    const m = v % 1;
    return m < 0 ? m + 1 : m;
  }

  // Helper: Ragged asymmetric diagonal mist wisp (ZERO oval pancakes, Zero-GC!)
  function drawRaggedMistWisp(ctx, cx, cy, w, h, col, alpha) {
    const hw = w >> 1;
    const hh = h >> 1;

    ctx.fillStyle = '#c2d6d8';
    ctx.globalAlpha = alpha * 0.34;
    ctx.fillRect(cx - Math.round(hw * 0.72), cy + Math.round(hh * 0.25), Math.round(w * 0.68), Math.max(3, Math.round(hh * 0.65)));

    ctx.fillStyle = col;
    ctx.globalAlpha = alpha * 0.62;
    ctx.fillRect(cx - hw, cy - Math.round(hh * 0.10), Math.round(w * 0.62), Math.max(4, Math.round(h * 0.44)));
    ctx.fillRect(cx - Math.round(hw * 0.52), cy - Math.round(hh * 0.65), Math.round(w * 0.74), Math.max(4, Math.round(h * 0.56)));
    ctx.fillRect(cx - Math.round(hw * 0.12), cy - Math.round(hh * 0.95), Math.round(w * 0.48), Math.max(3, Math.round(h * 0.44)));

    ctx.fillStyle = '#f0f7f7';
    ctx.globalAlpha = alpha * 0.58;
    ctx.fillRect(cx - Math.round(hw * 0.36), cy - Math.round(hh * 0.72), Math.round(w * 0.44), Math.max(3, Math.round(h * 0.36)));
  }

  // Helper: Fine undulating pixel wavelet / lacy foam thread (ZERO ovals, Zero-GC!)
  function drawLacyWavelet(ctx, x, y, len, col, alpha) {
    const half = len >> 1;
    const q = Math.max(3, len >> 2);
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    ctx.fillRect(x - half, y, q, 2);
    ctx.fillRect(x - half + q - 1, y - 1, q + 2, 2);
    ctx.fillRect(x, y, q + 1, 2);
    ctx.fillRect(x + q, y + 1, Math.max(3, half - q), 2);
  }

  // Helper: Iconic 16-Bit Banking Gliding Seagull (Zero-GC, pixel-stepped polygon wings!)
  // scale=1.0 -> ~44px wingspan hero gull with swept wings, #f5f7f8 sunlit tops,
  // #bcccd4 shaded underwing, #36424a charcoal primary wingtips, #c48e44 beak & shaded body/tail
  function drawPixelSeagull(ctx, cx, cy, scale, flipX, flapAmt) {
    ctx.save();
    ctx.translate(Math.round(cx), Math.round(cy));
    ctx.scale(flipX * scale, scale);

    const wLift = Math.round(flapAmt * 3.2);
    const rDrop = Math.round(-flapAmt * 2.4);

    // 1. Shaded underwing & lower wing trailing edge (#bcccd4)
    ctx.fillStyle = '#bcccd4';
    ctx.beginPath();
    // Upper-left swept wing underside
    ctx.moveTo(-2, 0);
    ctx.lineTo(-10, -7 - wLift);
    ctx.lineTo(-21, -11 - wLift);
    ctx.lineTo(-15, -3 - wLift);
    ctx.lineTo(-5, 3);
    // Lower-right banked wing underside
    ctx.lineTo(6, 4);
    ctx.lineTo(15, 7 + rDrop);
    ctx.lineTo(22, 11 + rDrop);
    ctx.lineTo(13, 2 + rDrop);
    ctx.lineTo(4, -1);
    ctx.closePath();
    ctx.fill();

    // 2. Crisp sunlit wing upper surfaces (#f5f7f8)
    ctx.fillStyle = '#f5f7f8';
    ctx.beginPath();
    // Left swept wing top
    ctx.moveTo(-1, -2);
    ctx.lineTo(-9, -9 - wLift);
    ctx.lineTo(-20, -12 - wLift);
    ctx.lineTo(-14, -5 - wLift);
    ctx.lineTo(-4, 0);
    // Right swept wing top
    ctx.lineTo(5, 0);
    ctx.lineTo(14, 3 + rDrop);
    ctx.lineTo(21, 9 + rDrop);
    ctx.lineTo(12, 5 + rDrop);
    ctx.lineTo(4, 2);
    ctx.closePath();
    ctx.fill();

    // 3. Dark charcoal primary wingtips (#36424a)
    ctx.fillStyle = '#36424a';
    // Left primary feathers
    ctx.beginPath();
    ctx.moveTo(-14, -9 - wLift);
    ctx.lineTo(-22, -12 - wLift);
    ctx.lineTo(-18, -7 - wLift);
    ctx.lineTo(-13, -6 - wLift);
    ctx.closePath();
    ctx.fill();
    // Right primary feathers
    ctx.beginPath();
    ctx.moveTo(15, 4 + rDrop);
    ctx.lineTo(23, 11 + rDrop);
    ctx.lineTo(17, 9 + rDrop);
    ctx.lineTo(13, 5 + rDrop);
    ctx.closePath();
    ctx.fill();

    // 4. Shaded underbody & fanned tail (#bcccd4 & #8fa4b0)
    ctx.fillStyle = '#8fa4b0';
    ctx.fillRect(-7, 2, 12, 3);
    ctx.fillStyle = '#bcccd4';
    ctx.fillRect(-10, 3, 5, 3); // tail underside
    ctx.fillStyle = '#f5f7f8';
    ctx.fillRect(-9, 1, 5, 2);  // tail top
    ctx.fillRect(-5, -1, 12, 4); // streamlined torso

    // 5. Head, eye dot & warm golden-orange beak (#c48e44)
    ctx.fillStyle = '#f5f7f8';
    ctx.fillRect(5, -2, 5, 4);
    ctx.fillStyle = '#36424a';
    ctx.fillRect(8, -1, 1, 1);
    ctx.fillStyle = '#c48e44';
    ctx.fillRect(10, 0, 4, 2);
    ctx.fillRect(13, 1, 1, 1);

    ctx.restore();
  }

  const NiagaraEffects = {
    // ------------------------------------------------------------------------
    // 1. Cascading Waterfall Shimmer Streaks
    // ------------------------------------------------------------------------
    _renderWaterfallShimmer(ctx, elapsed) {
      for (let i = 0; i < AMER_X.length; i++) {
        const x = AMER_X[i];
        const top = AMER_TOP[i];
        const h = AMER_H[i];
        const spd = AMER_SPD[i];
        const ph = AMER_PH[i];

        const u1 = wrapUnit(ph + elapsed * spd);
        const y1 = Math.round(top + u1 * (h - 14));
        ctx.fillStyle = '#f0f7f7';
        ctx.globalAlpha = Math.sin(u1 * Math.PI) * 0.44;
        ctx.fillRect(x, y1, 2, 12);

        const u2 = wrapUnit(ph + 0.5 + elapsed * spd * 0.92);
        const y2 = Math.round(top + u2 * (h - 12));
        ctx.fillStyle = '#d0dce0';
        ctx.globalAlpha = Math.sin(u2 * Math.PI) * 0.28;
        ctx.fillRect(x + 2, y2, 2, 10);
      }

      for (let i = 0; i < HORSE_X.length; i++) {
        const x = HORSE_X[i];
        const top = HORSE_TOP[i];
        const h = HORSE_H[i];
        const spd = HORSE_SPD[i];
        const ph = HORSE_PH[i];

        const u1 = wrapUnit(ph + elapsed * spd);
        const y1 = Math.round(top + u1 * (h - 18));
        ctx.fillStyle = '#f0f7f7';
        ctx.globalAlpha = Math.sin(u1 * Math.PI) * 0.46;
        ctx.fillRect(x, y1, 2, 18);

        const u2 = wrapUnit(ph + 0.35 + elapsed * spd * 0.88);
        const y2 = Math.round(top + u2 * (h - 14));
        ctx.fillStyle = '#c8e3dd';
        ctx.globalAlpha = Math.sin(u2 * Math.PI) * 0.34;
        ctx.fillRect(x + 2, y2, 2, 14);

        const u3 = wrapUnit(ph + 0.70 + elapsed * spd * 1.06);
        const y3 = Math.round(top + u3 * (h - 12));
        ctx.fillStyle = '#e4eff0';
        ctx.globalAlpha = Math.sin(u3 * Math.PI) * 0.36;
        ctx.fillRect(x - 2, y3, 2, 12);
      }

      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 2. Organic Ragged Plunge-Pool Mist Wisps
    // ------------------------------------------------------------------------
    _renderPlungePoolMistBank(ctx, elapsed) {
      for (let i = 0; i < BANK_X.length; i++) {
        const ph = BANK_PH[i];
        const swayX = Math.round(Math.sin(elapsed * 0.70 + ph) * 7);
        const swayY = Math.round(Math.cos(elapsed * 0.90 + ph * 1.3) * 3);
        const bx = BANK_X[i] + swayX;
        const by = BANK_Y[i] + swayY;
        const bw = BANK_W[i];
        const bh = BANK_H[i];
        const pulse = 0.82 + 0.18 * Math.sin(elapsed * 1.30 + ph * 1.7);

        const col = i >= 16 ? '#d7e6e7' : (i >= 9 ? '#e4eff0' : '#f0f7f7');
        const baseA = i >= 16 ? 0.18 : (i >= 9 ? 0.24 : 0.30);
        drawRaggedMistWisp(ctx, bx, by, bw, bh, col, baseA * pulse);
      }
      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 3. Churning Gorge River & Plunge-Pool Wavelets
    // ------------------------------------------------------------------------
    _renderRiverRapids(ctx, elapsed) {
      for (let i = 0; i < RIP_X.length; i++) {
        const ph = RIP_PH[i];
        const driftX = Math.round(Math.sin(elapsed * 0.95 + ph) * 8);
        const driftY = Math.round(Math.cos(elapsed * 1.15 + ph * 1.2) * 2);
        const cx = RIP_X[i] - driftX;
        const cy = RIP_Y[i] + driftY;
        const len = RIP_LEN[i];
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 1.85 + ph * 1.7);

        drawLacyWavelet(ctx, cx, cy, len, '#b4d3cf', 0.28 + pulse * 0.24);
        drawLacyWavelet(ctx, cx + 2, cy - 1, Math.max(8, len - 7), '#eef5f6', 0.34 + pulse * 0.30);
      }

      // Gently drifting curved seafoam swirl crests across the plunge pool (Zero-GC!)
      for (let i = 0; i < SWIRL_X.length; i++) {
        const ph = SWIRL_PH[i];
        const sx = SWIRL_X[i] - Math.round(Math.sin(elapsed * 0.72 + ph) * 9);
        const sy = SWIRL_Y[i] + Math.round(Math.cos(elapsed * 0.88 + ph * 1.1) * 3);
        const sw = SWIRL_W[i];
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 1.45 + ph * 1.6);
        drawLacyWavelet(ctx, sx, sy + 1, sw, '#b8d7d3', 0.24 + pulse * 0.20);
        drawLacyWavelet(ctx, sx + 2, sy - 1, Math.max(12, sw - 12), '#f4f9f9', 0.28 + pulse * 0.26);
      }
      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 4. Maid of the Mist Boats at (115, 525) & (355, 610) with Broad, Frothy,
    //    Feathered V-Wakes (25-42px wide) & Crisp White Bow-Splash Collars
    // ------------------------------------------------------------------------
    _renderTourBoats(ctx, elapsed, dt, atlas) {
      const ws = atlas && atlas.worldSprites ? atlas.worldSprites : null;

      // Boat 1: Farther/Left SE boat (166x96) centered near (115, 525)
      // Broad churning V-wake strictly behind stern: x=10..105, y=500..555
      const b1Drift = Math.sin(dt * 0.28) * 6;
      const b1X = Math.round(115 + b1Drift);
      const b1Y = Math.round(525 + b1Drift * 0.28 + Math.sin(elapsed * 2.0) * 1.1);

      const stern1X = b1X - 58;
      const stern1Y = b1Y + 4;
      for (let w = 0; w < 16; w++) {
        const frac = (w + wrapUnit(elapsed * 2.2)) / 16;
        const wx = Math.round(stern1X - frac * 54);
        if (wx < 6) continue;
        const wy = Math.round(stern1Y - frac * 12 + frac * frac * 9);
        const spread = Math.round(5 + frac * 17);
        const len = Math.round(18 - frac * 7);
        const a = (1 - frac * 0.85) * 0.90;
        const wob = Math.round(Math.sin(elapsed * 3.0 + w) * (1 + frac * 2));

        drawLacyWavelet(ctx, wx, wy - spread + wob, len + 4, '#85b1ad', a * 0.72);
        drawLacyWavelet(ctx, wx, wy - spread + wob - 1, len, '#eef5f6', a * 0.92);
        drawLacyWavelet(ctx, wx + 2, wy + spread - wob, len + 4, '#85b1ad', a * 0.68);
        drawLacyWavelet(ctx, wx + 2, wy + spread - wob - 1, len, '#d8e8e8', a * 0.88);
        // Frothy center prop-wash churn
        drawLacyWavelet(ctx, wx + 3, wy + (wob >> 1), Math.max(8, len - 2), '#b4d3cf', a * 0.66);
        if ((w & 1) === 0) {
          drawLacyWavelet(ctx, wx + 4, wy - Math.round(spread * 0.4), Math.max(6, len - 4), '#eef5f6', a * 0.60);
        }
      }
      ctx.globalAlpha = 1;

      if (ws && ws.tourBoatSmall && ws.tourBoatSmall.width > 0) {
        ctx.drawImage(ws.tourBoatSmall, b1X - 83, b1Y - 48);
      }

      // Crisp bright white bow-splash collar hugging Boat 1's SE waterline
      const bp1 = 0.74 + Math.sin(elapsed * 4.8) * 0.16;
      drawLacyWavelet(ctx, b1X + 68, b1Y + 20, 14, '#eef5f6', bp1 * 0.96);
      drawLacyWavelet(ctx, b1X + 58, b1Y + 26, 20, '#eef5f6', bp1 * 0.92);
      drawLacyWavelet(ctx, b1X + 42, b1Y + 32, 22, '#d8e8e8', bp1 * 0.86);
      drawLacyWavelet(ctx, b1X + 20, b1Y + 34, 18, '#b4d3cf', bp1 * 0.78);
      ctx.globalAlpha = 1;

      // Boat 2: Closer/Front NE boat (228x136) centered near (355, 610)
      // Broad 25-42px frothy feathered V-wake strictly behind stern: x=115..310, y=615..710
      const b2Drift = Math.sin(dt * 0.24 + 0.8) * 8;
      const b2X = Math.round(355 + b2Drift);
      const b2Y = Math.round(610 - b2Drift * 0.20 + Math.sin(elapsed * 1.8 + 1.1) * 1.3);

      const stern2X = b2X - 76;
      const stern2Y = b2Y + 32;
      for (let w = 0; w < 24; w++) {
        const frac = (w + wrapUnit(elapsed * 2.4 + 0.3)) / 24;
        const wx = Math.round(stern2X - frac * 168);
        const wy = Math.round(stern2Y + frac * 50 - frac * frac * 10);
        const spread = Math.round(8 + frac * 24);
        const len = Math.round(24 - frac * 8);
        const a = (1 - frac * 0.82) * 0.92;
        const wob = Math.round(Math.sin(elapsed * 2.8 + w * 0.85) * (1 + frac * 3));

        // Broad feathered upper & lower V-wake arms
        drawLacyWavelet(ctx, wx, wy - spread + wob, len + 6, '#85b1ad', a * 0.74);
        drawLacyWavelet(ctx, wx + 1, wy - spread + wob - 1, len, '#eef5f6', a * 0.94);
        drawLacyWavelet(ctx, wx - 2, wy + spread - wob, len + 6, '#85b1ad', a * 0.70);
        drawLacyWavelet(ctx, wx - 1, wy + spread - wob - 1, len, '#d8e8e8', a * 0.88);
        // Dense interior prop-wash turbulence
        drawLacyWavelet(ctx, wx + 2, wy - Math.round(spread * 0.42), Math.max(9, len - 4), '#d8e8e8', a * 0.70);
        drawLacyWavelet(ctx, wx, wy + Math.round(spread * 0.42), Math.max(9, len - 4), '#b4d3cf', a * 0.64);
        if ((w & 1) === 0) {
          drawLacyWavelet(ctx, wx + 3, wy + (wob >> 1), Math.max(8, len - 6), '#eef5f6', a * 0.68);
        }
      }
      ctx.globalAlpha = 1;

      if (ws && ws.tourBoatLarge && ws.tourBoatLarge.width > 0) {
        ctx.drawImage(ws.tourBoatLarge, b2X - 114, b2Y - 68);
      }

      // Crisp bright white bow-splash collar hugging Boat 2's NE prow & waterline
      const bp2 = 0.78 + Math.sin(elapsed * 4.4 + 0.7) * 0.14;
      drawLacyWavelet(ctx, b2X + 86, b2Y - 10, 18, '#eef5f6', bp2 * 0.96);
      drawLacyWavelet(ctx, b2X + 76, b2Y + 4, 22, '#eef5f6', bp2 * 0.94);
      drawLacyWavelet(ctx, b2X + 56, b2Y + 18, 24, '#d8e8e8', bp2 * 0.88);
      drawLacyWavelet(ctx, b2X + 34, b2Y + 28, 20, '#d8e8e8', bp2 * 0.82);
      drawLacyWavelet(ctx, b2X + 8, b2Y + 34, 18, '#b4d3cf', bp2 * 0.76);
      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 5. Seamless Concentric-Arc Rainbow Shimmer Pulse (Zero-GC!)
    // ------------------------------------------------------------------------
    _renderRainbowShimmer(ctx, elapsed) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 1.35);
      const baseAlpha = 0.015 + pulse * 0.025;

      ctx.imageSmoothingEnabled = true;
      ctx.lineWidth = 6.0;
      ctx.lineCap = 'round';
      for (let b = 0; b < RB_COL.length; b++) {
        ctx.strokeStyle = RB_COL[b];
        ctx.globalAlpha = baseAlpha;
        ctx.beginPath();
        ctx.arc(1170, 612, RB_RAD[b], Math.PI * 1.13, Math.PI * 1.48);
        ctx.stroke();
      }
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 6. Luminous Diagonally-Drifting Rising Mist Tendrils
    // ------------------------------------------------------------------------
    _renderMistPlumes(ctx, elapsed) {
      for (let i = 0; i < WISP_X.length; i++) {
        const u = wrapUnit(WISP_PH[i] + elapsed * WISP_SPD[i]);
        const fade = Math.sin(u * Math.PI);
        const isHorse = i < 12;
        const driftLeft = isHorse ? -u * 72 : -u * 8;
        const mx = Math.round(WISP_X[i] + driftLeft + Math.sin(elapsed * 0.55 + i * 1.3) * (isHorse ? 9 : 5));
        const my = Math.round(WISP_BASE_Y[i] - u * WISP_RISE[i]);
        const mw = Math.round(WISP_W[i] * (0.80 + u * (isHorse ? 0.50 : 0.30)));
        const mh = Math.round(WISP_H[i] * (0.82 + u * (isHorse ? 0.42 : 0.24)));
        const peakAlpha = isHorse ? 0.28 : 0.20;

        drawRaggedMistWisp(ctx, mx, my, mw, mh, WISP_COL[i], fade * peakAlpha);
      }
      ctx.globalAlpha = 1;
    },

    // ------------------------------------------------------------------------
    // 7. Iconic 16-Bit Gliding Hero Seagull (42px) + 3 Cleanly Shaded Gulls
    // ------------------------------------------------------------------------
    _renderSeagulls(ctx, elapsed, dt) {
      // Hero gliding seagull banking diagonally near (795, 165) — 44px swept wingspan!
      const hgx = Math.round(795 + Math.sin(dt * 0.32 + 0.3) * 16);
      const hgy = Math.round(165 + Math.sin(elapsed * 1.8 + 0.3) * 3.0);
      const hFlap = Math.sin(elapsed * 3.2 + 0.6);
      drawPixelSeagull(ctx, hgx, hgy, 1.0, 1, hFlap);

      // 3 cleanly shaded secondary gulls at (430, 145), (1045, 105), (80, 405) + distant gull
      for (let i = 0; i < SEC_GULL_X.length; i++) {
        const gx = Math.round(SEC_GULL_X[i] + Math.sin(dt * 0.35 + SEC_GULL_PH[i]) * SEC_GULL_SPD[i]);
        const gy = Math.round(SEC_GULL_Y[i] + Math.sin(elapsed * 2.0 + SEC_GULL_PH[i]) * 2.8);
        const flap = Math.sin(elapsed * 4.2 + SEC_GULL_PH[i] * 2.1);
        drawPixelSeagull(ctx, gx, gy, SEC_GULL_SC[i], SEC_GULL_DIR[i], flap);
      }
    },

    // ------------------------------------------------------------------------
    // 8. Subtle 2px Skylon Tower Aviation Beacon at (1205, 54)
    // ------------------------------------------------------------------------
    _renderSkylonBeacon(ctx, elapsed) {
      const blink = 0.5 + 0.5 * Math.sin(elapsed * 2.6);
      if (blink < 0.35) return;

      const intensity = (blink - 0.35) / 0.65;
      ctx.fillStyle = '#ff5252';
      ctx.globalAlpha = intensity * 0.24;
      ctx.fillRect(1203, 52, 4, 4);

      ctx.fillStyle = '#ff7070';
      ctx.globalAlpha = intensity * 0.78;
      ctx.fillRect(1204, 53, 2, 2);
      ctx.globalAlpha = 1;
    }
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, MathUtils, atlas) {
    const dt = elapsed - 1.0;
    const spriteAtlas = atlas || PixelCity.SpriteAtlas;
    NiagaraEffects._renderWaterfallShimmer(ctx, elapsed);
    NiagaraEffects._renderPlungePoolMistBank(ctx, elapsed);
    NiagaraEffects._renderRiverRapids(ctx, elapsed);
    NiagaraEffects._renderTourBoats(ctx, elapsed, dt, spriteAtlas);
    NiagaraEffects._renderRainbowShimmer(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, MathUtils, isCustomMap) {
    if (!isCustomMap) {
      const dt = elapsed - 1.0;
      NiagaraEffects._renderMistPlumes(ctx, elapsed);
      NiagaraEffects._renderSeagulls(ctx, elapsed, dt);
      NiagaraEffects._renderSkylonBeacon(ctx, elapsed);
    }
    ctx.globalAlpha = 1;
  };
})(window);
