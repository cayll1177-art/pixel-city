/* ==========================================================================
   World Pack: Busan — effects.js (3D-Level Detailing & Canopy Occlusion)
   STRICT ZERO-GC (zero dynamic rgba/hsla strings, zero per-frame allocations!)
   - Behind: Ocean sparkles, Haeundae surf shimmer, 3/4 isometric 3D Gwangan
             Bridge cars & buses, 3/4 isometric 3D Blueline Sky Capsules,
             3D Harbor watercraft with foamy V-wakes & curved-sail boats,
             and TRUE 3/4 ISOMETRIC 3D KTX HIGH-SPEED TRAIN (vertical walls,
             distinct sunlit roof plane, 3D sculpted nose, AC pods & bogies)
   - Above:  KTX Station Canopy roof + steel truss ribs + front columns
             (cleanly occluding the KTX train as it emerges underneath!),
             3D Propeller Airplane + waving "WELCOME TO BUSAN" banner,
             and graceful animated coastal seagulls.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds.busan;

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (ZERO per-frame allocations!)
  // --------------------------------------------------------------------------

  // Gwangan Bridge upper roadway deck polyline
  const BRIDGE_DECK_X = [120, 260, 440, 640, 740, 840, 930];
  const BRIDGE_DECK_Y = [233, 219, 200, 180, 169, 162, 158];

  const BRIDGE_CAR_T0 = [
    0.04, 0.11, 0.17, 0.24, 0.31, 0.38, 0.46, 0.54,
    0.61, 0.68, 0.75, 0.82, 0.89, 0.95, 0.27, 0.65
  ];
  const BRIDGE_CAR_LANE = [
    0, 0, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 1, 0, 1
  ];
  const BRIDGE_CAR_IS_BUS = [
    0, 0, 1, 0, 0, 1, 0, 0,
    0, 1, 0, 0, 1, 0, 1, 0
  ];
  const BRIDGE_CAR_COL = [
    '#d94e41', '#e8eef2', '#5aa64e', '#e3bc42', '#4274b8', '#d97248', '#eef2f5', '#d94e41',
    '#e3bc42', '#d94e41', '#4274b8', '#eef2f5', '#5aa64e', '#d97248', '#e3bc42', '#649cc0'
  ];
  const BRIDGE_CAR_ROOF = [
    '#f27c70', '#ffffff', '#88cc7a', '#fae07d', '#73a2e0', '#f09c78', '#ffffff', '#f27c70',
    '#fae07d', '#f27c70', '#73a2e0', '#ffffff', '#88cc7a', '#f09c78', '#fae07d', '#94c5e3'
  ];

  // Haeundae Blueline Park Sky Capsule polyline aligned directly ON TOP of backdrop viaductPts
  const SKY_X = [1008, 1054, 1102, 1148, 1190, 1226, 1258, 1280];
  const SKY_Y = [204,  210,  222,  240,  264,  294,  332,  364];
  const CAPSULE_T0  = [0.46, 0.59, 0.72, 0.85];
  const CAPSULE_COL = ['#d94e41', '#6bb359', '#e8c44c', '#4a7ec4'];
  const CAPSULE_TOP = ['#f28579', '#9ad98b', '#fae287', '#7fb0eb'];
  const CAPSULE_SH  = ['#9e3229', '#49823c', '#b8962a', '#2f5891'];

  // 5 Harbor Sailboats anchored to exact ref_grid.png positions at t = 1.0
  const SAIL_X = [170, 185, 515, 865, 1135];
  const SAIL_Y = [175, 185, 250, 310, 480];
  const SAIL_SZ = [0, 0, 1, 2, 1];
  const SAIL_ACCENT = ['#35536e', '#b84b3e', '#b84b3e', '#35536e', '#e8c44c'];
  const SAIL_DRIFT = [6, -5, 12, 14, -10];

  // 10 Graceful Coastal Seagulls
  const GULL_X   = [290, 725, 632, 818, 858, 1145, 1205, 895, 748, 1062];
  const GULL_Y   = [222,  94, 306, 354, 388,  505,  488, 265,  86,  526];
  const GULL_W   = [ 20,  12,  14,  18,  14,   19,   20,  14,  11,   18];
  const GULL_SPD = [ 14,  10,  12,  16,  11,   15,   14,  13,   9,   12];
  const GULL_PH  = [0.4, 1.3, 2.2, 0.6, 3.1,  0.5,  1.1, 2.8, 0.9,  1.9];

  // Ocean sparkles across Busan Bay
  const SPARKLE_X = [
    145, 210, 275, 340, 415, 485, 555, 610, 675, 745, 810, 885, 935,
    380, 460, 590, 685, 770, 845, 920, 1015, 1085, 1145, 965, 890, 815
  ];
  const SPARKLE_Y = [
    172, 188, 166, 248, 268, 232, 276, 244, 294, 242, 278, 258, 296,
    312, 326, 338, 352, 342, 368, 388, 434, 452, 492, 514, 432, 404
  ];

  // Haeundae Beach curved surf foam shoreline points
  const SURF_X = [918, 948, 976, 1002, 1024, 1038, 1044, 1038, 1020, 996];
  const SURF_Y = [228, 242, 260, 282, 308, 336, 364, 390, 412, 428];

  // KTX Track unit vector: (10, 565) -> (305, 688) (dx=295, dy=123, len=319.615)
  const KTX_UX = 295 / 319.6153939;
  const KTX_UY = 123 / 319.6153939;
  // 3/4 isometric cross-track roof width vector (gives true 3D top roof plane!)
  const KTX_WX = 13;
  const KTX_WY = -7;

  // Hoisted KTX Station Canopy foreground columns (matching backdrop.js lines 1634-1638)
  // Only near/foreground columns render in front of the KTX train (far-right column at x=112 renders behind train in backdrop.js)
  const CANOPY_COL_X = [66, 18];
  const CANOPY_COL_Y = [539, 554];
  const CANOPY_COL_W = [7, 8];
  const CANOPY_COL_H = [91, 104];

  // Hoisted PixelFont options objects (Zero-GC)
  const BANNER_FONT_OPTS = {
    scale: 2,
    gap: 1,
    spaceWidth: 4,
    color: '#283b4e',
    outlineColor: null,
    align: 'center'
  };
  const KTX_FONT_OPTS = {
    scale: 1,
    gap: 1,
    color: '#355f9e',
    outlineColor: null,
    align: 'center'
  };

  const _sampleOut = { x: 0, y: 0 };
  let _ktxNoseX = 305;
  let _ktxNoseY = 688;
  function ktxX(dist) { return _ktxNoseX + KTX_UX * dist; }
  function ktxY(dist) { return _ktxNoseY + KTX_UY * dist; }

  function samplePolyline(xs, ys, u) {
    const segs = xs.length - 1;
    let cu = u;
    if (cu < 0) cu = 0;
    if (cu > 1) cu = 1;
    const f = cu * segs;
    let idx = Math.floor(f);
    if (idx >= segs) idx = segs - 1;
    const loc = f - idx;
    _sampleOut.x = xs[idx] + (xs[idx + 1] - xs[idx]) * loc;
    _sampleOut.y = ys[idx] + (ys[idx + 1] - ys[idx]) * loc;
    return _sampleOut;
  }

  function wrapUnit(v) {
    const m = v % 1;
    return m < 0 ? m + 1 : m;
  }

  // Helper: draw 4-point quad directly without array allocation (Strict Zero-GC!)
  function fillQuad(ctx, x0, y0, x1, y1, x2, y2, x3, y3, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  const BusanEffects = {
    _renderOceanAndSurf(ctx, elapsed) {
      for (let i = 0; i < SPARKLE_X.length; i++) {
        const wave = Math.sin(elapsed * 3.4 + i * 1.37);
        if (wave > 0.25) {
          const sx = SPARKLE_X[i] + Math.round(Math.sin(elapsed * 0.8 + i) * 2);
          const sy = SPARKLE_Y[i];
          const w = wave > 0.72 ? 5 : 3;
          ctx.globalAlpha = wave > 0.72 ? 0.78 : 0.45;
          ctx.fillStyle = '#eef9fa';
          ctx.fillRect(sx, sy, w, 1);
        }
      }

      ctx.fillStyle = '#ddf4f7';
      for (let i = 0; i < SURF_X.length; i++) {
        const surge = Math.sin(elapsed * 2.1 + i * 0.65);
        const fx = Math.round(SURF_X[i] + surge * 3);
        const fy = SURF_Y[i];
        ctx.globalAlpha = 0.52 + surge * 0.22;
        ctx.fillRect(fx, fy, 10, 2);
        ctx.globalAlpha = 0.32;
        ctx.fillRect(fx - 5, fy + 3, 7, 1);
      }
      ctx.globalAlpha = 1;
    },

    _renderGwanganTraffic(ctx, dt) {
      // 3/4 Isometric 3D Cars & Buses on Gwangan Bridge upper roadway deck
      for (let i = 0; i < BRIDGE_CAR_T0.length; i++) {
        const lane = BRIDGE_CAR_LANE[i];
        const dir = lane === 0 ? 1 : -1;
        const speed = lane === 0 ? 0.030 : 0.026;
        const u = wrapUnit(BRIDGE_CAR_T0[i] + dt * speed * dir);
        const pt = samplePolyline(BRIDGE_DECK_X, BRIDGE_DECK_Y, u);
        const x = Math.round(pt.x);
        const y = Math.round(pt.y + (lane === 0 ? -3 : 0));
        const isBus = BRIDGE_CAR_IS_BUS[i] === 1;
        const w = isBus ? 12 : 7;
        const h = isBus ? 5 : 3;

        // Road contact shadow
        ctx.fillStyle = '#2e3b46';
        ctx.globalAlpha = 0.35;
        ctx.fillRect(x, y, w + 1, 1);
        ctx.globalAlpha = 1;

        // 3D outline shell
        ctx.fillStyle = '#2e3b46';
        ctx.fillRect(x - 1, y - h - 2, w + 2, h + 2);
        // Lit 3D top roof plane
        ctx.fillStyle = BRIDGE_CAR_ROOF[i];
        ctx.fillRect(x, y - h - 1, w, isBus ? 2 : 1);
        // Shaded vertical side body
        ctx.fillStyle = BRIDGE_CAR_COL[i];
        ctx.fillRect(x, y - h + (isBus ? 1 : 0), w, isBus ? 3 : 2);
        // Dark windshield & side windows
        ctx.fillStyle = '#283b52';
        if (isBus) {
          ctx.fillRect(x + 1, y - h + 1, 2, 1);
          ctx.fillRect(x + 4, y - h + 1, 2, 1);
          ctx.fillRect(x + 7, y - h + 1, 2, 1);
          ctx.fillRect(x + (dir > 0 ? 10 : 0), y - h + 1, 2, 2);
        } else {
          ctx.fillRect(x + (dir > 0 ? 4 : 1), y - h, 2, 1);
        }
        // Tiny dark wheels
        ctx.fillStyle = '#1f2830';
        ctx.fillRect(x + 1, y - 1, 2, 1);
        ctx.fillRect(x + w - 3, y - 1, 2, 1);
      }
    },

    _renderSkyCapsules(ctx, dt) {
      // True 3/4 Isometric 3D Miniature Rail Capsules riding squarely on the viaduct track
      const shift = Math.sin(dt * 0.25) * 0.12;
      for (let i = 0; i < 4; i++) {
        const u = CAPSULE_T0[i] + shift;
        const pt = samplePolyline(SKY_X, SKY_Y, u);
        const cx = Math.round(pt.x);
        const cy = Math.round(pt.y);

        // Dark rail bogie seated squarely on the viaduct track
        ctx.fillStyle = '#2e3b46';
        ctx.fillRect(cx - 7, cy + 2, 14, 3);
        ctx.fillStyle = '#526270';
        ctx.fillRect(cx - 5, cy + 3, 3, 2);
        ctx.fillRect(cx + 2, cy + 3, 3, 2);

        // 3D Left-front vertical side wall (facing harbor/viewer)
        fillQuad(ctx, cx - 9, cy - 8, cx + 1, cy - 4, cx + 1, cy + 4, cx - 9, cy, CAPSULE_COL[i], '#2e3b46');
        // Shaded lower sill on side wall
        fillQuad(ctx, cx - 8, cy - 2, cx, cy + 1, cx, cy + 3, cx - 8, cy, CAPSULE_SH[i], null);

        // 3D Front-right angled face (windshield & tiny headlights)
        fillQuad(ctx, cx + 1, cy - 4, cx + 9, cy - 7, cx + 9, cy + 1, cx + 1, cy + 4, CAPSULE_SH[i], '#2e3b46');
        // Angled front glass windshield
        fillQuad(ctx, cx + 2, cy - 3, cx + 8, cy - 5, cx + 8, cy - 2, cx + 2, cy, '#283f54', null);
        ctx.fillStyle = '#b4e0f2';
        ctx.fillRect(cx + 3, cy - 3, 3, 1);
        // Tiny warm headlights
        ctx.fillStyle = '#fff5b8';
        ctx.fillRect(cx + 3, cy + 1, 2, 1);
        ctx.fillRect(cx + 7, cy, 1, 1);

        // 3D Sunlit top roof plane + rooftop AC pod
        fillQuad(ctx, cx - 9, cy - 8, cx - 1, cy - 11, cx + 9, cy - 7, cx + 1, cy - 4, CAPSULE_TOP[i], '#2e3b46');
        fillQuad(ctx, cx - 4, cy - 9, cx, cy - 10, cx + 4, cy - 8, cx, cy - 7, '#e8eef2', '#4a5a68');

        // Side panoramic windows with crisp cyan reflection (#B4E0F2)
        fillQuad(ctx, cx - 7, cy - 6, cx - 4, cy - 5, cx - 4, cy - 1, cx - 7, cy - 2, '#283f54', null);
        fillQuad(ctx, cx - 3, cy - 4, cx, cy - 3, cx, cy + 1, cx - 3, cy, '#283f54', null);
        ctx.fillStyle = '#b4e0f2';
        ctx.fillRect(cx - 6, cy - 5, 2, 2);
        ctx.fillRect(cx - 2, cy - 3, 2, 2);
      }
    },

    _drawSailboat(ctx, x, y, size, accentCol, elapsed) {
      const ix = Math.round(x);
      const iy = Math.round(y);
      if (size === 0) {
        ctx.fillStyle = '#f8fbf9';
        ctx.fillRect(ix, iy - 6, 1, 5);
        ctx.fillRect(ix + 1, iy - 4, 2, 3);
        ctx.fillStyle = accentCol;
        ctx.fillRect(ix - 2, iy, 6, 2);
        return;
      }
      // Subtle sailboat wake ripple
      ctx.fillStyle = '#ddf4f7';
      ctx.globalAlpha = 0.55;
      ctx.fillRect(ix - 14 - (Math.floor(elapsed * 4) & 1), iy + 3, 8, 1);
      ctx.globalAlpha = 1;

      if (size === 1) {
        ctx.fillStyle = '#245b78';
        ctx.fillRect(ix - 8, iy + 3, 17, 2);
        // 3/4 hull + cockpit recess
        fillQuad(ctx, ix - 8, iy, ix + 8, iy, ix + 6, iy + 4, ix - 6, iy + 4, '#e8eef2', '#2e3b46');
        ctx.fillStyle = accentCol;
        ctx.fillRect(ix - 6, iy + 2, 12, 1);
        ctx.fillStyle = '#5a4a3c';
        ctx.fillRect(ix - 4, iy, 5, 1);
        // Mast & curved billowed sunlit mainsail + shaded jib
        ctx.fillStyle = '#2e3b46';
        ctx.fillRect(ix, iy - 15, 1, 15);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(ix + 1, iy - 14);
        ctx.quadraticCurveTo(ix + 9, iy - 7, ix + 7, iy - 1);
        ctx.lineTo(ix + 1, iy - 1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#d4e6f0';
        ctx.beginPath();
        ctx.moveTo(ix - 1, iy - 11);
        ctx.quadraticCurveTo(ix - 7, iy - 6, ix - 5, iy - 1);
        ctx.lineTo(ix - 1, iy - 1);
        ctx.closePath();
        ctx.fill();
        return;
      }

      // Hero 3D sailboat at (865, 310) with curved sunlit/shaded mainsail + jib & cockpit
      ctx.fillStyle = '#245b78';
      ctx.fillRect(ix - 13, iy + 4, 27, 3);
      fillQuad(ctx, ix - 13, iy, ix + 13, iy, ix + 10, iy + 5, ix - 10, iy + 5, '#e8eef2', '#2e3b46');
      ctx.fillStyle = '#b84b3e';
      ctx.fillRect(ix - 10, iy + 3, 20, 1);
      ctx.fillStyle = '#6b5340';
      ctx.fillRect(ix - 7, iy, 8, 2);
      // Mast & boom
      ctx.fillStyle = '#2e3b46';
      ctx.fillRect(ix, iy - 25, 2, 25);
      ctx.fillRect(ix + 1, iy - 2, 12, 1);
      // Curved sunlit mainsail (right) with soft inner shade
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(ix + 2, iy - 24);
      ctx.quadraticCurveTo(ix + 16, iy - 13, ix + 13, iy - 2);
      ctx.lineTo(ix + 2, iy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#dcebf5';
      ctx.beginPath();
      ctx.moveTo(ix + 2, iy - 20);
      ctx.quadraticCurveTo(ix + 8, iy - 11, ix + 7, iy - 2);
      ctx.lineTo(ix + 2, iy - 2);
      ctx.closePath();
      ctx.fill();
      // Curved jib sail (left)
      ctx.fillStyle = '#e8f3fa';
      ctx.beginPath();
      ctx.moveTo(ix - 1, iy - 19);
      ctx.quadraticCurveTo(ix - 12, iy - 10, ix - 10, iy - 2);
      ctx.lineTo(ix - 1, iy - 2);
      ctx.closePath();
      ctx.fill();
    },

    _renderWatercraft(ctx, elapsed, dt, atlas) {
      const ws = atlas && atlas.worldSprites ? atlas.worldSprites : null;

      // 1. 3D Container Ship at (725, 265) with layered foamy V-wake
      const shipX = Math.round(725 + Math.sin(dt * 0.22) * 42);
      const shipY = Math.round(265 + Math.sin(elapsed * 1.4) * 1);
      for (let w = 0; w < 9; w++) {
        const frac = (w + ((elapsed * 2.2) % 1)) / 9;
        const wx = Math.round(shipX - 38 - frac * 62);
        const wy = Math.round(shipY + 4 - frac * 11);
        const spread = Math.round(2 + frac * 10);
        ctx.fillStyle = '#8ad0db';
        ctx.globalAlpha = (1 - frac) * 0.65;
        ctx.fillRect(wx - 3, wy - spread - 1, 13, 3);
        ctx.fillRect(wx - 3, wy + spread - 1, 13, 3);
        ctx.fillStyle = '#f2fcfd';
        ctx.globalAlpha = (1 - frac) * 0.88;
        ctx.fillRect(wx, wy - spread, 9, 2);
        ctx.fillRect(wx, wy + spread, 9, 2);
        ctx.fillStyle = '#ddf4f7';
        ctx.globalAlpha = (1 - frac) * 0.50;
        ctx.fillRect(wx + 2, wy, 10, 2);
      }
      ctx.globalAlpha = 1;
      if (ws && ws.containerShip && ws.containerShip.width > 0) {
        ctx.drawImage(ws.containerShip, shipX - 49, shipY - 26);
      }

      // 2. 3D Luxury Yacht at (420, 295) with crisp V-wake
      const yachtX = Math.round(420 - Math.sin(dt * 0.34) * 32);
      const yachtY = Math.round(295 + Math.sin(elapsed * 1.9 + 1.0) * 1);
      for (let w = 0; w < 8; w++) {
        const frac = (w + ((elapsed * 2.6) % 1)) / 8;
        const wx = Math.round(yachtX + 18 + frac * 52);
        const wy = Math.round(yachtY + 1 - frac * 9);
        const spread = Math.round(2 + frac * 9);
        ctx.fillStyle = '#8ad0db';
        ctx.globalAlpha = (1 - frac) * 0.65;
        ctx.fillRect(wx - 2, wy - spread - 1, 11, 3);
        ctx.fillRect(wx - 2, wy + spread - 1, 11, 3);
        ctx.fillStyle = '#f2fcfd';
        ctx.globalAlpha = (1 - frac) * 0.90;
        ctx.fillRect(wx, wy - spread, 8, 2);
        ctx.fillRect(wx, wy + spread, 8, 2);
      }
      ctx.globalAlpha = 1;
      if (ws && ws.luxuryYacht && ws.luxuryYacht.width > 0) {
        ctx.drawImage(ws.luxuryYacht, yachtX - 28, yachtY - 15);
      }

      // 3. Five Sailboats with curved sunlit/shaded sails
      for (let i = 0; i < SAIL_X.length; i++) {
        const sx = SAIL_X[i] + Math.sin(dt * 0.25 + i) * SAIL_DRIFT[i];
        const sy = SAIL_Y[i] + Math.sin(elapsed * 1.7 + i * 1.4) * 1.5;
        this._drawSailboat(ctx, sx, sy, SAIL_SZ[i], SAIL_ACCENT[i], elapsed);
      }

      // 4. Jet Ski at (705, 320)
      const jetX = Math.round(705 + Math.sin(dt * 0.95) * 26);
      const jetY = Math.round(320 + Math.sin(dt * 1.9) * 6);
      for (let s = 0; s < 5; s++) {
        ctx.fillStyle = (s & 1) === 0 ? '#f2fcfd' : '#8ad0db';
        ctx.globalAlpha = 0.78 - s * 0.13;
        ctx.fillRect(jetX - 8 - s * 5, jetY + 2 + ((s & 1) ? 1 : -1), 6, 2);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#2e3b46';
      ctx.fillRect(jetX - 6, jetY - 2, 13, 5);
      ctx.fillStyle = '#e8c44c';
      ctx.fillRect(jetX - 5, jetY - 1, 11, 3);
      ctx.fillStyle = '#b84b3e';
      ctx.fillRect(jetX - 2, jetY - 5, 4, 4);
      ctx.fillStyle = '#2e3b46';
      ctx.fillRect(jetX - 1, jetY - 7, 3, 2);

      // 5. 3D Harbor Tugboat at (975, 485) with prominent foamy V-wake
      const tugX = Math.round(975 - Math.sin(dt * 0.30) * 22);
      const tugY = Math.round(485 - Math.sin(dt * 0.30) * 7 + Math.sin(elapsed * 2.1) * 1);
      for (let w = 0; w < 12; w++) {
        const frac = (w + ((elapsed * 2.8) % 1)) / 12;
        const wx = Math.round(tugX + 16 + frac * 76);
        const wy = Math.round(tugY + 7 + frac * 25);
        const spread = Math.round(3 + frac * 18);
        ctx.fillStyle = '#8ad0db';
        ctx.globalAlpha = (1 - frac) * 0.70;
        ctx.fillRect(wx - 3, wy - spread - 1, 12, 3);
        ctx.fillRect(wx - 3, wy + spread - 1, 12, 3);
        ctx.fillStyle = '#f2fcfd';
        ctx.globalAlpha = (1 - frac) * 0.92;
        ctx.fillRect(wx, wy - spread, 9, 2);
        ctx.fillRect(wx, wy + spread, 9, 2);
        ctx.fillStyle = '#ddf4f7';
        ctx.globalAlpha = (1 - frac) * 0.58;
        ctx.fillRect(wx + 2, wy - Math.round(spread * 0.4), 8, 2);
        ctx.fillRect(wx + 2, wy + Math.round(spread * 0.4), 8, 2);
      }
      ctx.globalAlpha = 1;
      if (ws && ws.harborTug && ws.harborTug.width > 0) {
        ctx.drawImage(ws.harborTug, tugX - 28, tugY - 19);
      }

      // 6. Moored Pier Fishing Boats & Trawler with subtle water reflections
      const bob1 = Math.round(Math.sin(elapsed * 2.0) * 1.2);
      const bob2 = Math.round(Math.sin(elapsed * 2.1 + 1.3) * 1.2);
      const bob3 = Math.round(Math.sin(elapsed * 1.9 + 2.6) * 1.2);
      const bob4 = Math.round(Math.sin(elapsed * 1.7 + 0.7) * 1.0);
      const bob5 = Math.round(Math.sin(elapsed * 2.2 + 2.1) * 1.2);

      // Subtle hull reflections & ripples beneath moored boats
      ctx.fillStyle = '#e8eef2';
      ctx.globalAlpha = 0.22;
      ctx.fillRect(746, 510 + bob2, 42, 3);
      ctx.fillRect(816, 483 + bob3, 44, 3);
      ctx.fillRect(848, 582 + bob4, 72, 4);
      ctx.fillRect(904, 606 + bob5, 40, 3);
      ctx.fillStyle = '#ddf4f7';
      ctx.globalAlpha = 0.52;
      ctx.fillRect(700 + (bob1 & 1), 522, 28, 1);
      ctx.fillRect(742 - (bob2 & 1), 509, 48, 1);
      ctx.fillRect(810 + (bob3 & 1), 482, 50, 1);
      ctx.fillRect(844 + (bob4 & 1), 581, 80, 1);
      ctx.fillRect(898 - (bob5 & 1), 605, 48, 1);
      ctx.globalAlpha = 1;

      if (ws) {
        if (ws.boatUpperRight && ws.boatUpperRight.width > 0) {
          ctx.drawImage(ws.boatUpperRight, 835 - 38, 468 - 29 + bob3);
        }
        if (ws.boatUpperMid && ws.boatUpperMid.width > 0) {
          ctx.drawImage(ws.boatUpperMid, 765 - 38, 495 - 29 + bob2);
        }
        if (ws.boatUpperLeft && ws.boatUpperLeft.width > 0) {
          ctx.drawImage(ws.boatUpperLeft, 715 - 22, 512 - 15 + bob1);
        }
        if (ws.trawlerLower && ws.trawlerLower.width > 0) {
          ctx.drawImage(ws.trawlerLower, 885 - 52, 558 - 49 + bob4);
        }
        if (ws.boatLowerSmall && ws.boatLowerSmall.width > 0) {
          ctx.drawImage(ws.boatLowerSmall, 925 - 38, 588 - 29 + bob5);
        }
      }
    },

    // TRUE 3/4 ISOMETRIC 3D KTX HIGH-SPEED TRAIN (vertical walls, distinct top roof plane,
    // sculpted 3D aerodynamic nose, bogies on rails — rendered BEFORE station canopy!)
    _renderKtxTrain3D(ctx, dt) {
      const slide = Math.sin(dt * 0.40) * 44;
      _ktxNoseX = 305 + KTX_UX * slide;
      _ktxNoseY = 688 + KTX_UY * slide;

      // 1. Dark undercarriage shadow resting directly on the steel rails
      fillQuad(
        ctx,
        ktxX(-312), ktxY(-312) + 4,
        ktxX(-4),   ktxY(-4) + 4,
        ktxX(-4) + 8, ktxY(-4) + 1,
        ktxX(-312) + 8, ktxY(-312) + 1,
        '#1f2830',
        null
      );

      // 2. Three Coupled 3/4 Isometric 3D KTX Coach Cars (drawn back-to-front for clean 3D overlap!)
      for (let c = 2; c >= 0; c--) {
        const s0 = -76 - (c + 1) * 78; // rear of coach
        const s1 = -76 - c * 78 - 3;   // front of coach (3px vertical coupling gap)
        const x0 = ktxX(s0), y0 = ktxY(s0);
        const x1 = ktxX(s1), y1 = ktxY(s1);

        // Dark vertical car-coupling vestibule gap
        fillQuad(ctx, x1, y1 - 15, x1 + 4, y1 - 13, x1 + 4, y1 + 2, x1, y1 + 1, '#3a4654', null);

        // Undercarriage steel bogies & wheels on the rails
        const b1x = ktxX(s0 + 16), b1y = ktxY(s0 + 16);
        const b2x = ktxX(s1 - 18), b2y = ktxY(s1 - 18);
        fillQuad(ctx, b1x - 6, b1y - 1, b1x + 8, b1y + 5, b1x + 8, b1y + 7, b1x - 6, b1y + 1, '#2a343d', null);
        fillQuad(ctx, b2x - 6, b2y - 1, b2x + 8, b2y + 5, b2x + 8, b2y + 7, b2x - 6, b2y + 1, '#2a343d', null);

        // Visible vertical near side wall (height = 17px, vertical edges!)
        fillQuad(ctx, x0, y0 - 16, x1, y1 - 16, x1, y1 + 2, x0, y0 + 2, '#cbd6e0', '#2e3b46');
        // Shaded dark lower skirt
        fillQuad(ctx, x0, y0 - 2, x1, y1 - 2, x1, y1 + 2, x0, y0 + 2, '#475563', null);
        // Iconic KTX navy-blue horizontal livery stripe (#355F9E)
        fillQuad(ctx, x0, y0 - 12, x1, y1 - 12, x1, y1 - 4, x0, y0 - 4, '#355f9e', null);
        // Continuous dark tinted passenger window band (#283B52)
        fillQuad(ctx, x0, y0 - 11, x1, y1 - 11, x1, y1 - 6, x0, y0 - 6, '#283b52', null);

        // Crisp light-blue specular window reflections (#7FA6CC) & mullions
        for (let w = 0; w < 6; w++) {
          const ws = s0 + 7 + w * 11;
          const wx0 = ktxX(ws), wy0 = ktxY(ws);
          const wx1 = ktxX(ws + 6), wy1 = ktxY(ws + 6);
          fillQuad(ctx, wx0, wy0 - 10, wx1, wy1 - 10, wx1, wy1 - 8, wx0, wy0 - 8, '#7fa6cc', null);
        }

        // Distinct 3/4 Isometric Top Silver-White Roof Plane (#E8EEF2 sunlit top + #C5D0DA shoulder)
        fillQuad(
          ctx,
          x0, y0 - 16,
          x1, y1 - 16,
          x1 + KTX_WX, y1 - 16 + KTX_WY,
          x0 + KTX_WX, y0 - 16 + KTX_WY,
          '#e8eef2',
          '#2e3b46'
        );
        // Beveled roof shoulder near eaves (#C5D0DA)
        fillQuad(
          ctx,
          x0 + 1, y0 - 16,
          x1 - 1, y1 - 16,
          x1 + 3, y1 - 18,
          x0 + 3, y0 - 18,
          '#c5d0da',
          null
        );

        // Rooftop AC pod (3D shaded box on roof)
        const ac0 = s0 + 24;
        const ac1 = s0 + 46;
        fillQuad(
          ctx,
          ktxX(ac0) + 3, ktxY(ac0) - 18,
          ktxX(ac1) + 3, ktxY(ac1) - 18,
          ktxX(ac1) + 9, ktxY(ac1) - 21,
          ktxX(ac0) + 9, ktxY(ac0) - 21,
          '#b4c2ce',
          '#5a6b7a'
        );
      }

      // 3. Sculpted 3D Aerodynamic KTX Power Car & Streamlined Nose Cone (s = -75 .. 0)
      const p0x = ktxX(-75), p0y = ktxY(-75); // rear of power car
      const p1x = ktxX(-28), p1y = ktxY(-28); // start of sloped windshield
      const p2x = ktxX(-8),  p2y = ktxY(-8);  // nose crest
      const tipX = ktxX(4),  tipY = ktxY(4);  // aerodynamic nose tip

      // Front bogie under power car
      fillQuad(ctx, ktxX(-54), ktxY(-54), ktxX(-38), ktxY(-38) + 2, ktxX(-38), ktxY(-38) + 4, ktxX(-54), ktxY(-54) + 2, '#2a343d', null);

      // Near vertical side wall of power car tapering into nose
      ctx.beginPath();
      ctx.moveTo(p0x, p0y - 16);
      ctx.lineTo(p1x, p1y - 16);
      ctx.lineTo(p2x, p2y - 9);
      ctx.lineTo(tipX, tipY - 1);
      ctx.lineTo(tipX - 3, tipY + 3);
      ctx.lineTo(p0x, p0y + 2);
      ctx.closePath();
      ctx.fillStyle = '#dce4ec';
      ctx.fill();
      ctx.strokeStyle = '#2e3b46';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Lower shaded cowling skirt
      fillQuad(ctx, p0x, p0y - 2, tipX - 3, tipY - 1, tipX - 3, tipY + 3, p0x, p0y + 2, '#475563', null);

      // KTX Navy Blue sweeping side stripe (#355F9E)
      fillQuad(ctx, p0x, p0y - 12, p1x + 6, p1y - 11, p2x - 2, p2y - 4, p0x, p0y - 4, '#355f9e', null);
      // Dark tinted crew window strip
      fillQuad(ctx, p0x + 2, p0y - 11, p1x - 2, p1y - 11, p1x - 2, p1y - 6, p0x + 2, p0y - 6, '#283b52', null);

      // 3D Top Roof Plane of power car (s = -75..-28)
      fillQuad(
        ctx,
        p0x, p0y - 16,
        p1x, p1y - 16,
        p1x + KTX_WX, p1y - 16 + KTX_WY,
        p0x + KTX_WX, p0y - 16 + KTX_WY,
        '#e8eef2',
        '#2e3b46'
      );

      // Sculpted 3D Sloped Aerodynamic Nose Top & Wrap-Around Cockpit Windshield
      fillQuad(
        ctx,
        p1x, p1y - 16,
        p2x, p2y - 9,
        p2x + 8, p2y - 13,
        p1x + KTX_WX, p1y - 16 + KTX_WY,
        '#1f3347',
        '#2e3b46'
      );
      // Specular glass highlight across curved windshield
      fillQuad(
        ctx,
        p1x + 4, p1y - 15,
        p2x - 2, p2y - 11,
        p2x + 3, p2y - 13,
        p1x + 9, p1y - 17,
        '#8cc7e8',
        null
      );

      // Sculpted silver nose cone cap (p2 -> tip)
      fillQuad(
        ctx,
        p2x, p2y - 9,
        tipX, tipY - 1,
        tipX + 6, tipY - 4,
        p2x + 8, p2y - 13,
        '#f2f6fa',
        '#2e3b46'
      );

      // Glowing twin nose headlights
      ctx.fillStyle = '#fff5b8';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(Math.round(tipX - 2), Math.round(tipY - 3), 7, 5);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fffce0';
      ctx.fillRect(Math.round(tipX - 3), Math.round(tipY - 2), 3, 2);
      ctx.fillRect(Math.round(tipX + 2), Math.round(tipY - 4), 2, 2);

      // Crisp "KTX" lettering on the near nose panel
      if (PixelCity.PixelFont) {
        PixelCity.PixelFont.drawText(ctx, 'KTX', Math.round(p2x - 6), Math.round(p2y - 4), KTX_FONT_OPTS);
      }

      // Roof pantograph atop power car
      const panX = ktxX(-62) + 6;
      const panY = ktxY(-62) - 19;
      ctx.strokeStyle = '#3a4654';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(panX - 6, panY);
      ctx.lineTo(panX + 2, panY - 7);
      ctx.lineTo(panX + 9, panY);
      ctx.moveTo(panX - 4, panY - 7);
      ctx.lineTo(panX + 8, panY - 7);
      ctx.stroke();
    },

    // KTX Station Canopy Roof & Foreground Columns drawn ABOVE the KTX train
    // so the KTX genuinely emerges from UNDERNEATH the arched glass roof!
    _renderKtxCanopyOverlay(ctx) {
      // 1. Foreground steel vertical support columns (matching backdrop.js)
      for (let i = 0; i < CANOPY_COL_X.length; i++) {
        const cx = CANOPY_COL_X[i];
        const cy = CANOPY_COL_Y[i];
        const cw = CANOPY_COL_W[i];
        const ch = CANOPY_COL_H[i];
        // Flared base footing
        ctx.fillStyle = '#343e4a';
        ctx.fillRect(cx - 2, cy + ch - 4, cw + 4, 5);
        ctx.strokeStyle = '#2e3b46';
        ctx.lineWidth = 1;
        ctx.strokeRect(cx - 1.5, cy + ch - 3.5, cw + 3, 4);
        // Column body + sunlit flange
        ctx.fillStyle = '#485460';
        ctx.fillRect(cx, cy, cw, ch - 3);
        ctx.strokeRect(cx + 0.5, cy + 0.5, cw - 1, ch - 4);
        ctx.fillStyle = '#6d7e8e';
        ctx.fillRect(cx + 1, cy + 1, 2, ch - 5);
      }

      // 2. Arched silver-glass KTX Station Canopy roof shell
      ctx.beginPath();
      ctx.moveTo(0, 492);
      ctx.lineTo(54, 504);
      ctx.lineTo(102, 520);
      ctx.lineTo(130, 538);
      ctx.lineTo(124, 546);
      ctx.lineTo(94, 536);
      ctx.lineTo(46, 544);
      ctx.lineTo(0, 564);
      ctx.closePath();
      ctx.fillStyle = '#b6cad6';
      ctx.fill();
      ctx.strokeStyle = '#2e3b46';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Sunlit glass crown band
      ctx.beginPath();
      ctx.moveTo(0, 498);
      ctx.lineTo(52, 510);
      ctx.lineTo(96, 524);
      ctx.lineTo(116, 536);
      ctx.lineTo(88, 530);
      ctx.lineTo(42, 534);
      ctx.lineTo(0, 548);
      ctx.closePath();
      ctx.fillStyle = '#dce9ee';
      ctx.fill();
      ctx.strokeStyle = '#6c8292';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Arched steel structural ribs clipped cleanly inside the canopy roof shell
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 492);
      ctx.lineTo(54, 504);
      ctx.lineTo(102, 520);
      ctx.lineTo(130, 538);
      ctx.lineTo(124, 546);
      ctx.lineTo(94, 536);
      ctx.lineTo(46, 544);
      ctx.lineTo(0, 564);
      ctx.closePath();
      ctx.clip();
      ctx.strokeStyle = '#485a68';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const xTop = t * 112;
        const yTop = 493 + t * 35;
        ctx.beginPath();
        ctx.moveTo(xTop, yTop);
        ctx.quadraticCurveTo(xTop + 26, yTop + 16, Math.max(0, xTop - 8), yTop + 56);
        ctx.stroke();
      }
      ctx.restore();
    },

    _renderAirplaneAndBanner(ctx, elapsed, dt, atlas) {
      const driftX = Math.round(Math.sin(dt * 0.35) * 26);
      const bobY = Math.round(Math.sin(dt * 2.2) * 3.0);
      const px = 336 + driftX;
      const py = 61 + bobY;

      const bx = 382 + driftX;
      const by = 48 + bobY;
      const bw = 176;
      const bh = 26;
      const flutter = Math.round(Math.sin(elapsed * 5.0) * 1.5);

      // 1. Twin tow-line rigging
      ctx.strokeStyle = '#5a6570';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px + 29, py + 1);
      ctx.lineTo(bx, by + 4);
      ctx.moveTo(px + 29, py + 1);
      ctx.lineTo(bx, by + bh - 4);
      ctx.stroke();

      // 2. Soft-outlined warm cream swallowtail banner with animated cloth-wave fold shading
      ctx.fillStyle = '#5a6570';
      ctx.beginPath();
      ctx.moveTo(bx - 1, by - 1);
      ctx.lineTo(bx + bw + 1, by - 1 + flutter);
      ctx.lineTo(bx + bw - 11, by + 13 + flutter);
      ctx.lineTo(bx + bw + 1, by + bh + 1 + flutter);
      ctx.lineTo(bx - 1, by + bh + 1);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#f4f0e4';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + bw - 1, by + flutter);
      ctx.lineTo(bx + bw - 12, by + 13 + flutter);
      ctx.lineTo(bx + bw - 1, by + bh + flutter);
      ctx.lineTo(bx, by + bh);
      ctx.closePath();
      ctx.fill();

      // Animated subtle cloth shading waves
      const waveShift = Math.round(Math.sin(elapsed * 3.8) * 6);
      ctx.fillStyle = '#e5dfd0';
      ctx.fillRect(bx + 36 + waveShift, by + 1, 18, bh - 2);
      ctx.fillRect(bx + 102 + waveShift, by + 1, 20, bh - 2);
      ctx.fillStyle = '#d9d2c1';
      ctx.fillRect(bx + 1, by + bh - 3, bw - 15, 2);

      // 3. Cleanly centered "WELCOME TO BUSAN"
      if (PixelCity.PixelFont) {
        const tx = bx + 83;
        const ty = by + 8 + Math.round(flutter * 0.4);
        PixelCity.PixelFont.drawText(ctx, 'WELCOME TO BUSAN', tx, ty, BANNER_FONT_OPTS);
      }

      // 4. 3D Propeller Airplane + translucent spinning prop disc
      const ws = atlas && atlas.worldSprites ? atlas.worldSprites : null;
      if (ws && ws.propPlane && ws.propPlane.width > 0) {
        ctx.drawImage(ws.propPlane, px - 35, py - 18);
      }
      const propH = ((Math.floor(elapsed * 24) & 1) === 0) ? 16 : 12;
      ctx.fillStyle = '#8fa0ad';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(px - 33, py - (propH >> 1) + 1, 3, propH);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.85;
      ctx.fillRect(px - 32, py - (propH >> 1) + 2, 1, propH - 2);
      ctx.globalAlpha = 1;
    },

    _renderSeagulls(ctx, elapsed, dt) {
      for (let i = 0; i < GULL_X.length; i++) {
        const span = GULL_W[i];
        const half = span >> 1;
        const mid = Math.max(3, Math.round(half * 0.52));
        const gx = Math.round(GULL_X[i] + Math.sin(dt * 0.40 + GULL_PH[i]) * GULL_SPD[i]);
        const gy = Math.round(GULL_Y[i] + Math.sin(elapsed * 2.2 + GULL_PH[i]) * 3);
        const flap = Math.sin(elapsed * 5.2 + GULL_PH[i] * 2.0);
        const archH = Math.round(Math.max(2, half * 0.34) + flap * Math.max(1.5, half * 0.24));
        const tipDrop = Math.round(flap * Math.max(1.5, half * 0.22));
        const thick = span >= 18 ? 3 : 2;

        ctx.strokeStyle = '#8faac0';
        ctx.lineWidth = thick;
        ctx.beginPath();
        ctx.moveTo(gx - half, gy - tipDrop + 1);
        ctx.lineTo(gx - mid, gy - archH + 1);
        ctx.lineTo(gx, gy + 2);
        ctx.lineTo(gx + mid, gy - archH + 1);
        ctx.lineTo(gx + half, gy - tipDrop + 1);
        ctx.stroke();

        ctx.strokeStyle = '#f8fbf9';
        ctx.lineWidth = thick;
        ctx.beginPath();
        ctx.moveTo(gx - half, gy - tipDrop);
        ctx.lineTo(gx - mid, gy - archH);
        ctx.lineTo(gx, gy + 1);
        ctx.lineTo(gx + mid, gy - archH);
        ctx.lineTo(gx + half, gy - tipDrop);
        ctx.stroke();

        ctx.fillStyle = '#f8fbf9';
        ctx.fillRect(gx - 2, gy - 1, 5, thick + 1);
        ctx.fillStyle = '#8faac0';
        ctx.fillRect(gx - 1, gy + thick, 3, 1);

        ctx.fillStyle = '#33414d';
        const tipLen = span >= 18 ? 3 : 2;
        ctx.fillRect(gx - half - 1, gy - tipDrop - 1, tipLen, Math.max(2, thick - 1));
        ctx.fillRect(gx + half - tipLen + 1, gy - tipDrop - 1, tipLen, Math.max(2, thick - 1));
      }
    }
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, MathUtils, atlas) {
    const dt = elapsed - 1.0;
    const spriteAtlas = atlas || PixelCity.SpriteAtlas;
    BusanEffects._renderOceanAndSurf(ctx, elapsed);
    BusanEffects._renderGwanganTraffic(ctx, dt);
    BusanEffects._renderSkyCapsules(ctx, dt);
    BusanEffects._renderWatercraft(ctx, elapsed, dt, spriteAtlas);
    // KTX renders BEFORE the station canopy overlay so it emerges from underneath the roof!
    BusanEffects._renderKtxTrain3D(ctx, dt);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, MathUtils, isCustomMap) {
    if (!isCustomMap) {
      const dt = elapsed - 1.0;
      const spriteAtlas = PixelCity.SpriteAtlas;
      BusanEffects._renderKtxCanopyOverlay(ctx);
      BusanEffects._renderAirplaneAndBanner(ctx, elapsed, dt, spriteAtlas);
      BusanEffects._renderSeagulls(ctx, elapsed, dt);
    }
    ctx.globalAlpha = 1;
  };
})(window);
