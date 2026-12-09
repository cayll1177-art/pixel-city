/* ==========================================================================
   World Pack: Niagara Falls — backdrop-pass2.js (Iteration 5 Masterpiece)
   Pass 2:
   - Atmospheric NY Skyline, Skylon Tower, Power Station, Airy Rainbow Bridge
     & Asymmetric Observation Tower
   - American Falls continuous foaming whitewater cascade apron (#c8dfe0 base
     + #e6f0f0 churning crests) sloping from (165,330) to (430,415), seamlessly
     connecting falls to #8eb8b6 river surf, with 42 clustered warm-ochre/brown
     boulders (#7b6e57, #9c8e74, #4a4337) emerging OUT of the whitewater foam
     (ZERO straight diagonal slash bars, ZERO isolated boulders!)
   - Raw jagged Niagara Gorge limestone cliffs on Goat Island & Table Rock
   - Enriched Terrapin Point terrace: textured sunlit lawn (#7c9446, #8b9e50),
     curved stone walkways (#c2baa6) & 4 leafy tree crowns encroaching from
     left (x=485..525) & right (x=590..620)
   - Horseshoe Falls right Canadian brink curved continuously to (1210, 338)
     against Table Rock cliff with smooth inward-curving water streams
   - Silky, luminous Rising Mist Plume (x=740..1070, y=0..440) built from 48
     overlapping soft-feathered radial mist washes (ZERO octagon polygon edges,
     static offscreen render -> ZERO runtime GC!)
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

  function fillPixelEllipse(ctx, cx, cy, rx, ry) {
    if (rx <= 1 || ry <= 1) return;
    const iry = Math.floor(ry);
    for (let dy = -iry; dy <= iry; dy += 2) {
      const ratio = dy / ry;
      const span = Math.floor(rx * Math.sqrt(Math.max(0, 1 - ratio * ratio)));
      if (span > 0) ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2, 2);
    }
  }

  // Silky soft-feathered radial mist wash (renders once into static pass2 -> ZERO octagon edges, ZERO runtime GC!)
  function drawSoftRadialMist(ctx, cx, cy, rx, ry, r, g, b, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / Math.max(1, rx));
    const grad = ctx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx);
    grad.addColorStop(0.00, 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')');
    grad.addColorStop(0.48, 'rgba(' + r + ',' + g + ',' + b + ',' + (alpha * 0.58).toFixed(3) + ')');
    grad.addColorStop(0.80, 'rgba(' + r + ',' + g + ',' + b + ',' + (alpha * 0.18).toFixed(3) + ')');
    grad.addColorStop(1.00, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Soft sunlit cumulus mist billow at falls base (silky radial washes + cool recessed shadow)
  function drawSoftBaseBillow(ctx, cx, cy, rx, ry, alpha) {
    drawSoftRadialMist(ctx, cx, cy, rx * 1.25, ry * 1.15, 234, 244, 245, alpha * 0.38);
    drawSoftRadialMist(ctx, cx - rx * 0.08, cy + ry * 0.25, rx * 0.85, ry * 0.62, 194, 214, 216, alpha * 0.42);
    drawSoftRadialMist(ctx, cx + rx * 0.04, cy - ry * 0.06, rx * 0.92, ry * 0.78, 240, 247, 247, alpha * 0.72);
    drawSoftRadialMist(ctx, cx + rx * 0.14, cy - ry * 0.22, rx * 0.62, ry * 0.50, 246, 251, 251, alpha * 0.82);
  }

  // Crisp 16-bit stippled leaf-cluster tree crown
  function drawStippledTreeCrown(ctx, cx, cy, rx, ry, rng, palette) {
    const p = palette || ['#283a24', '#3b543c', '#5d6f47', '#878f57', '#a6ae6d'];
    const subCount = 3 + Math.floor(rng() * 3);
    const subs = [];
    for (let i = 0; i < subCount; i++) {
      const ox = (rng() - 0.5) * rx * 1.05;
      const oy = (rng() - 0.5) * ry * 0.75;
      const srx = Math.max(4, rx * (0.48 + rng() * 0.34));
      const sry = Math.max(3, ry * (0.48 + rng() * 0.34));
      subs.push([cx + ox, cy + oy, srx, sry]);
    }

    ctx.fillStyle = p[0];
    for (let i = 0; i < subs.length; i++) {
      fillPixelEllipse(ctx, subs[i][0] + 2, subs[i][1] + 2, subs[i][2], subs[i][3]);
    }
    ctx.fillStyle = p[1];
    for (let i = 0; i < subs.length; i++) {
      fillPixelEllipse(ctx, subs[i][0], subs[i][1], subs[i][2] * 0.94, subs[i][3] * 0.90);
    }
    const leafDots = Math.max(14, Math.floor(rx * ry * 0.14));
    ctx.fillStyle = p[2];
    for (let i = 0; i < leafDots; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng()) * 0.92;
      const lx = Math.round(cx - rx * 0.08 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.10 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx, ly, (i & 1) ? 3 : 2, 2);
    }
    ctx.fillStyle = p[3];
    for (let i = 0; i < Math.floor(leafDots * 0.65); i++) {
      const ang = -Math.PI * 1.05 + rng() * Math.PI * 1.1;
      const dist = Math.sqrt(rng()) * 0.84;
      const lx = Math.round(cx - rx * 0.18 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.22 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx, ly, 2, 2);
    }
    if (p[4]) {
      ctx.fillStyle = p[4];
      for (let i = 0; i < Math.max(4, Math.floor(leafDots * 0.24)); i++) {
        const ang = -Math.PI * 0.95 + rng() * Math.PI * 0.85;
        const dist = 0.2 + rng() * 0.65;
        const lx = Math.round(cx - rx * 0.22 + Math.cos(ang) * rx * dist);
        const ly = Math.round(cy - ry * 0.28 + Math.sin(ang) * ry * dist);
        ctx.fillRect(lx, ly, 2, 2);
      }
    }
  }

  // Faceted angular limestone/ochre boulder
  function drawCraggyBoulder(ctx, cx, cy, rx, ry, rng, cols) {
    const c = cols || ['#332d25', '#4a4337', '#7b6e57', '#9c8e74'];
    const j1 = (rng() - 0.5) * rx * 0.35;
    const j2 = (rng() - 0.5) * ry * 0.30;
    const j3 = (rng() - 0.5) * rx * 0.25;
    fillPoly(ctx, [
      [cx - rx, cy + ry * 0.42],
      [cx - rx * 0.72, cy - ry * 0.55],
      [cx + j1, cy - ry],
      [cx + rx * 0.78, cy - ry * 0.48],
      [cx + rx, cy + ry * 0.36],
      [cx + rx * 0.55, cy + ry],
      [cx - rx * 0.58, cy + ry]
    ], c[0]);
    fillPoly(ctx, [
      [cx - rx * 0.92, cy + ry * 0.20],
      [cx - rx * 0.68, cy - ry * 0.55],
      [cx + j1, cy - ry],
      [cx + rx * 0.68, cy - ry * 0.46],
      [cx + rx * 0.72, cy + ry * 0.22],
      [cx - rx * 0.15, cy + ry * 0.55]
    ], c[1]);
    fillPoly(ctx, [
      [cx - rx * 0.86, cy + ry * 0.08],
      [cx - rx * 0.62, cy - ry * 0.56],
      [cx + j1, cy - ry],
      [cx + rx * 0.32 + j3, cy - ry * 0.44 + j2],
      [cx - rx * 0.10, cy + ry * 0.16]
    ], c[2]);
    fillPoly(ctx, [
      [cx - rx * 0.54, cy - ry * 0.52],
      [cx + j1, cy - ry],
      [cx + rx * 0.20, cy - ry * 0.62],
      [cx - rx * 0.22, cy - ry * 0.26]
    ], c[3]);
    ctx.fillStyle = c[0];
    ctx.fillRect(Math.round(cx + j3 * 0.5), Math.round(cy - ry * 0.35), 1, Math.max(3, Math.round(ry * 0.65)));
  }

  // Raw jagged Niagara Gorge limestone cliff renderer (ZERO rectangular masonry joints!)
  function drawJaggedLimestoneCliff(ctx, x0, x1, topYFn, botYFn, rng) {
    const basePts = [[x0, topYFn(x0)], [x1, topYFn(x1)], [x1, botYFn(x1)], [x0, botYFn(x0)]];
    fillPoly(ctx, basePts, '#2c3536');

    let cx = x0;
    while (cx < x1) {
      const cw = 9 + Math.floor(rng() * 14);
      const nx = Math.min(x1, cx + cw);
      const t0 = topYFn(cx);
      const t1 = topYFn(nx);
      const b0 = botYFn(cx);
      const b1 = botYFn(nx);
      const h = Math.max(20, ((b0 + b1) - (t0 + t1)) * 0.5);

      const m1y = t0 + h * (0.28 + rng() * 0.14);
      const m2y = t0 + h * (0.62 + rng() * 0.14);
      const k1 = Math.round((rng() - 0.5) * 8);
      const k2 = Math.round((rng() - 0.5) * 9);
      const k3 = Math.round((rng() - 0.5) * 7);

      const colTone = rng() < 0.38 ? '#474d4e' : (rng() < 0.72 ? '#5d6263' : '#3a4243');
      fillPoly(ctx, [
        [cx - 1, t0], [nx + 1, t1],
        [nx + k1, m1y], [nx + k2, m2y], [nx + k3, b1],
        [cx + k3 - 1, b0], [cx + k2 - 1, m2y], [cx + k1 - 1, m1y]
      ], colTone);

      const bevelW = Math.max(2, Math.round((nx - cx) * (0.35 + rng() * 0.25)));
      fillPoly(ctx, [
        [cx, t0 + 2], [cx + bevelW, t0 + 4],
        [cx + bevelW + k1, m1y], [cx + bevelW + k2, m2y], [cx + bevelW + k3, b0 - 4],
        [cx + k3, b0 - 2], [cx + k2, m2y], [cx + k1, m1y]
      ], rng() > 0.45 ? '#7d7362' : '#5d6263');

      ctx.strokeStyle = '#2c3536';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nx, t1);
      ctx.lineTo(nx + k1, m1y);
      ctx.lineTo(nx + k2, m2y);
      ctx.lineTo(nx + k3, b1);
      ctx.stroke();

      cx = nx;
    }

    const ledgeCount = Math.max(10, Math.floor((x1 - x0) / 8));
    for (let i = 0; i < ledgeCount; i++) {
      const lx = x0 + Math.floor(rng() * (x1 - x0 - 10));
      const lw = 12 + Math.floor(rng() * 24);
      const tY = topYFn(lx);
      const bY = botYFn(lx);
      const ly = tY + 6 + Math.floor(rng() * Math.max(10, bY - tY - 16));
      const tilt = Math.round((rng() - 0.5) * 10);
      const lh = 4 + Math.floor(rng() * 7);
      const mx = lx + Math.round(lw * (0.4 + rng() * 0.2));

      fillPoly(ctx, [
        [lx - 1, ly + lh], [mx, ly + Math.round(tilt * 0.5) + lh + 2],
        [lx + lw + 1, ly + tilt + lh],
        [lx + lw - 2, ly + tilt + lh + 5], [mx, ly + Math.round(tilt * 0.5) + lh + 6],
        [lx + 2, ly + lh + 4]
      ], '#2c3536');

      fillPoly(ctx, [
        [lx, ly], [mx, ly + Math.round(tilt * 0.4) - 2], [lx + lw, ly + tilt],
        [lx + lw - 2, ly + tilt + lh], [mx, ly + Math.round(tilt * 0.5) + lh + 1],
        [lx + 1, ly + lh]
      ], rng() > 0.45 ? '#998d78' : '#7d7362');
    }

    const vineCount = Math.max(12, Math.floor((x1 - x0) / 6));
    for (let i = 0; i < vineCount; i++) {
      const vx = x0 + 3 + Math.floor(rng() * (x1 - x0 - 6));
      const tY = topYFn(vx);
      const bY = botYFn(vx);
      const vy = tY + Math.floor(rng() * Math.max(8, (bY - tY) * 0.48));
      const vLen = 10 + Math.floor(rng() * 26);
      for (let dy = 0; dy < vLen; dy += 3) {
        const jx = Math.round(Math.sin(dy * 0.35 + i) * 2);
        ctx.fillStyle = (dy % 6 === 0) ? '#5d6f47' : ((dy % 9 === 0) ? '#2c3d28' : '#475e38');
        ctx.fillRect(vx + jx, vy + dy, 3 + (dy & 1), 3);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 1. Atmospheric Niagara Falls NY Skyline (x: 135..520, y: 155..225)
  // --------------------------------------------------------------------------
  function drawNYSkyline(ctx, rng) {
    ctx.fillStyle = '#9fb2b8';
    ctx.fillRect(208, 206, 22, 14);
    ctx.fillStyle = '#b9c6c8';
    ctx.fillRect(210, 204, 18, 3);
    ctx.fillStyle = '#92a5ab';
    ctx.fillRect(236, 209, 18, 11);

    ctx.fillStyle = '#759198';
    ctx.fillRect(262, 187, 40, 31);
    ctx.fillStyle = '#95b0b6';
    ctx.fillRect(263, 188, 32, 30);
    ctx.fillStyle = '#b4c9ce';
    ctx.fillRect(272, 183, 21, 5);
    ctx.fillRect(263, 188, 32, 2);
    ctx.fillStyle = '#5c7880';
    for (let y = 193; y < 214; y += 5) {
      for (let x = 266; x < 294; x += 6) {
        ctx.fillRect(x, y, 4, 2);
      }
    }

    ctx.fillStyle = '#b2aaa2';
    ctx.fillRect(316, 205, 22, 13);
    ctx.fillStyle = '#979490';
    ctx.fillRect(340, 208, 28, 10);
    ctx.fillStyle = '#8d9ca2';
    ctx.fillRect(370, 205, 14, 13);

    ctx.fillStyle = '#8a644b';
    ctx.fillRect(386, 174, 21, 44);
    ctx.fillStyle = '#b88c6a';
    ctx.fillRect(387, 174, 15, 44);
    ctx.fillStyle = '#cca686';
    ctx.fillRect(388, 174, 6, 44);
    ctx.fillStyle = '#8a644b';
    ctx.fillRect(388, 168, 17, 6);
    ctx.fillStyle = '#b88c6a';
    ctx.fillRect(389, 168, 12, 6);
    ctx.fillStyle = '#cca686';
    ctx.fillRect(391, 164, 10, 4);
    ctx.fillStyle = '#dec0a4';
    ctx.fillRect(393, 160, 6, 4);
    ctx.fillStyle = '#e8d0b8';
    ctx.fillRect(395, 157, 2, 3);
    ctx.fillStyle = '#6e4e3a';
    for (let y = 176; y < 214; y += 4) {
      ctx.fillRect(390, y, 2, 2);
      ctx.fillRect(394, y, 2, 2);
      ctx.fillRect(398, y, 2, 2);
    }

    ctx.fillStyle = '#b5b4ac';
    fillPixelEllipse(ctx, 420, 213, 13, 9);
    ctx.fillStyle = '#d0cfc7';
    fillPixelEllipse(ctx, 419, 211, 11, 7);
    ctx.fillStyle = '#e6e5de';
    fillPixelEllipse(ctx, 417, 209, 6, 4);

    ctx.fillStyle = '#7a5d54';
    ctx.fillRect(428, 187, 34, 31);
    ctx.fillStyle = '#997b70';
    ctx.fillRect(429, 187, 27, 31);
    ctx.fillStyle = '#b08f82';
    ctx.fillRect(430, 187, 20, 29);
    ctx.fillStyle = '#8e736a';
    ctx.fillRect(436, 182, 16, 5);
    ctx.fillStyle = '#c4a496';
    ctx.fillRect(437, 182, 12, 2);
    ctx.fillStyle = '#624b44';
    for (let y = 191; y < 214; y += 5) {
      for (let x = 432; x < 454; x += 6) {
        ctx.fillRect(x, y, 3, 2);
      }
    }

    ctx.fillStyle = '#a2aba9';
    ctx.fillRect(486, 202, 18, 14);
    ctx.fillStyle = '#babcb4';
    ctx.fillRect(506, 206, 14, 10);

    // Subtle atmospheric horizon haze wash across distant NY skyline (x=200..520, y=160..220)
    const hazeGrad = ctx.createLinearGradient(0, 160, 0, 220);
    hazeGrad.addColorStop(0.00, 'rgba(195,224,235,0.06)');
    hazeGrad.addColorStop(0.35, 'rgba(195,224,235,0.22)');
    hazeGrad.addColorStop(0.85, 'rgba(195,224,235,0.24)');
    hazeGrad.addColorStop(1.00, 'rgba(195,224,235,0.12)');
    ctx.fillStyle = hazeGrad;
    ctx.fillRect(200, 160, 320, 60);

    // Keep the iconic stepped Art Deco spire crisp through the haze
    ctx.fillStyle = '#b88c6a';
    ctx.fillRect(389, 168, 12, 6);
    ctx.fillStyle = '#cca686';
    ctx.fillRect(391, 164, 10, 4);
    ctx.fillStyle = '#dec0a4';
    ctx.fillRect(393, 160, 6, 4);
    ctx.fillStyle = '#efe0ce';
    ctx.fillRect(395, 157, 2, 3);
    ctx.fillStyle = '#d8b698';
    ctx.fillRect(388, 174, 2, 34);

    const nyPal = ['#2e462d', '#3f5d3c', '#5c7548', '#7e8f54', '#9aa868'];
    for (let x = 154; x < 475; x += 11) {
      drawStippledTreeCrown(ctx, x, 224 + Math.floor(Math.sin(x * 0.08) * 3), 9 + (x % 3), 7, rng, nyPal);
    }
  }

  // --------------------------------------------------------------------------
  // 2. Refined Skylon Tower (x: 1185..1225, y: 55..235)
  // --------------------------------------------------------------------------
  function drawSkylonTower(ctx) {
    const cx = 1206;
    ctx.fillStyle = '#6e6862';
    ctx.fillRect(cx - 1, 55, 2, 22);
    ctx.fillStyle = '#c2bab2';
    ctx.fillRect(cx, 55, 1, 18);
    ctx.fillStyle = '#8a837b';
    ctx.fillRect(cx - 3, 72, 6, 5);

    ctx.fillStyle = '#6e6862';
    fillPixelEllipse(ctx, cx, 81, 16, 6);
    ctx.fillStyle = '#9a938a';
    fillPixelEllipse(ctx, cx - 1, 80, 14, 5);
    ctx.fillStyle = '#c2bbb2';
    fillPixelEllipse(ctx, cx - 3, 79, 10, 3);

    ctx.fillStyle = '#6e6862';
    fillPixelEllipse(ctx, cx, 91, 20, 11);
    ctx.fillStyle = '#9a938a';
    fillPixelEllipse(ctx, cx - 2, 90, 18, 9);
    ctx.fillStyle = '#bcb5ac';
    fillPixelEllipse(ctx, cx - 4, 88, 13, 6);

    ctx.fillStyle = '#5c5650';
    ctx.fillRect(1188, 84, 36, 2);
    ctx.fillStyle = '#cfc9c0';
    ctx.fillRect(1189, 83, 28, 1);

    ctx.fillStyle = '#36444a';
    ctx.fillRect(1187, 86, 38, 4);
    ctx.fillStyle = '#6e8791';
    for (let x = 1190; x < 1222; x += 4) ctx.fillRect(x, 87, 2, 2);

    ctx.fillStyle = '#6e6862';
    ctx.fillRect(1186, 90, 40, 3);
    ctx.fillStyle = '#d8d2c9';
    ctx.fillRect(1187, 90, 28, 1);

    ctx.fillStyle = '#3c4b52';
    ctx.fillRect(1189, 93, 34, 4);
    ctx.fillStyle = '#637a84';
    for (let x = 1192; x < 1220; x += 5) ctx.fillRect(x, 94, 2, 2);

    ctx.fillStyle = '#5c5650';
    ctx.fillRect(1190, 97, 32, 2);
    ctx.fillStyle = '#bab3aa';
    ctx.fillRect(1191, 97, 22, 1);

    fillPoly(ctx, [[1191, 99], [1221, 99], [1214, 113], [1198, 113]], '#6e6862');
    fillPoly(ctx, [[1193, 99], [1209, 99], [1206, 113], [1198, 113]], '#9a938a');

    fillPoly(ctx, [[1199, 112], [1213, 112], [1217, 232], [1195, 232]], '#6e6862');
    fillPoly(ctx, [[1199, 112], [1208, 112], [1209, 232], [1195, 232]], '#9a938a');
    ctx.fillStyle = '#bcb5ac';
    ctx.fillRect(1200, 113, 3, 118);
    ctx.fillStyle = '#57514c';
    ctx.fillRect(1205, 113, 2, 118);
    ctx.fillRect(1211, 113, 2, 118);
  }

  // --------------------------------------------------------------------------
  // 3. Softened Niagara Parks Power Station & Canadian Shoreline
  // --------------------------------------------------------------------------
  function drawPowerStationAndCanadianShore(ctx, rng) {
    const caPal = ['#263c24', '#375436', '#526b42', '#748750', '#92a362'];
    for (let x = 945; x < 1282; x += 11) {
      if (x > 1052 && x < 1128) continue;
      drawStippledTreeCrown(ctx, x, 218 + Math.floor(Math.sin(x * 0.06) * 4), 10, 8, rng, caPal);
    }

    ctx.fillStyle = '#7d8280';
    ctx.fillRect(1068, 211, 42, 6);
    ctx.fillStyle = '#b4b6b2';
    ctx.fillRect(1070, 212, 34, 4);

    ctx.fillStyle = '#7d8280';
    ctx.fillRect(1052, 217, 76, 21);
    ctx.fillStyle = '#a6a8a5';
    ctx.fillRect(1053, 218, 68, 19);
    ctx.fillStyle = '#c5c7c4';
    ctx.fillRect(1052, 217, 72, 2);
    ctx.fillStyle = '#8b908e';
    ctx.fillRect(1053, 226, 68, 2);

    ctx.fillStyle = '#5d6668';
    for (let x = 1058; x <= 1114; x += 7) {
      ctx.fillRect(x, 221, 3, 13);
      ctx.fillStyle = '#8a9496';
      ctx.fillRect(x, 220, 3, 1);
      ctx.fillStyle = '#5d6668';
    }

    ctx.fillStyle = '#9e4743';
    ctx.fillRect(1093, 228, 7, 8);
    ctx.fillStyle = '#bd625d';
    ctx.fillRect(1094, 229, 3, 3);

    drawStippledTreeCrown(ctx, 1052, 228, 10, 8, rng, caPal);
    drawStippledTreeCrown(ctx, 1130, 226, 12, 9, rng, caPal);
    for (let x = 1142; x < 1280; x += 12) {
      drawStippledTreeCrown(ctx, x, 225 + Math.floor(rng() * 4), 10, 7, rng, caPal);
    }

    fillPoly(ctx, [[1018, 236], [1280, 248], [1280, 256], [1018, 242]], '#586466');
    fillPoly(ctx, [[1018, 235], [1280, 246], [1280, 249], [1018, 238]], '#98a1a2');
  }

  // --------------------------------------------------------------------------
  // 4. Airy Rainbow Bridge & Craggy US Cliff
  // --------------------------------------------------------------------------
  function drawRainbowBridgeAndUSCliff(ctx, rng) {
    const usPal = ['#263a24', '#3b543c', '#5d6f47', '#878f57'];
    fillPoly(ctx, [[0, 240], [22, 246], [16, 286], [0, 286]], '#385137');

    drawJaggedLimestoneCliff(
      ctx, 110, 212,
      function () { return 242; },
      function (x) { return x < 160 ? 322 : 304; },
      rng
    );
    for (let x = 90; x < 208; x += 12) {
      const yBase = x < 142 ? 286 : 254;
      drawStippledTreeCrown(ctx, x, yBase + Math.floor(rng() * 14), 10, 8, rng, usPal);
    }

    fillPoly(ctx, [[78, 316], [156, 310], [174, 336], [124, 344], [84, 330]], '#3b543c');
    fillPoly(ctx, [[92, 320], [150, 316], [158, 330], [116, 334]], '#5d6f47');
    drawCraggyBoulder(ctx, 102, 326, 12, 7, rng, ['#2c3536', '#474d4e', '#7d7362', '#998d78']);
    drawCraggyBoulder(ctx, 142, 324, 14, 8, rng, ['#2c3536', '#474d4e', '#7d7362', '#998d78']);

    ctx.fillStyle = '#474d4e';
    ctx.fillRect(118, 308, 15, 8);
    ctx.fillStyle = '#7b7263';
    ctx.fillRect(119, 309, 11, 6);
    ctx.fillStyle = '#323e3c';
    ctx.fillRect(121, 311, 3, 4);
    ctx.fillRect(126, 311, 3, 4);
    fillPoly(ctx, [[117, 308], [125, 303], [134, 308]], '#5d6263');
    ctx.fillStyle = '#cde2e0';
    ctx.fillRect(84, 331, 34, 2);
    ctx.fillRect(114, 338, 46, 2);

    const deckY = 232;
    const archY = function (x) {
      const t = (x - 24) / 98;
      return Math.round(244 + t * t * 40);
    };

    for (let x = 6; x <= 118; x += 8) {
      const ay = archY(x);
      if (ay > deckY + 3) {
        ctx.fillStyle = '#729396';
        ctx.fillRect(x + 1, deckY + 3, 1, ay - (deckY + 3));
        ctx.fillStyle = '#9db3ba';
        ctx.fillRect(x, deckY + 3, 1, ay - (deckY + 3));
      }
    }

    for (let x = 0; x <= 124; x += 2) {
      const ay = archY(x);
      ctx.fillStyle = '#4a646e';
      ctx.fillRect(x, ay + 2, 2, 2);
      ctx.fillStyle = '#5d7f89';
      ctx.fillRect(x, ay, 2, 2);
      ctx.fillStyle = '#9db3ba';
      ctx.fillRect(x, ay - 1, 2, 1);
    }

    ctx.fillStyle = '#4a646e';
    ctx.fillRect(123, 235, 16, 48);
    ctx.fillStyle = '#729396';
    ctx.fillRect(124, 235, 9, 46);
    ctx.fillStyle = '#9db3ba';
    ctx.fillRect(124, 235, 3, 46);

    ctx.fillStyle = '#4a646e';
    ctx.fillRect(0, deckY + 2, 152, 2);
    ctx.fillStyle = '#729396';
    ctx.fillRect(0, deckY, 152, 2);
    ctx.fillStyle = '#c8dce0';
    ctx.fillRect(0, deckY - 1, 152, 1);
    ctx.fillStyle = '#e2eff2';
    for (let x = 4; x < 146; x += 10) {
      ctx.fillRect(x, deckY - 2, 2, 1);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Prospect Point Observation Tower
  // --------------------------------------------------------------------------
  function drawObservationTower(ctx) {
    ctx.fillStyle = '#345956';
    ctx.fillRect(151, 216, 16, 102);
    ctx.fillStyle = '#4f7d78';
    ctx.fillRect(152, 216, 13, 100);
    ctx.fillStyle = '#7ea9a1';
    ctx.fillRect(154, 218, 7, 96);
    ctx.fillStyle = '#a9cfc8';
    ctx.fillRect(155, 220, 2, 92);
    ctx.fillRect(159, 220, 2, 92);
    ctx.fillStyle = '#2d4d4a';
    for (let y = 228; y < 312; y += 12) {
      ctx.fillRect(152, y, 14, 1);
    }
    ctx.fillStyle = '#345956';
    ctx.fillRect(150, 214, 18, 3);
    ctx.fillStyle = '#7ea9a1';
    ctx.fillRect(152, 215, 11, 1);

    fillPoly(ctx, [
      [155, 235], [208, 235], [202, 239], [156, 239]
    ], '#345956');
    ctx.fillStyle = '#4f7d78';
    ctx.fillRect(155, 231, 53, 4);
    ctx.fillStyle = '#7ea9a1';
    ctx.fillRect(155, 229, 53, 2);
    ctx.fillStyle = '#cfe2df';
    ctx.fillRect(155, 228, 53, 1);
    ctx.fillStyle = '#2d4d4a';
    for (let x = 158; x <= 206; x += 6) {
      ctx.fillRect(x, 228, 1, 4);
    }
    ctx.fillStyle = '#4f7d78';
    ctx.fillRect(139, 232, 12, 3);
    ctx.fillStyle = '#a9cfc8';
    ctx.fillRect(139, 231, 12, 1);
  }

  // --------------------------------------------------------------------------
  // 6. American Falls, Bridal Veil & Continuous Foaming Whitewater Talus Apron
  //    Region: x=135..445, y=252..428
  //    - Continuous organic jagged-edged whitewater cascade apron (#c8dfe0 +
  //      #e6f0f0) sloping diagonally from (165,330) to (430,415), seamlessly
  //      connecting falls to #8eb8b6 river surf
  //    - 42 tightly clustered warm-ochre/brown boulders (#7b6e57, #9c8e74,
  //      #4a4337) emerging OUT of the whitewater foam (ZERO slash bars!)
  // --------------------------------------------------------------------------
  function drawAmericanAndBridalVeilFalls(ctx, rng) {
    function americanTopY(x) {
      const t = (x - 196) / 216;
      return Math.round(254 - Math.sin(t * Math.PI) * 4 + t * 18 + Math.sin(x * 0.05) * 1.5);
    }
    function americanBotY(x) {
      const t = (x - 196) / 216;
      return Math.round(316 + t * 34 + Math.sin(x * 0.05) * 4);
    }

    // 1. Multi-tone shaded curtain base
    for (let x = 196; x <= 410; x += 2) {
      const topY = americanTopY(x);
      const botY = americanBotY(x);
      const h = botY - topY;
      ctx.fillStyle = '#6dae9f';
      ctx.fillRect(x, topY, 2, Math.floor(h * 0.14));
      ctx.fillStyle = '#a4c4c8';
      ctx.fillRect(x, topY + Math.floor(h * 0.14), 2, Math.floor(h * 0.28));
      ctx.fillStyle = '#d8e5e8';
      ctx.fillRect(x, topY + Math.floor(h * 0.42), 2, Math.floor(h * 0.34));
      ctx.fillStyle = '#f0f7f7';
      ctx.fillRect(x, topY + Math.floor(h * 0.76), 2, h - Math.floor(h * 0.76));
    }

    // 2. Irregular fanning water plumes
    let px = 196;
    while (px <= 408) {
      const w = 5 + Math.floor(rng() * 9);
      const topY = americanTopY(px);
      const botY = americanBotY(px);
      const h = botY - topY;
      const r = rng();
      const fan = (rng() - 0.5) * 2.2;

      for (let y = topY; y < botY; y += 2) {
        const frac = (y - topY) / Math.max(1, h);
        const shift = Math.round(fan * frac + Math.sin(y * 0.09 + px * 0.12) * 1.2);
        const cw = Math.max(2, Math.round(w * (0.72 + frac * 0.40)));
        if (r < 0.26) {
          ctx.fillStyle = frac < 0.50 ? '#9ab6bc' : '#cddde0';
        } else if (r < 0.60) {
          ctx.fillStyle = frac < 0.22 ? '#b6cfd2' : (frac < 0.62 ? '#e6f0f0' : '#f0f7f7');
        } else {
          ctx.fillStyle = frac < 0.12 ? '#e6f0f0' : '#f0f7f7';
        }
        ctx.fillRect(px + shift, y, cw, 2);
      }
      ctx.fillStyle = r < 0.26 ? '#6dae9f' : '#f0f7f7';
      fillPixelEllipse(ctx, px + w * 0.5, topY + 2, Math.max(2, w * 0.52), 2);
      px += w;
    }

    // 3. Narrow, Rugged, Shadowed Luna Rock Outcrop
    fillPoly(ctx, [
      [416, 270], [434, 266], [444, 272], [442, 302],
      [445, 326], [438, 352], [418, 350], [412, 324], [415, 296]
    ], '#2c3536');
    fillPoly(ctx, [[417, 274], [432, 270], [436, 296], [420, 302]], '#474d4e');
    fillPoly(ctx, [[418, 276], [428, 274], [426, 290], [418, 292]], '#7d7362');
    fillPoly(ctx, [[424, 302], [438, 298], [440, 326], [422, 328]], '#474d4e');
    fillPoly(ctx, [[422, 306], [433, 303], [431, 318], [420, 320]], '#998d78');
    fillPoly(ctx, [[418, 330], [436, 328], [434, 346], [419, 344]], '#7d7362');
    const lunaPal = ['#263a24', '#3b543c', '#5d6f47', '#878f57'];
    drawStippledTreeCrown(ctx, 424, 260, 14, 10, rng, lunaPal);
    drawStippledTreeCrown(ctx, 437, 265, 11, 8, rng, lunaPal);
    drawStippledTreeCrown(ctx, 422, 276, 8, 6, rng, lunaPal);

    // 4. Sculpted Bridal Veil Falls (x: 444..474, y: 276..364)
    for (let x = 444; x <= 474; x += 2) {
      const t = (x - 444) / 30;
      const topY = Math.round(276 + t * 6 + Math.sin(t * Math.PI) * 2);
      const botY = Math.round(362 - t * 10);
      const h = botY - topY;
      ctx.fillStyle = '#6dae9f';
      ctx.fillRect(x, topY, 2, Math.floor(h * 0.14));
      ctx.fillStyle = '#b4c9d0';
      ctx.fillRect(x, topY + Math.floor(h * 0.14), 2, Math.floor(h * 0.22));
      ctx.fillStyle = '#e6f0f0';
      ctx.fillRect(x, topY + Math.floor(h * 0.36), 2, Math.floor(h * 0.36));
      ctx.fillStyle = '#f0f7f7';
      ctx.fillRect(x, topY + Math.floor(h * 0.72), 2, h - Math.floor(h * 0.72));
    }

    // 5. Soft feathered #8eb8b6 river-surf transition apron along the outer diagonal edge
    for (let i = 0; i < 24; i++) {
      const t = i / 23;
      const sx = Math.round(136 + t * 298);
      const sy = Math.round(358 + t * 64);
      drawSoftRadialMist(ctx, sx, sy + 6, 30, 12, 142, 184, 182, 0.58);
    }

    // 6. Continuous, Organic, Jagged-Edged Whitewater Cascade Apron (#c8dfe0 base + #e6f0f0 crests)
    //    Sloping diagonally from (165, 330) down-right to (430, 415), seamlessly connecting
    //    the base of American Falls to the river surf!
    const apronPts = [];
    // Top edge hugging American Falls impact line
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const ax = Math.round(154 + t * 278);
      const ay = Math.round(316 + t * 44 + Math.sin(i * 1.4) * 4);
      apronPts.push([ax, ay]);
    }
    // Irregular jagged bottom surf edge sloping from (432, 418) back to (138, 366)
    for (let i = 16; i >= 0; i--) {
      const t = i / 16;
      const ax = Math.round(138 + t * 294);
      const ay = Math.round(364 + t * 56 + Math.sin(i * 1.9 + 0.7) * 6 + (rng() - 0.5) * 4);
      apronPts.push([ax, ay]);
    }
    fillPoly(ctx, apronPts, '#c8dfe0');

    // Churning sunlit foam crests (#e6f0f0 / #f0f7f7) blanketing the apron organically
    for (let i = 0; i < 34; i++) {
      const t = i / 33;
      const fx = Math.round(150 + t * 278 + (rng() - 0.5) * 14);
      const fy = Math.round(332 + t * 54 + (rng() - 0.5) * 20);
      drawSoftRadialMist(ctx, fx, fy, 20 + Math.floor(rng() * 14), 10 + Math.floor(rng() * 6), 230, 240, 240, 0.85);
      drawSoftRadialMist(ctx, fx - 2, fy - 2, 13 + Math.floor(rng() * 9), 6 + Math.floor(rng() * 5), 244, 250, 250, 0.90);
    }

    // 7. 42 Tightly Clustered Warm-Ochre/Brown Boulders (#7b6e57, #9c8e74, #4a4337)
    //    emerging OUT of the continuous whitewater apron (ZERO straight slash bars,
    //    ZERO isolated boulders floating in dark teal!)
    const talusCols = ['#332d25', '#4a4337', '#7b6e57', '#9c8e74'];
    const boulders = [];
    for (let i = 0; i < 42; i++) {
      const t = i / 41;
      const depth = rng();
      const bx = Math.round(156 + t * 264 + (rng() - 0.5) * 12);
      const slopeTop = 336 + t * 34;
      const slopeBot = 366 + t * 46;
      const by = Math.round(slopeTop + depth * (slopeBot - slopeTop));
      const rx = Math.round(4 + depth * 7 + rng() * 4);
      const ry = Math.round(3 + depth * 5 + rng() * 2.5);
      boulders.push({ bx, by, rx, ry, depth });
    }
    boulders.sort(function (a, b) { return a.by - b.by; });

    // Pack 24 smaller jagged talus rocks into the gaps between larger boulders
    const gapRockCols = ['#332d25', '#524b3f', '#7b6e57', '#9c8e74'];
    for (let i = 0; i < 24; i++) {
      const t = (i + 0.5) / 24;
      const depth = 0.15 + rng() * 0.78;
      const bx = Math.round(148 + t * 276 + (rng() - 0.5) * 14);
      const slopeTop = 340 + t * 34;
      const slopeBot = 370 + t * 48;
      const by = Math.round(slopeTop + depth * (slopeBot - slopeTop));
      const rx = 3 + Math.floor(rng() * 4);
      const ry = 2 + Math.floor(rng() * 3);
      boulders.push({ bx, by, rx, ry, depth, isGap: true });
    }
    boulders.sort(function (a, b) { return a.by - b.by; });

    for (let i = 0; i < boulders.length; i++) {
      const b = boulders[i];
      drawCraggyBoulder(ctx, b.bx, b.by, b.rx, b.ry, rng, b.isGap ? gapRockCols : talusCols);
      // Soft foaming surf collar hugging each boulder's submerged base (#82aeae -> #cce0e2 -> #eef5f6)
      drawSoftRadialMist(ctx, b.bx - 3, b.by + b.ry * 0.65, b.rx + 9, Math.max(5, b.ry * 0.75), 130, 174, 174, 0.52);
      drawSoftRadialMist(ctx, b.bx - 2, b.by + b.ry * 0.50, b.rx + 7, Math.max(4, b.ry * 0.68), 204, 224, 226, 0.74);
      drawSoftRadialMist(ctx, b.bx - 1, b.by + b.ry * 0.36, b.rx + 4, Math.max(3, b.ry * 0.52), 238, 245, 246, 0.78);
    }

    // Roaring whitewater spray plumes (#eef5f6, #cce0e2) splashing OVER and BETWEEN boulder bases!
    ctx.save();
    for (let i = 0; i < 38; i++) {
      const t = i / 37;
      const sx = Math.round(142 + t * 286 + (rng() - 0.5) * 12);
      const sy = Math.round(344 + t * 56 + (rng() - 0.5) * 18);
      // Soft surging spray cloud
      drawSoftRadialMist(ctx, sx, sy, 12 + Math.floor(rng() * 10), 6 + Math.floor(rng() * 5), 204, 224, 226, 0.62);
      drawSoftRadialMist(ctx, sx - 2, sy - 1, 8 + Math.floor(rng() * 7), 4 + Math.floor(rng() * 4), 238, 245, 246, 0.80);
      // Crisp 16-bit ragged spray crest pixels splashing over rock edges
      ctx.fillStyle = (i & 1) ? '#eef5f6' : '#cce0e2';
      ctx.globalAlpha = 0.78;
      ctx.fillRect(sx - 5, sy - 2, 7 + (i % 6), 2);
      ctx.fillRect(sx - 2, sy - 4, 4 + (i % 4), 2);
      if (i % 3 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.70;
        ctx.fillRect(sx - 3, sy - 5, 3, 2);
      }
    }
    ctx.restore();

    // Smooth frothy #82aeae surf transition ribbon along the lower talus waterline (x=135..435)
    for (let i = 0; i < 28; i++) {
      const t = i / 27;
      const ux = Math.round(135 + t * 300);
      const uy = Math.round(366 + t * 56 + Math.sin(i * 1.1) * 4);
      drawSoftRadialMist(ctx, ux, uy, 24, 9, 130, 174, 174, 0.64);
      drawSoftRadialMist(ctx, ux - 2, uy - 2, 14, 5, 204, 224, 226, 0.58);
    }

    // 8. Soft sunlit impact mist along the top of the American Falls talus (y=310..366)
    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const mx = Math.round(166 + t * 256);
      const my = Math.round(318 + t * 40 + (rng() - 0.5) * 6);
      drawSoftBaseBillow(ctx, mx, my, 24 + Math.floor(rng() * 12), 13 + Math.floor(rng() * 6), 0.78);
    }

    // 9. Fine feathered surf ripples dissolving smoothly from apron into #8eb8b6 river surf
    ctx.save();
    for (let i = 0; i < 46; i++) {
      const t = rng();
      const wx = Math.round(134 + t * 296);
      const wy = Math.round(364 + t * 56 + (rng() - 0.5) * 14);
      const wlen = 10 + Math.floor(rng() * 18);
      ctx.fillStyle = (i % 3 === 0) ? '#f0f7f7' : ((i % 3 === 1) ? '#c8dfe0' : '#8eb8b6');
      ctx.globalAlpha = 0.68;
      ctx.fillRect(wx, wy, wlen, 2);
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 7. Raw Limestone Cliffs on Goat Island, Enriched Terrapin Point Terrace
  //    & Sunlit Cave of the Winds (Region: x=375..640, y=205..465)
  // --------------------------------------------------------------------------
  function drawGoatIslandAndCliffs(ctx, rng) {
    // 1. Raw jagged vertically-fractured limestone cliff
    drawJaggedLimestoneCliff(
      ctx, 456, 598,
      function (x) { return 266 + Math.round(((x - 456) / 142) * 5); },
      function (x) { return 372 + Math.round(Math.sin((x - 456) * 0.04) * 10); },
      rng
    );

    // 2. Enriched Terrapin Point Terrace (x=485..615, y=225..278)
    //    Textured sunlit lawn (#7c9446, #8b9e50), curved stone walkways (#c2baa6),
    //    fine timber rail, viewing figures & leafy tree crowns encroaching from left & right
    const terrapinLawn = [
      [466, 268], [516, 224], [656, 222], [735, 254], [614, 276], [492, 276]
    ];
    fillPoly(ctx, terrapinLawn, '#637a3b');
    fillPoly(ctx, [
      [492, 268], [532, 228], [636, 230], [620, 272], [504, 274]
    ], '#7c9446');
    fillPoly(ctx, [
      [514, 262], [554, 236], [616, 238], [606, 266], [526, 268]
    ], '#8b9e50');

    // Sunlit pixel grass texture across Terrapin Point lawn (breaks up flat wedge!)
    for (let i = 0; i < 85; i++) {
      const gx = 496 + Math.floor(rng() * 124);
      const gy = 232 + Math.floor(rng() * 38);
      ctx.fillStyle = (i % 3 === 0) ? '#9fb35e' : ((i % 3 === 1) ? '#5d6f47' : '#8b9e50');
      ctx.fillRect(gx, gy, 3, 2);
    }

    // Gently curved light-stone walkways (#c2baa6) with soft shaded edge
    ctx.strokeStyle = '#9e9684';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(516, 268);
    ctx.quadraticCurveTo(558, 248, 622, 238);
    ctx.stroke();
    ctx.strokeStyle = '#c2baa6';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(516, 267);
    ctx.quadraticCurveTo(558, 247, 622, 237);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(552, 252);
    ctx.quadraticCurveTo(576, 258, 602, 268);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(532, 266);
    ctx.quadraticCurveTo(548, 254, 578, 240);
    ctx.stroke();

    // Terrapin Point overlook platform & fine timber rail
    fillPoly(ctx, [[504, 268], [626, 266], [620, 276], [508, 276]], '#c2baa6');
    ctx.fillStyle = '#4d271d';
    ctx.fillRect(506, 265, 118, 2);
    ctx.fillStyle = '#7a4b36';
    ctx.fillRect(506, 264, 118, 1);
    ctx.fillStyle = '#4d271d';
    for (let x = 508; x <= 622; x += 6) ctx.fillRect(x, 265, 1, 5);

    const tinyViewers = [
      [526, 266, '#c45245'], [544, 265, '#4b7ca8'], [568, 265, '#d9b24c'],
      [584, 265, '#e8e4da'], [602, 264, '#5a8a5e']
    ];
    for (let i = 0; i < tinyViewers.length; i++) {
      const v = tinyViewers[i];
      ctx.fillStyle = '#2d3336'; ctx.fillRect(v[0], v[1] - 3, 2, 3);
      ctx.fillStyle = v[2];      ctx.fillRect(v[0], v[1] - 6, 2, 3);
      ctx.fillStyle = '#e8c4a0'; ctx.fillRect(v[0], v[1] - 8, 2, 2);
    }

    // 3. Lush sunlit tree crowns framing Goat Island + 4 leafy crowns encroaching
    //    organically into Terrapin Point from left (x=485..525) & right (x=590..620)
    const canopyPal = ['#263a24', '#3b543c', '#5d6f47', '#878f57', '#9fb35e'];
    const brightPal = ['#2d4224', '#4a6636', '#7c9446', '#8b9e50', '#b4c46c'];
    const backTrees = [
      [460, 238, 17, 12], [480, 226, 20, 14], [502, 218, 22, 15], [524, 212, 23, 15],
      [548, 208, 24, 16], [572, 206, 23, 15], [596, 208, 23, 15], [620, 210, 24, 16],
      [644, 214, 23, 15], [668, 220, 22, 14], [692, 228, 20, 13], [716, 238, 18, 12],
      [734, 248, 14, 9]
    ];
    for (let i = 0; i < backTrees.length; i++) {
      const c = backTrees[i];
      drawStippledTreeCrown(ctx, c[0], c[1], c[2], c[3], rng, (i % 2 === 0) ? brightPal : canopyPal);
    }
    const terraceTrees = [
      [468, 250, 15, 11], [488, 244, 16, 11], [508, 236, 15, 10], [532, 226, 16, 11],
      [556, 224, 15, 10], [582, 226, 16, 11], [608, 230, 16, 11], [630, 242, 16, 11],
      [656, 240, 19, 13], [682, 246, 18, 12], [706, 250, 16, 11], [726, 256, 13, 9],
      // 4 leafy tree crowns encroaching from left (x=485..525) & right (x=590..620) onto terrace
      [492, 256, 15, 11], [516, 248, 14, 10], [598, 244, 15, 11], [616, 254, 14, 10]
    ];
    for (let i = 0; i < terraceTrees.length; i++) {
      const c = terraceTrees[i];
      drawStippledTreeCrown(ctx, c[0], c[1], c[2], c[3], rng, (i & 1) ? brightPal : canopyPal);
    }

    // 4. Sunlit Cave of the Winds Hillside (x=375..585, y=355..465)
    fillPoly(ctx, [
      [462, 352], [590, 354], [576, 456], [525, 476], [462, 472],
      [414, 464], [374, 444], [398, 404], [434, 376]
    ], '#466138');
    fillPoly(ctx, [[455, 366], [556, 368], [538, 424], [432, 422]], '#7c9446');
    fillPoly(ctx, [[428, 416], [528, 418], [506, 462], [396, 454]], '#8f9e52');

    const slopeLedges = [
      [482, 372, 16, 8], [536, 378, 18, 9], [462, 396, 14, 7],
      [524, 408, 16, 8], [496, 434, 18, 9], [442, 438, 15, 8]
    ];
    const ledgeCols = ['#3c372e', '#595043', '#787062', '#8f836e'];
    for (let i = 0; i < slopeLedges.length; i++) {
      const sl = slopeLedges[i];
      drawCraggyBoulder(ctx, sl[0], sl[1], sl[2], sl[3], rng, ledgeCols);
    }

    const slopePal = ['#2e4726', '#4a6636', '#7c9446', '#8f9e52', '#adb86a'];
    for (let i = 0; i < 42; i++) {
      const sx = 384 + Math.floor(rng() * 192);
      const sy = 356 + Math.floor(rng() * 106);
      if (sy < 402 && sx < 432) continue;
      drawStippledTreeCrown(ctx, sx, sy, 10 + Math.floor(rng() * 7), 7 + Math.floor(rng() * 5), rng, slopePal);
    }

    // 5. Dark-timber Cave of the Winds stairs
    const stairs = [
      { x1: 474, y1: 396, x2: 424, y2: 424, treads: 10 },
      { x1: 424, y1: 424, x2: 480, y2: 440, treads: 10 },
      { x1: 432, y1: 430, x2: 384, y2: 454, treads: 10 },
      { x1: 384, y1: 454, x2: 442, y2: 468, treads: 10 }
    ];
    for (let i = 0; i < stairs.length; i++) {
      const st = stairs[i];
      ctx.strokeStyle = '#4d271d';
      ctx.lineWidth = 2;
      for (let k = 0; k <= 6; k++) {
        const px = Math.round(st.x1 + (st.x2 - st.x1) * (k / 6));
        const py = Math.round(st.y1 + (st.y2 - st.y1) * (k / 6));
        ctx.beginPath();
        ctx.moveTo(px, py - 5);
        ctx.lineTo(px, py + 10);
        ctx.stroke();
      }
      ctx.strokeStyle = '#4d271d'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(st.x1, st.y1 + 2); ctx.lineTo(st.x2, st.y2 + 2); ctx.stroke();
      ctx.strokeStyle = '#6e3b2e'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(st.x1, st.y1); ctx.lineTo(st.x2, st.y2); ctx.stroke();
      ctx.fillStyle = '#995c49';
      for (let t = 1; t < st.treads; t++) {
        const frac = t / st.treads;
        ctx.fillRect(Math.round(st.x1 + (st.x2 - st.x1) * frac) - 1, Math.round(st.y1 + (st.y2 - st.y1) * frac) - 1, 3, 2);
      }
      ctx.strokeStyle = '#8c4f3e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(st.x1, st.y1 - 4); ctx.lineTo(st.x2, st.y2 - 4); ctx.stroke();
    }

    drawStippledTreeCrown(ctx, 458, 414, 11, 8, rng, slopePal);
    drawStippledTreeCrown(ctx, 410, 444, 10, 7, rng, slopePal);
    drawStippledTreeCrown(ctx, 466, 452, 12, 8, rng, slopePal);

    const bigBoulders = [
      { cx: 512, cy: 460, rx: 24, ry: 19 },
      { cx: 548, cy: 468, rx: 20, ry: 15 },
      { cx: 482, cy: 470, rx: 16, ry: 11 },
      { cx: 444, cy: 466, rx: 18, ry: 11 },
      { cx: 572, cy: 460, rx: 14, ry: 10 },
      { cx: 412, cy: 462, rx: 14, ry: 9 }
    ];
    const warmRockCols = ['#3c372e', '#595043', '#7b6e57', '#a39880'];
    for (let i = 0; i < bigBoulders.length; i++) {
      const b = bigBoulders[i];
      drawCraggyBoulder(ctx, b.cx, b.cy, b.rx, b.ry, rng, warmRockCols);
      ctx.fillStyle = '#e6f0f0';
      ctx.fillRect(b.cx - b.rx - 2, b.cy + b.ry - 1, b.rx * 2 + 4, 2);
    }
  }

  // --------------------------------------------------------------------------
  // 8. Horseshoe Falls Curved Right Canadian Brink & Silky Radial Mist Plume
  //    - Continuous emerald-turquoise crest sweeping down to (1210, 338)
  //      right up against Table Rock cliff edge with smooth inward-curving streams
  //    - 48 overlapping soft-feathered radial mist washes (ZERO octagon facets!)
  // --------------------------------------------------------------------------
  function drawHorseshoeFallsAndMist(ctx, rng) {
    const crestPts = [
      [595, 282], [600, 282], [750, 274], [910, 270], [985, 276],
      [1055, 290], [1125, 310], [1180, 328], [1210, 338], [1222, 344]
    ];
    function horseshoeCrestY(x) {
      if (x <= crestPts[0][0]) return crestPts[0][1];
      for (let i = 0; i < crestPts.length - 1; i++) {
        if (x <= crestPts[i + 1][0]) {
          const t = (x - crestPts[i][0]) / (crestPts[i + 1][0] - crestPts[i][0]);
          const st = (1 - Math.cos(t * Math.PI)) * 0.5;
          return crestPts[i][1] + (crestPts[i + 1][1] - crestPts[i][1]) * st;
        }
      }
      return 344;
    }

    function horseshoeBaseY(x) {
      if (x <= 900) {
        const t = Math.max(0, (x - 600) / 300);
        return 424 + Math.sin(t * Math.PI * 0.5) * 24;
      } else {
        const t = Math.min(1, (x - 900) / 315);
        return 448 - t * 18 + Math.sin(t * Math.PI) * 12;
      }
    }

    // 1. Brightened sunlit upper river flowing right up to the curved Horseshoe crest
    const crestRiverPts = [[595, 246], [1280, 246], [1280, 346], [1215, 346]];
    for (let x = 1215; x >= 595; x -= 6) {
      crestRiverPts.push([x, Math.round(horseshoeCrestY(x)) + 2]);
    }
    const lipGrad = ctx.createLinearGradient(0, 246, 0, 346);
    lipGrad.addColorStop(0.00, '#8bb2b2');
    lipGrad.addColorStop(0.45, '#7ea5a4');
    lipGrad.addColorStop(0.82, '#6dae9f');
    lipGrad.addColorStop(1.00, '#4f9487');
    fillPoly(ctx, crestRiverPts, lipGrad);

    for (let i = 0; i < 150; i++) {
      const rx = 600 + Math.floor(rng() * 674);
      const ry = 248 + Math.floor(rng() * 88);
      if (rx <= 1215 && ry >= horseshoeCrestY(rx) - 3) continue;
      const rw = 8 + Math.floor(rng() * 24);
      const r = rng();
      if (r < 0.25) {
        ctx.fillStyle = '#4e7874';
        ctx.fillRect(rx, ry, rw, 2);
      } else if (r < 0.62) {
        ctx.fillStyle = '#c8dede';
        ctx.fillRect(rx, ry, rw, 2);
      } else {
        ctx.fillStyle = '#eaf3f3';
        ctx.fillRect(rx, ry, Math.max(5, rw - 4), 2);
      }
    }

    // 2. Vegetated Upper-River Rocky Islets
    const isletPal = ['#263a24', '#3b543c', '#5d6f47', '#878f57'];
    const mistyPal = ['#4a685e', '#628478', '#83a496', '#a4c0b4'];
    const islets = [
      { cx: 745, cy: 262, rx: 28, ry: 8, pal: isletPal },
      { cx: 805, cy: 258, rx: 24, ry: 7, pal: mistyPal },
      { cx: 1218, cy: 290, rx: 46, ry: 12, pal: isletPal },
      { cx: 1262, cy: 298, rx: 28, ry: 10, pal: isletPal }
    ];
    for (let i = 0; i < islets.length; i++) {
      const isl = islets[i];
      ctx.fillStyle = '#c8dede';
      fillPixelEllipse(ctx, isl.cx - 4, isl.cy + 3, isl.rx + 12, 4);
      ctx.fillStyle = '#eaf3f3';
      fillPixelEllipse(ctx, isl.cx, isl.cy + 2, isl.rx + 6, 3);
      ctx.fillStyle = '#474d4e';
      fillPixelEllipse(ctx, isl.cx, isl.cy - 1, isl.rx, 4);
      for (let ox = -isl.rx + 6; ox <= isl.rx - 6; ox += 9) {
        const frac = 1 - Math.abs(ox) / Math.max(1, isl.rx);
        drawStippledTreeCrown(ctx, isl.cx + ox, isl.cy - 4 - Math.floor(frac * isl.ry * 0.6), Math.max(5, Math.floor(6 + frac * 6)), Math.max(4, Math.floor(4 + frac * 5)), rng, isl.pal);
      }
    }

    // 3. Continuous Curved Emerald-Turquoise Crest Band (#4f9487 -> #78b4a8 -> #b8dcd4)
    //    Sweeping smoothly all the way to (1215, 340) right against Table Rock cliff!
    for (let x = 595; x <= 1215; x += 2) {
      const topY = Math.round(horseshoeCrestY(x));
      const botY = Math.round(horseshoeBaseY(x));
      const h = botY - topY;
      if (h <= 0) continue;

      const lipH = 22 + Math.round(Math.sin((x - 595) * 0.022) * 3 + Math.cos(x * 0.055) * 2);
      const lipEnd = Math.min(0.38, lipH / Math.max(45, h));

      const grad = ctx.createLinearGradient(x, topY, x, botY);
      grad.addColorStop(0.00, '#4f9487');
      grad.addColorStop(lipEnd * 0.38, '#78b4a8');
      grad.addColorStop(lipEnd * 0.78, '#b8dcd4');
      grad.addColorStop(lipEnd, '#d6eae6');
      grad.addColorStop(0.56, '#c2d8da');
      grad.addColorStop(0.84, '#e8f2f2');
      grad.addColorStop(1.00, '#f0f7f7');
      ctx.fillStyle = grad;
      ctx.fillRect(x, topY, 2, h);
    }

    // 4. Smooth Inward-Curving Water Chutes (#e8f2f2, #9ebbc0) Wrapping Around the Amphitheater Bowl
    let cx = 596;
    while (cx < 1212) {
      const plumeW = 4 + Math.floor(rng() * 10);
      const topY = Math.round(horseshoeCrestY(cx));
      const botY = Math.round(horseshoeBaseY(cx));
      const fullH = botY - topY;
      const r = rng();
      const lipStart = 14 + Math.floor(rng() * 10);
      // Smooth inward amphitheater perspective curve on right side (x=960..1215)
      const rightT = cx > 960 ? (cx - 960) / 255 : 0;
      const curveLean = cx > 960 ? -(rightT * rightT * 20 + rightT * 6) : (cx < 720 ? Math.min(4, (720 - cx) / 42) : 0);
      const termFrac = 0.74 + rng() * 0.26;
      const endY = Math.round(topY + fullH * termFrac);

      for (let y = topY + lipStart; y < endY; y += 2) {
        const frac = (y - topY) / Math.max(1, fullH);
        const wave = Math.sin(y * 0.06 + cx * 0.07) * 0.9;
        const px = Math.round(cx + curveLean * (frac * frac * 0.7 + frac * 0.3) + wave);
        const cw = Math.max(2, Math.round(plumeW * (0.68 + frac * 0.38)));

        const onRightWall = cx >= 1005;
        if (r < 0.30) {
          // Deepened shaded turquoise-slate water flutes (#84acb0 -> #a3c4c6)
          ctx.fillStyle = frac < 0.48 ? (onRightWall ? '#7ca5aa' : '#84acb0') : '#a3c4c6';
          ctx.fillRect(px, y, Math.max(2, cw - 1), 2);
          if (frac < 0.72) {
            ctx.fillStyle = '#a3c4c6';
            ctx.fillRect(px + Math.max(2, cw - 1), y, 2, 2);
          }
        } else if (r < 0.62) {
          ctx.fillStyle = frac < 0.22 ? '#a3c4c6' : (frac < 0.56 ? '#e8f2f2' : '#f2f8f8');
          ctx.fillRect(px, y, cw, 2);
          if (onRightWall && frac > 0.14 && frac < 0.78) {
            ctx.fillStyle = '#84acb0';
            ctx.fillRect(px - 2, y, 2, 2);
          }
        } else {
          // Bright gleaming whitewater ribbons (#f2f8f8) with crisp shaded flute edge
          ctx.fillStyle = frac < 0.14 ? '#b8dcd4' : '#f2f8f8';
          ctx.fillRect(px, y, cw, 2);
          if (frac < 0.78) {
            ctx.fillStyle = onRightWall ? '#84acb0' : '#9ebbc0';
            ctx.fillRect(px + cw, y, 2, 2);
          }
        }
      }

      // Continuous emerald-turquoise crest highlight wrapping cleanly into Table Rock
      ctx.fillStyle = r < 0.38 ? '#4f9487' : (r < 0.72 ? '#78b4a8' : '#b8dcd4');
      ctx.fillRect(cx, topY + 2, plumeW, 6);
      ctx.fillStyle = r < 0.45 ? '#78b4a8' : '#b8dcd4';
      ctx.fillRect(cx, topY + 8, plumeW, 5);
      if (r > 0.62) {
        ctx.fillStyle = '#e8f2f2';
        ctx.fillRect(cx + 1, topY + 13, Math.max(2, plumeW - 2), 4);
      }
      cx += Math.max(4, Math.round(plumeW * 0.84));
    }

    // 5. Soft Silky Billowing Base Mist at Falls Foot (y=365..475 — ZERO hard edges!)
    for (let i = 0; i < 32; i++) {
      const t = i / 31;
      const mx = Math.round(585 + t * 555 + (rng() - 0.5) * 20);
      const baseCurve = horseshoeBaseY(Math.min(1205, Math.max(600, mx)));
      const my = Math.round(baseCurve - 20 + (rng() - 0.5) * 26);
      const rx = 34 + Math.floor(rng() * 34);
      const ry = 20 + Math.floor(rng() * 20);
      drawSoftBaseBillow(ctx, mx, my, rx, ry, 0.78);
    }

    // 6. 5 Dark Wet Boulders Poking Through Base Mist (x=590..720, y=410..465)
    const wetBoulders = [
      { cx: 598, cy: 422, rx: 14, ry: 11 },
      { cx: 622, cy: 446, rx: 17, ry: 13 },
      { cx: 652, cy: 458, rx: 15, ry: 11 },
      { cx: 684, cy: 462, rx: 13, ry: 9 },
      { cx: 714, cy: 454, rx: 12, ry: 8 }
    ];
    const wetCols = ['#2c3536', '#474d4e', '#68706e', '#8c9694'];
    for (let i = 0; i < wetBoulders.length; i++) {
      const b = wetBoulders[i];
      drawCraggyBoulder(ctx, b.cx, b.cy, b.rx, b.ry, rng, wetCols);
      drawSoftBaseBillow(ctx, b.cx + 4, b.cy + b.ry * 0.65, b.rx + 14, Math.max(9, b.ry * 0.8), 0.70);
    }

    // Sculpted 3D sunlit billowing mist clouds piling up along y=390..510,
    // especially rich and volumetric behind the rainbow arc (x=880..1140)!
    function drawSculptedMistCloud(cx, cy, rx, ry, alpha) {
      // Soft atmospheric outer glow
      drawSoftRadialMist(ctx, cx, cy, rx * 1.28, ry * 1.20, 234, 244, 245, alpha * 0.34);
      // Cool recessed underside shadow (#cfe0e3 = rgb 207, 224, 227) for 3D billowing depth
      drawSoftRadialMist(ctx, cx - rx * 0.14, cy + ry * 0.30, rx * 0.90, ry * 0.64, 207, 224, 227, alpha * 0.64);
      drawSoftRadialMist(ctx, cx - rx * 0.24, cy + ry * 0.42, rx * 0.62, ry * 0.44, 184, 208, 212, alpha * 0.42);
      // Luminous mid-billow body (#e8f3f4)
      drawSoftRadialMist(ctx, cx + rx * 0.04, cy - ry * 0.04, rx * 0.92, ry * 0.78, 232, 243, 244, alpha * 0.78);
      // Crisp sunlit upper-right billowing rim (#f5fafa = rgb 245, 250, 250)
      drawSoftRadialMist(ctx, cx + rx * 0.18, cy - ry * 0.24, rx * 0.66, ry * 0.50, 245, 250, 250, alpha * 0.90);
      drawSoftRadialMist(ctx, cx + rx * 0.26, cy - ry * 0.34, rx * 0.40, ry * 0.30, 252, 255, 255, alpha * 0.76);
    }

    const sculptedBillows = [
      // Left & center churning cauldron billows (x=600..880, y=395..495)
      [626, 414, 44, 26, 0.76], [676, 430, 52, 30, 0.80], [728, 444, 58, 32, 0.84],
      [784, 452, 62, 34, 0.86], [842, 450, 60, 34, 0.88],
      [660, 466, 48, 22, 0.68], [734, 482, 56, 24, 0.72], [808, 486, 58, 24, 0.74],
      // Hero volumetric sunlit mist bank billowing behind the rainbow arc (x=880..1140, y=390..510)
      [896, 434, 62, 36, 0.92], [954, 426, 66, 38, 0.94], [1014, 422, 62, 36, 0.92],
      [1072, 426, 54, 32, 0.86], [1124, 434, 44, 26, 0.78],
      [888, 474, 60, 28, 0.82], [952, 484, 64, 30, 0.86], [1016, 478, 58, 28, 0.82],
      [1074, 468, 48, 24, 0.74], [924, 502, 54, 20, 0.66], [992, 498, 50, 20, 0.64]
    ];
    for (let i = 0; i < sculptedBillows.length; i++) {
      const sb = sculptedBillows[i];
      drawSculptedMistCloud(sb[0], sb[1], sb[2], sb[3], sb[4]);
    }

    // 7. Silky Luminous Rising Mist Plume (x=740..1070, y=0..440)
    //    48 overlapping soft-feathered radial mist washes staggered asymmetrically
    //    along a diagonal plume from (900, 360) up-left to (840, 30) — ZERO octagon edges!
    for (let i = 0; i < 48; i++) {
      const t = i / 47; // 0 = base near falls (900, 360), 1 = upper sky (840, 30)
      const spineX = 918 - t * 68;
      const spineY = 372 - t * 345;
      const spreadX = 28 + t * 56;
      const ox = (rng() - 0.5) * 2 * spreadX;
      const oy = (rng() - 0.5) * 38;
      const rx = 54 + Math.floor(rng() * 68) + Math.round(t * 24);
      const ry = 42 + Math.floor(rng() * 48) + Math.round(t * 16);
      // Higher core concentration near spine, softer outer feathers
      const distNorm = Math.abs(ox) / Math.max(1, spreadX);
      const alpha = (0.16 - t * 0.05) * (1.0 - distNorm * 0.35);
      drawSoftRadialMist(ctx, spineX + ox, spineY + oy, rx, ry, 242, 248, 248, Math.max(0.06, alpha));
    }

    // Extra luminous core glow washes along the central rising column (x=855..960, y=60..360)
    const coreWashes = [
      [924, 348, 92, 66, 0.24], [916, 298, 90, 64, 0.22], [908, 246, 86, 60, 0.20],
      [900, 194, 82, 56, 0.18], [892, 142, 76, 52, 0.15], [880, 90,  70, 48, 0.12],
      [956, 286, 78, 54, 0.15], [858, 232, 74, 52, 0.14], [942, 186, 72, 50, 0.13],
      [848, 128, 68, 46, 0.11]
    ];
    for (let i = 0; i < coreWashes.length; i++) {
      const c = coreWashes[i];
      drawSoftRadialMist(ctx, c[0], c[1], c[2], c[3], 244, 250, 250, c[4]);
    }
  }

  // --------------------------------------------------------------------------
  // 9. Table Rock Lush Green Clifftop Embankment & Raw Jagged Limestone Cliff
  // --------------------------------------------------------------------------
  function drawTableRockCliff(ctx, rng) {
    drawJaggedLimestoneCliff(
      ctx, 1196, 1280,
      function () { return 358; },
      function () { return 448; },
      rng
    );

    fillPoly(ctx, [
      [1196, 356], [1280, 348], [1280, 372], [1196, 374]
    ], '#3b543c');
    fillPoly(ctx, [
      [1202, 348], [1280, 342], [1280, 362], [1200, 364]
    ], '#5d6f47');

    fillPoly(ctx, [
      [1204, 342], [1280, 338], [1280, 348], [1202, 350]
    ], '#b8ad9c');
    ctx.fillStyle = '#6e655a';
    ctx.fillRect(1202, 348, 78, 2);

    const cliffPal = ['#263a24', '#3b543c', '#5d6f47', '#819446', '#9fb35e'];
    for (let mx = 1200; mx < 1280; mx += 11) {
      drawStippledTreeCrown(ctx, mx, 364 + Math.floor(rng() * 10), 10, 8, rng, cliffPal);
    }
  }

  PixelCity.CityPasses.pass2 = function (ctx, mask, cfg, kits) {
    const rng = makeRng(19411101);

    drawNYSkyline(ctx, rng);
    drawSkylonTower(ctx);
    drawPowerStationAndCanadianShore(ctx, rng);
    drawRainbowBridgeAndUSCliff(ctx, rng);
    drawObservationTower(ctx);
    drawAmericanAndBridalVeilFalls(ctx, rng);
    drawGoatIslandAndCliffs(ctx, rng);
    drawHorseshoeFallsAndMist(ctx, rng);
    drawTableRockCliff(ctx, rng);
  };
})(window);
