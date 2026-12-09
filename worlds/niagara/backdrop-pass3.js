/* ==========================================================================
   World Pack: Niagara Falls — backdrop-pass3.js (Iteration 5 Masterpiece)
   - Executes Pass 1 (L0_SKY/L2_WATER_TERRAIN) & Pass 2 (L5_LANDMARKS)
   - Seamless concentric spectral rainbow arc with feathered endpoint fade
   - SE Promenade railing, sandstone paving, sightseers, lampposts, benches,
     expanded sunlit olive lawn (#8b9e50, #819446) & foreground bush cluster
     (x=860..1020, y=620..720) shifted ~25-35px up-left along the exact
     reference spline: (675,720) -> (880,625) -> (1000,560) -> (1075,495) -> (1195,460)
   - Strictly clipped lawn stippling (ZERO stray green specks in SE river!)
   - Table Rock Pavilion, 3D-step parapet, flowerbed & "NIAGARA FALLS" sign
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const INK = '#3c3734';
  const SHADOW_COL = '#1c2620';
  const IRON = '#323b3b';
  const IRON_HI = '#5b6869';
  const STONE_BEVEL = '#dfd4c4';
  const STONE_LIT = '#d0c5b4';
  const STONE_MID = '#c4b8a6';
  const STONE_SH = '#a69a88';
  const STONE_DK = '#6e655b';
  const STONE_UNDER = '#47403a';

  function fillPoly(ctx, pts, fill, stroke) {
    if (!pts || pts.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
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

  function makeRng(seed) {
    let s = seed | 0;
    return function () {
      s = (s * 1664525 + 1013904223) | 0;
      return ((s >>> 0) % 10000) / 10000;
    };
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

  // --------------------------------------------------------------------------
  // 1. Seamless Concentric Spectral Rainbow Glow (x: 885..1195, y: 295..520)
  // --------------------------------------------------------------------------
  function drawArchedRainbow(ctx) {
    const off = document.createElement('canvas');
    off.width = 340;
    off.height = 250;
    const octx = off.getContext('2d');
    if (!octx) return;

    const ox = 875;
    const oy = 285;
    const rcx = 1170 - ox;
    const rcy = 612 - oy;
    const baseR = 304;
    const startAng = Math.PI * 1.07;
    const endAng = Math.PI * 1.54;

    octx.imageSmoothingEnabled = true;
    octx.lineCap = 'butt';

    const haloGrad = octx.createRadialGradient(rcx, rcy, baseR - 46, rcx, rcy, baseR + 46);
    haloGrad.addColorStop(0.00, 'rgba(245, 252, 255, 0)');
    haloGrad.addColorStop(0.35, 'rgba(245, 252, 255, 0.14)');
    haloGrad.addColorStop(0.50, 'rgba(255, 255, 255, 0.22)');
    haloGrad.addColorStop(0.65, 'rgba(245, 252, 255, 0.14)');
    haloGrad.addColorStop(1.00, 'rgba(245, 252, 255, 0)');
    octx.strokeStyle = haloGrad;
    octx.lineWidth = 92;
    octx.beginPath();
    octx.arc(rcx, rcy, baseR, startAng, endAng);
    octx.stroke();

    const specGrad = octx.createRadialGradient(rcx, rcy, baseR - 26, rcx, rcy, baseR + 26);
    specGrad.addColorStop(0.00, 'rgba(176, 130, 245, 0)');
    specGrad.addColorStop(0.14, 'rgba(162, 118, 240, 0.22)');
    specGrad.addColorStop(0.28, 'rgba(105, 165, 245, 0.28)');
    specGrad.addColorStop(0.42, 'rgba(92, 220, 238, 0.30)');
    specGrad.addColorStop(0.56, 'rgba(128, 230, 136, 0.31)');
    specGrad.addColorStop(0.70, 'rgba(255, 238, 108, 0.34)');
    specGrad.addColorStop(0.83, 'rgba(255, 168, 84, 0.31)');
    specGrad.addColorStop(0.92, 'rgba(255, 104, 104, 0.24)');
    specGrad.addColorStop(1.00, 'rgba(255, 104, 104, 0)');
    octx.strokeStyle = specGrad;
    octx.lineWidth = 52;
    octx.beginPath();
    octx.arc(rcx, rcy, baseR, startAng, endAng);
    octx.stroke();

    octx.globalCompositeOperation = 'destination-in';
    const fadeGrad = octx.createLinearGradient(15, 232, 315, 14);
    fadeGrad.addColorStop(0.00, 'rgba(255,255,255,0)');
    fadeGrad.addColorStop(0.18, 'rgba(255,255,255,0.68)');
    fadeGrad.addColorStop(0.38, 'rgba(255,255,255,1.0)');
    fadeGrad.addColorStop(0.70, 'rgba(255,255,255,0.96)');
    fadeGrad.addColorStop(0.88, 'rgba(255,255,255,0.52)');
    fadeGrad.addColorStop(1.00, 'rgba(255,255,255,0)');
    octx.fillStyle = fadeGrad;
    octx.fillRect(0, 0, off.width, off.height);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, ox, oy);
    ctx.restore();
    ctx.imageSmoothingEnabled = false;
  }

  // --------------------------------------------------------------------------
  // 2. Shifted Sandstone Promenade & Expanded Sunlit Park Lawn
  //    Parapet: (675,720) -> (880,625) -> (1000,560) -> (1075,495) -> (1195,460)
  //    Inner curb: [1280,528] -> [1168,536] -> [1096,566] -> [1012,602] -> [906,650] -> [792,710] -> [772,720]
  // --------------------------------------------------------------------------
  function drawPromenadeAndLawn(ctx) {
    const lawnPoly = [
      [772, 720], [792, 710], [906, 650], [1012, 602],
      [1096, 566], [1168, 536], [1280, 528], [1280, 720]
    ];
    fillPoly(ctx, lawnPoly, '#819446', null);

    // Strictly clip ALL lawn sun patches, grass stippling & shadows inside lawnPoly!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lawnPoly[0][0], lawnPoly[0][1]);
    for (let i = 1; i < lawnPoly.length; i++) ctx.lineTo(lawnPoly[i][0], lawnPoly[i][1]);
    ctx.closePath();
    ctx.clip();

    fillPoly(ctx, [
      [902, 652], [1012, 602], [1096, 566], [1168, 536],
      [1280, 528], [1280, 648], [1016, 678], [872, 706]
    ], '#8b9e50', null);
    fillPoly(ctx, [
      [1036, 602], [1124, 566], [1188, 540], [1280, 536],
      [1280, 616], [1142, 642]
    ], '#99ad58', null);
    fillPoly(ctx, [
      [948, 674], [1280, 644], [1280, 720], [826, 720]
    ], '#637a3b', null);

    // Dappled golden-olive sunlight pools across the expanded lawn
    ctx.fillStyle = '#9fb35e';
    ctx.globalAlpha = 0.45;
    fillPixelEllipse(ctx, 1172, 616, 48, 18);
    fillPixelEllipse(ctx, 1076, 636, 40, 16);
    fillPixelEllipse(ctx, 932, 682, 44, 16);
    fillPixelEllipse(ctx, 1236, 666, 36, 14);
    ctx.globalAlpha = 1;

    const rng = makeRng(7712);
    for (let i = 0; i < 260; i++) {
      const gx = 785 + Math.floor(rng() * 495);
      const gy = 532 + Math.floor(rng() * 188);
      ctx.fillStyle = (i % 3 === 0) ? '#9fb35e' : ((i % 3 === 1) ? '#637a3b' : '#8b9e50');
      ctx.fillRect(gx, gy, 3, 2);
    }

    // Soft angled dappled tree-and-shrub cast shadows on olive lawn (#536332)
    ctx.fillStyle = '#536332';
    ctx.globalAlpha = 0.50;
    fillPixelEllipse(ctx, 1136, 694, 74, 22);
    fillPixelEllipse(ctx, 1168, 678, 48, 16);
    fillPixelEllipse(ctx, 976, 684, 64, 20);
    fillPixelEllipse(ctx, 914, 706, 46, 15);
    fillPixelEllipse(ctx, 1218, 646, 28, 9);
    fillPixelEllipse(ctx, 1046, 634, 26, 9);
    fillPixelEllipse(ctx, 1244, 600, 38, 14);
    ctx.globalAlpha = 0.34;
    for (let d = 0; d < 42; d++) {
      ctx.fillRect(1068 + Math.floor(rng() * 140), 666 + Math.floor(rng() * 42), 5, 2);
      ctx.fillRect(906 + Math.floor(rng() * 116), 656 + Math.floor(rng() * 44), 5, 2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Warm sunlit sandstone promenade walkway shifted up-left to match reference spline
    const promPoly = [
      [1195, 460], [1280, 468], [1280, 528], [1168, 536],
      [1096, 566], [1012, 602], [906, 650], [792, 710], [772, 720],
      [675, 720], [742, 688], [812, 656], [880, 625], [940, 594],
      [1000, 560], [1044, 530], [1075, 495], [1140, 472]
    ];
    fillPoly(ctx, promPoly, '#c4b8a6', null);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(promPoly[0][0], promPoly[0][1]);
    for (let i = 1; i < promPoly.length; i++) ctx.lineTo(promPoly[i][0], promPoly[i][1]);
    ctx.closePath();
    ctx.clip();

    // Sunlit center paving swath
    fillPoly(ctx, [
      [1182, 476], [1252, 490], [1166, 528], [1076, 570],
      [958, 620], [782, 698], [712, 720], [820, 666],
      [952, 608], [1036, 568], [1102, 508]
    ], '#d4c9b8', null);

    // Warm sandstone mottling (#c4b8a6, #a69a88, #dcd2c2)
    for (let i = 0; i < 240; i++) {
      const mx = 670 + Math.floor(rng() * 600);
      const my = 464 + Math.floor(rng() * 254);
      const r = rng();
      ctx.fillStyle = r < 0.40 ? '#a69a88' : (r < 0.78 ? '#c4b8a6' : '#dcd2c2');
      ctx.globalAlpha = 0.55;
      ctx.fillRect(mx, my, 4 + Math.floor(rng() * 8), 2 + Math.floor(rng() * 2));
    }
    ctx.globalAlpha = 1;

    // Subtle perspective sandstone flagstone joint lines (#a69a88)
    ctx.strokeStyle = '#a69a88';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.58;
    const joints = [
      [[1142, 472], [1198, 506]],
      [[1102, 486], [1168, 526]],
      [[1066, 514], [1128, 554]],
      [[1026, 548], [1086, 580]],
      [[974, 576],  [1032, 608]],
      [[904, 606],  [962, 638]],
      [[830, 638],  [888, 670]],
      [[748, 676],  [808, 712]]
    ];
    for (let i = 0; i < joints.length; i++) {
      ctx.beginPath();
      ctx.moveTo(joints[i][0][0], joints[i][0][1]);
      ctx.lineTo(joints[i][1][0], joints[i][1][1]);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(1158, 492);
    ctx.lineTo(1082, 530);
    ctx.lineTo(1002, 578);
    ctx.lineTo(878, 634);
    ctx.lineTo(724, 714);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(1126, 482);
    ctx.lineTo(1062, 522);
    ctx.lineTo(974, 572);
    ctx.lineTo(842, 630);
    ctx.lineTo(694, 712);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Soft angled dappled tree-and-railing cast shadows across sunlit sandstone (#948c7e)
    const treeShadows = [
      [1076, 572, 52, 18], [996, 608, 48, 16], [928, 642, 44, 15],
      [862, 674, 40, 14], [748, 704, 34, 12], [1148, 542, 30, 11]
    ];
    ctx.fillStyle = '#948c7e';
    ctx.globalAlpha = 0.46;
    for (let i = 0; i < treeShadows.length; i++) {
      const ts = treeShadows[i];
      fillPixelEllipse(ctx, ts[0], ts[1], ts[2], ts[3]);
      for (let d = 0; d < 14; d++) {
        const dx = Math.round(ts[0] + (rng() - 0.5) * ts[2] * 1.9);
        const dy = Math.round(ts[1] + (rng() - 0.5) * ts[3] * 1.7);
        ctx.fillRect(dx, dy, 4, 2);
      }
    }
    // Angled iron parapet & railing shadow bars falling onto the sandstone walkway (#948c7e)
    const railShadowNodes = [
      [1140, 472], [1075, 495], [1044, 530], [1000, 560],
      [940, 594], [880, 625], [812, 656], [742, 688], [675, 720]
    ];
    ctx.strokeStyle = '#948c7e';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.34;
    for (let i = 0; i < railShadowNodes.length - 1; i++) {
      const n0 = railShadowNodes[i];
      const n1 = railShadowNodes[i + 1];
      for (let k = 1; k <= 5; k++) {
        const t = k / 6;
        const sx = Math.round(n0[0] + (n1[0] - n0[0]) * t);
        const sy = Math.round(n0[1] + (n1[1] - n0[1]) * t);
        ctx.beginPath();
        ctx.moveTo(sx, sy + 1);
        ctx.lineTo(sx + 18, sy + 10);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Shaded inner stone curb edging between shifted promenade & expanded lawn
    ctx.strokeStyle = '#a69a88';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(1280, 528);
    ctx.lineTo(1168, 536);
    ctx.lineTo(1096, 566);
    ctx.lineTo(1012, 602);
    ctx.lineTo(906, 650);
    ctx.lineTo(792, 710);
    ctx.lineTo(772, 720);
    ctx.stroke();

    ctx.strokeStyle = STONE_BEVEL;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1280, 526);
    ctx.lineTo(1168, 534);
    ctx.lineTo(1096, 564);
    ctx.lineTo(1012, 600);
    ctx.lineTo(906, 648);
    ctx.lineTo(792, 708);
    ctx.lineTo(772, 718);
    ctx.stroke();
  }

  // --------------------------------------------------------------------------
  // 3. Upgraded Table Rock Pavilion (x: 1195..1280, y: 408..535)
  // --------------------------------------------------------------------------
  function drawTableRockPavilion(ctx) {
    ctx.fillStyle = SHADOW_COL;
    ctx.globalAlpha = 0.24;
    fillPoly(ctx, [
      [1196, 518], [1212, 533], [1280, 535], [1280, 545], [1206, 542], [1190, 525]
    ], SHADOW_COL, null);
    ctx.globalAlpha = 1;

    fillPoly(ctx, [
      [1198, 440], [1280, 435], [1280, 534], [1214, 534], [1198, 514]
    ], '#8c8172', INK);

    fillPoly(ctx, [
      [1202, 512], [1280, 524], [1280, 535], [1212, 533], [1198, 520]
    ], STONE_LIT, INK);
    fillPoly(ctx, [
      [1202, 518], [1280, 530], [1280, 535], [1212, 533], [1199, 522]
    ], STONE_SH, null);
    ctx.strokeStyle = STONE_BEVEL;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1202, 513);
    ctx.lineTo(1280, 525);
    ctx.stroke();

    fillPoly(ctx, [
      [1204, 466], [1234, 474], [1234, 524], [1204, 512]
    ], '#b5a996', INK);
    fillPoly(ctx, [
      [1234, 474], [1280, 476], [1280, 528], [1234, 524]
    ], '#c6baa6', INK);

    fillPoly(ctx, [
      [1202, 465], [1234, 473], [1280, 475], [1280, 481], [1234, 479], [1202, 471]
    ], STONE_BEVEL, '#7d7365');
    fillPoly(ctx, [
      [1204, 471], [1234, 479], [1280, 481], [1280, 486], [1234, 484], [1204, 476]
    ], '#6e6558', null);

    const pilasterXs = [1205, 1231, 1254, 1276];
    for (let i = 0; i < pilasterXs.length; i++) {
      const px = pilasterXs[i];
      const py = i === 0 ? 470 : 476;
      ctx.fillStyle = STONE_BEVEL;
      ctx.fillRect(px, py, 5, 48);
      ctx.fillStyle = '#9c907c';
      ctx.fillRect(px + 3, py, 2, 48);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.strokeRect(px + 0.5, py + 0.5, 4, 47);
    }

    ctx.fillStyle = '#253138';
    ctx.fillRect(1212, 484, 15, 25);
    ctx.beginPath();
    ctx.arc(1219.5, 484, 7.5, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#394852';
    ctx.fillRect(1214, 485, 11, 22);
    ctx.fillStyle = '#6c6352';
    ctx.fillRect(1215, 497, 9, 9);
    ctx.fillStyle = '#9e8864';
    ctx.fillRect(1216, 499, 3, 5);
    ctx.fillStyle = '#5c7584';
    ctx.fillRect(1215, 487, 4, 5);
    ctx.fillStyle = '#253138';
    ctx.fillRect(1219, 478, 1, 31);
    ctx.fillRect(1212, 495, 15, 1);

    for (let d = 0; d < 2; d++) {
      const dx = 1238 + d * 21;
      const dw = d === 0 ? 15 : 16;
      ctx.fillStyle = '#222d34';
      ctx.fillRect(dx, 487, dw, 36);
      ctx.beginPath();
      ctx.arc(dx + dw * 0.5, 487, dw * 0.5, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#394852';
      ctx.fillRect(dx + 2, 486, dw - 4, 35);
      ctx.fillStyle = '#6b604e';
      ctx.fillRect(dx + 3, 500, dw - 6, 16);
      ctx.fillStyle = '#9c8662';
      ctx.fillRect(dx + 4, 503, 4, 8);
      ctx.fillRect(dx + dw - 8, 504, 3, 6);
      ctx.fillStyle = '#5a7484';
      ctx.fillRect(dx + 3, 488, 4, 6);
      ctx.fillStyle = '#222d34';
      ctx.fillRect(dx + Math.floor(dw * 0.5), 481, 1, 42);
      ctx.fillRect(dx, 497, dw, 2);
    }

    fillPoly(ctx, [
      [1195, 466], [1234, 476], [1262, 434], [1244, 434]
    ], '#3c4443', '#29302f');
    fillPoly(ctx, [
      [1234, 476], [1282, 478], [1282, 434], [1262, 434]
    ], '#4d5553', '#29302f');
    fillPoly(ctx, [
      [1238, 473], [1268, 474], [1266, 438], [1260, 438]
    ], '#5d6865', null);

    const ribs = [
      [[1204, 467], [1245, 435]],
      [[1214, 470], [1250, 435]],
      [[1224, 473], [1256, 435]],
      [[1243, 475], [1265, 435]],
      [[1254, 475], [1270, 435]],
      [[1265, 476], [1275, 435]],
      [[1275, 477], [1280, 435]]
    ];
    for (let i = 0; i < ribs.length; i++) {
      ctx.strokeStyle = '#2e3534';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ribs[i][0][0], ribs[i][0][1]);
      ctx.lineTo(ribs[i][1][0], ribs[i][1][1]);
      ctx.stroke();

      ctx.strokeStyle = '#5d6865';
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(ribs[i][0][0] + 1, ribs[i][0][1]);
      ctx.lineTo(ribs[i][1][0] + 1, ribs[i][1][1]);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = '#6c7875';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(1234, 475);
    ctx.lineTo(1262, 434);
    ctx.stroke();

    fillPoly(ctx, [
      [1210, 469], [1222, 454], [1234, 475]
    ], '#b5a996', INK);
    fillPoly(ctx, [
      [1207, 469], [1222, 450], [1237, 475], [1234, 476], [1222, 455], [1210, 470]
    ], '#3c4443', '#29302f');
    ctx.fillStyle = '#394852';
    ctx.fillRect(1219, 461, 6, 8);
    ctx.fillStyle = '#5c7584';
    ctx.fillRect(1220, 462, 2, 3);

    fillPoly(ctx, [
      [1254, 424], [1278, 424], [1278, 436], [1254, 436]
    ], '#bfb3a0', INK);
    ctx.fillStyle = '#253138';
    ctx.fillRect(1257, 427, 5, 6);
    ctx.fillRect(1264, 427, 5, 6);
    ctx.fillRect(1271, 427, 5, 6);
    ctx.fillStyle = '#394852';
    ctx.fillRect(1258, 428, 3, 4);
    ctx.fillRect(1265, 428, 3, 4);
    ctx.fillRect(1272, 428, 3, 4);
    ctx.fillStyle = '#8a7a5c';
    ctx.fillRect(1258, 430, 2, 2);
    ctx.fillRect(1265, 430, 2, 2);
    fillPoly(ctx, [
      [1250, 425], [1266, 412], [1282, 425]
    ], '#3c4443', '#29302f');
    fillPoly(ctx, [
      [1266, 412], [1280, 424], [1266, 424]
    ], '#5d6865', null);
    ctx.fillStyle = '#29302f';
    ctx.fillRect(1265, 407, 2, 6);
  }

  // --------------------------------------------------------------------------
  // 4. 3D-Step Stone Parapet & Fine Wrought-Iron Balustrade (Shifted Up-Left)
  //    Spline: (675,720) -> (880,625) -> (1000,560) -> (1075,495) -> (1195,460)
  // --------------------------------------------------------------------------
  function drawStonePier(ctx, x, y, scale) {
    const w = Math.round(14 * scale);
    const h = Math.round(28 * scale);
    const capW = w + 4;
    const capH = Math.max(4, Math.round(5 * scale));
    const ix = Math.round(x - w * 0.5);
    const iy = Math.round(y - h);

    ctx.fillStyle = '#847e72';
    ctx.globalAlpha = 0.36;
    fillPoly(ctx, [
      [ix, Math.round(y)],
      [ix + w, Math.round(y)],
      [ix + w + Math.round(10 * scale), Math.round(y + 5 * scale)],
      [ix + Math.round(6 * scale), Math.round(y + 5 * scale)]
    ], '#847e72', null);
    ctx.globalAlpha = 1;

    const split = Math.max(3, Math.round(w * 0.58));
    ctx.fillStyle = STONE_MID;
    ctx.fillRect(ix, iy + capH, split, h - capH);
    ctx.fillStyle = STONE_LIT;
    ctx.fillRect(ix + 1, iy + capH + 1, Math.max(1, Math.round(2 * scale)), h - capH - 3);
    ctx.fillStyle = STONE_SH;
    ctx.fillRect(ix + split, iy + capH, w - split, h - capH);

    ctx.fillStyle = STONE_UNDER;
    ctx.fillRect(ix, iy + capH, w, Math.max(2, Math.round(2.2 * scale)));
    ctx.fillStyle = STONE_DK;
    ctx.fillRect(ix + 1, iy + h - 4, w - 2, 1);

    ctx.fillStyle = STONE_DK;
    ctx.fillRect(ix - 1, iy + h - 3, w + 2, 4);
    ctx.fillStyle = STONE_LIT;
    ctx.fillRect(ix, iy + h - 3, split, 1);

    ctx.fillStyle = STONE_LIT;
    ctx.fillRect(ix - 2, iy, capW, capH);
    ctx.fillStyle = STONE_SH;
    ctx.fillRect(ix - 2 + Math.round(capW * 0.65), iy + 1, Math.round(capW * 0.35), capH - 1);
    ctx.fillStyle = STONE_BEVEL;
    ctx.fillRect(ix - 2, iy, capW, Math.max(2, Math.round(2 * scale)));

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.strokeRect(ix + 0.5, iy + capH + 0.5, w - 1, h - capH - 1);
    ctx.strokeRect(ix - 1.5, iy + 0.5, capW - 1, capH - 1);
  }

  function drawPromenadeParapet(ctx) {
    const upperPts = [
      [1206, 352], [1240, 350], [1278, 348]
    ];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1206, 352);
    ctx.lineTo(1278, 348);
    ctx.stroke();
    ctx.fillStyle = STONE_MID;
    ctx.fillRect(1206, 348, 74, 4);
    ctx.strokeStyle = IRON;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1206, 341);
    ctx.lineTo(1278, 338);
    ctx.stroke();
    for (let ux = 1210; ux <= 1276; ux += 5) {
      ctx.fillStyle = IRON;
      ctx.fillRect(ux, 339, 1, 10);
    }
    for (let i = 0; i < upperPts.length; i++) {
      drawStonePier(ctx, upperPts[i][0], upperPts[i][1], 0.42);
    }

    const pts = [
      { x: 1195, y: 460, s: 0.56 },
      { x: 1140, y: 472, s: 0.62 },
      { x: 1075, y: 495, s: 0.68 },
      { x: 1044, y: 530, s: 0.74 },
      { x: 1000, y: 560, s: 0.80 },
      { x: 940,  y: 594, s: 0.88 },
      { x: 880,  y: 625, s: 0.94 },
      { x: 812,  y: 656, s: 1.00 },
      { x: 742,  y: 688, s: 1.06 },
      { x: 675,  y: 720, s: 1.12 }
    ];

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const avgS = (a.s + b.s) * 0.5;
      const railTop = Math.round(23 * avgS);
      const railMid = Math.round(15 * avgS);
      const railBot = Math.round(7 * avgS);
      const curbH = Math.round(8 * avgS);

      ctx.fillStyle = '#847e72';
      ctx.globalAlpha = 0.34;
      fillPoly(ctx, [
        [a.x, a.y], [b.x, b.y],
        [b.x + Math.round(11 * avgS), b.y + Math.round(6 * avgS)],
        [a.x + Math.round(11 * avgS), a.y + Math.round(6 * avgS)]
      ], '#847e72', null);
      ctx.globalAlpha = 1;

      fillPoly(ctx, [
        [a.x, a.y - curbH], [b.x, b.y - curbH],
        [b.x, b.y + 1], [a.x, a.y + 1]
      ], STONE_MID, INK);
      ctx.strokeStyle = STONE_BEVEL;
      ctx.lineWidth = Math.max(1.5, 2 * avgS);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - curbH + 1);
      ctx.lineTo(b.x, b.y - curbH + 1);
      ctx.stroke();

      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const pickets = Math.max(6, Math.floor(dist / (5.2 * avgS)));
      ctx.strokeStyle = IRON;
      ctx.lineWidth = Math.max(1, Math.round(1.1 * avgS));
      for (let p = 1; p < pickets; p++) {
        const t = p / pickets;
        const px = Math.round(a.x + (b.x - a.x) * t);
        const py = Math.round(a.y + (b.y - a.y) * t);
        ctx.beginPath();
        ctx.moveTo(px, py - railTop);
        ctx.lineTo(px, py - railBot);
        ctx.stroke();
      }

      ctx.strokeStyle = IRON;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - railMid);
      ctx.lineTo(b.x, b.y - railMid);
      ctx.stroke();

      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(2, Math.round(2.6 * avgS));
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - railTop);
      ctx.lineTo(b.x, b.y - railTop);
      ctx.moveTo(a.x, a.y - railBot);
      ctx.lineTo(b.x, b.y - railBot);
      ctx.stroke();

      ctx.strokeStyle = IRON_HI;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - railTop - 0.5);
      ctx.lineTo(b.x, b.y - railTop - 0.5);
      ctx.stroke();
    }

    for (let i = 0; i < pts.length; i++) {
      drawStonePier(ctx, pts[i].x, pts[i].y, pts[i].s);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Vintage Black Park Lampposts (Aligned to Shifted Parapet Spline)
  // --------------------------------------------------------------------------
  function drawLamppost(ctx, x, y, scale, croppedForeground) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const poleH = Math.round(52 * scale);
    const poleW = Math.max(2, Math.round(3 * scale));
    const baseW = Math.max(5, Math.round(8 * scale));
    const baseH = Math.max(6, Math.round(11 * scale));
    const headW = Math.max(7, Math.round(11 * scale));
    const headH = Math.max(8, Math.round(13 * scale));

    if (!croppedForeground) {
      ctx.fillStyle = '#847e72';
      ctx.globalAlpha = 0.34;
      fillPoly(ctx, [
        [ix - Math.round(baseW * 0.5), iy],
        [ix + Math.round(baseW * 0.5), iy],
        [ix + Math.round(baseW * 0.5 + 14 * scale), iy + Math.round(6 * scale)],
        [ix + Math.round(6 * scale), iy + Math.round(6 * scale)]
      ], '#847e72', null);
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#2a3032';
      ctx.fillRect(ix - Math.round(baseW * 0.5) - 1, iy - 3, baseW + 2, 4);
      ctx.fillRect(ix - Math.round(baseW * 0.4), iy - baseH, Math.round(baseW * 0.8), baseH);
      ctx.fillStyle = IRON_HI;
      ctx.fillRect(ix - Math.round(baseW * 0.25), iy - baseH + 1, Math.max(1, Math.round(baseW * 0.22)), baseH - 3);
    }

    const topY = croppedForeground ? Math.round(y + headH + 4) : (iy - poleH);
    const shaftLen = croppedForeground ? Math.max(10, 725 - topY) : (poleH - baseH + 2);
    ctx.fillStyle = '#262c2e';
    ctx.fillRect(ix - Math.floor(poleW * 0.5), topY, poleW, shaftLen);
    ctx.fillStyle = IRON_HI;
    ctx.fillRect(ix - Math.floor(poleW * 0.5), topY + 2, 1, Math.max(4, shaftLen - 2));

    ctx.fillStyle = '#333b3d';
    ctx.fillRect(ix - Math.round(poleW * 1.1), topY + Math.round(4 * scale), Math.round(poleW * 2.2), Math.max(2, Math.round(2.5 * scale)));

    const lx = ix - Math.round(headW * 0.5);
    const ly = topY - headH;
    fillPoly(ctx, [
      [ix - Math.round(headW * 0.32), topY + 1],
      [ix + Math.round(headW * 0.32), topY + 1],
      [ix + Math.round(headW * 0.5), topY - Math.round(headH * 0.25)],
      [ix - Math.round(headW * 0.5), topY - Math.round(headH * 0.25)]
    ], '#2a3032', INK);

    fillPoly(ctx, [
      [lx + 1, ly + Math.round(headH * 0.35)],
      [lx + headW - 1, ly + Math.round(headH * 0.35)],
      [lx + headW - 2, topY - Math.round(headH * 0.22)],
      [lx + 2, topY - Math.round(headH * 0.22)]
    ], '#ecead8', '#2a3032');
    ctx.fillStyle = '#fffce8';
    ctx.fillRect(ix - 1, ly + Math.round(headH * 0.42), Math.max(2, Math.round(2.5 * scale)), Math.max(3, Math.round(headH * 0.35)));
    ctx.fillStyle = '#262c2e';
    ctx.fillRect(ix, ly + Math.round(headH * 0.35), 1, Math.round(headH * 0.45));

    fillPoly(ctx, [
      [lx - 2, ly + Math.round(headH * 0.38)],
      [ix, ly - Math.round(2 * scale)],
      [lx + headW + 2, ly + Math.round(headH * 0.38)]
    ], '#262c2e', '#1c2122');
    ctx.fillStyle = '#262c2e';
    ctx.fillRect(ix, ly - Math.round(5 * scale), 1, Math.round(4 * scale));
  }

  function drawAllLampposts(ctx) {
    drawLamppost(ctx, 1086, 482, 0.72, false);
    drawLamppost(ctx, 956, 566, 0.92, false);
    drawLamppost(ctx, 902, 660, 1.08, false);
    drawLamppost(ctx, 530, 675, 1.25, true);
  }

  // --------------------------------------------------------------------------
  // 6. Circular Stone Flowerbed Planter & Vertical Park Post (x=1225)
  // --------------------------------------------------------------------------
  function drawFlowerbedPlanter(ctx) {
    const cx = 1228;
    const cy = 590;
    const rx = 34;
    const ry = 20;

    ctx.fillStyle = '#4a5730';
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.ellipse(cx + 5, cy + 8, rx + 4, ry + 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Softened warm sandstone planter base & rim (#7d7466 outer edge / #c2b8a6 lit lip)
    ctx.fillStyle = '#9c9282';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7d7466';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#c2b8a6';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7d7466';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#d4cab8';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 0.5, rx - 2, ry - 1.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#b5ab98';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 1, rx - 4, ry - 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#8d8374';
    ctx.lineWidth = 1;
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * (rx - 5), cy + Math.sin(ang) * (ry - 3.5));
      ctx.lineTo(cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry);
      ctx.stroke();
    }

    ctx.fillStyle = '#5a4636';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx - 5, ry - 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lush overhanging greenery spilling organically over the warm sandstone lip
    drawStippledFoliageCluster(ctx, cx, cy - 3, 27, 14, 8821);
    drawStippledFoliageCluster(ctx, cx - 22, cy + 4, 11, 7, 8831);
    drawStippledFoliageCluster(ctx, cx + 22, cy + 5, 11, 7, 8843);
    drawStippledFoliageCluster(ctx, cx + 2, cy + 11, 14, 7, 8857);

    const rng = makeRng(4419);
    const bloomPal = [
      ['#d93f38', '#f26d66'],
      ['#e8648a', '#f79cb6'],
      ['#e8be35', '#faeb78'],
      ['#e8e4d8', '#ffffff']
    ];
    for (let i = 0; i < 42; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 0.18 + rng() * 0.72;
      const bx = Math.round(cx + Math.cos(ang) * (rx - 8) * rad);
      const by = Math.round(cy - 1 + Math.sin(ang) * (ry - 6) * rad - (1 - rad) * 4);
      const pair = bloomPal[i % bloomPal.length];
      ctx.fillStyle = pair[0];
      ctx.fillRect(bx - 1, by, 4, 3);
      ctx.fillStyle = pair[1];
      ctx.fillRect(bx, by - 1, 2, 2);
    }

    ctx.fillStyle = '#2a3032';
    ctx.fillRect(1222, 582, 6, 6);
    ctx.fillRect(1224, 538, 3, 46);
    ctx.fillStyle = IRON_HI;
    ctx.fillRect(1224, 540, 1, 42);
    ctx.fillStyle = '#262c2e';
    ctx.fillRect(1222, 536, 7, 3);
    ctx.fillStyle = '#ecead8';
    ctx.fillRect(1223, 531, 5, 5);
    ctx.fillStyle = '#262c2e';
    ctx.fillRect(1222, 530, 7, 2);
    ctx.fillRect(1225, 528, 1, 2);
  }

  // --------------------------------------------------------------------------
  // 7. Wooden Park Benches
  // --------------------------------------------------------------------------
  function drawParkBench(ctx, x, y, tiltDy, width) {
    const x0 = Math.round(x - width * 0.5);
    const y0 = Math.round(y);
    const x1 = x0 + width;
    const y1 = y0 + tiltDy;

    ctx.fillStyle = '#4a5730';
    ctx.globalAlpha = 0.36;
    fillPoly(ctx, [
      [x0 - 2, y0 + 6], [x1 + 4, y1 + 6],
      [x1 + 9, y1 + 12], [x0 + 3, y0 + 12]
    ], '#4a5730', null);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#2d3436';
    ctx.fillRect(x0 + 3, y0 - 11, 2, 18);
    ctx.fillRect(x1 - 5, y1 - 11, 2, 18);

    fillPoly(ctx, [
      [x0, y0 - 11], [x1, y1 - 11],
      [x1, y1 - 7], [x0, y0 - 7]
    ], '#8c6242', '#4a3220');
    fillPoly(ctx, [
      [x0, y0 - 6], [x1, y1 - 6],
      [x1, y1 - 3], [x0, y0 - 3]
    ], '#785236', '#4a3220');

    fillPoly(ctx, [
      [x0 - 2, y0 - 1], [x1 + 2, y1 - 1],
      [x1 + 4, y1 + 3], [x0, y0 + 3]
    ], '#a87a54', '#4a3220');
    fillPoly(ctx, [
      [x0, y0 + 3], [x1 + 4, y1 + 3],
      [x1 + 4, y1 + 5], [x0, y0 + 5]
    ], '#66452d', null);

    ctx.fillStyle = '#282f30';
    ctx.fillRect(x0 + 2, y0 + 3, 2, 6);
    ctx.fillRect(x1 - 2, y1 + 3, 2, 6);
    ctx.fillRect(x0 - 1, y0 - 5, 4, 2);
    ctx.fillRect(x1 - 1, y1 - 5, 4, 2);
  }

  function drawParkBenches(ctx) {
    drawParkBench(ctx, 1042, 626, -11, 34);
    drawParkBench(ctx, 1214, 636, 2, 38);
  }

  // --------------------------------------------------------------------------
  // 8. Brightened SE Sunlit Golden-Olive Foliage (#9fb35e / #8b9e50 over
  //    #637a3b mid-tones and #384a26 deep interior shadows)
  // --------------------------------------------------------------------------
  function drawStippledFoliageCluster(ctx, cx, cy, rx, ry, seed) {
    const rng = makeRng(seed);
    const deep = '#28381d';
    const sh = '#384a26';
    const mid = '#637a3b';
    const lit = '#8b9e50';
    const bright = '#9fb35e';
    const tip = '#b5c76e';

    ctx.fillStyle = deep;
    const lobes = 12;
    for (let i = 0; i < lobes; i++) {
      const ang = (i / lobes) * Math.PI * 2 + (rng() - 0.5) * 0.35;
      const dist = 0.38 + rng() * 0.48;
      const lx = cx + Math.cos(ang) * rx * dist;
      const ly = cy + 2 + Math.sin(ang) * ry * dist;
      const lrx = Math.max(4, rx * (0.24 + rng() * 0.16));
      const lry = Math.max(3, ry * (0.24 + rng() * 0.16));
      fillPixelEllipse(ctx, lx, ly, lrx, lry);
    }

    const count = Math.max(26, Math.floor(rx * ry * 0.12));
    ctx.fillStyle = sh;
    for (let i = 0; i < count; i++) {
      const ang = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng()) * 0.90;
      const lx = Math.round(cx + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy + 1 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx - 2, ly - 1, 4, 3);
      ctx.fillRect(lx - 1, ly - 2, 2, 5);
    }

    ctx.fillStyle = mid;
    for (let i = 0; i < Math.floor(count * 1.05); i++) {
      const ang = -Math.PI * 1.05 + rng() * Math.PI * 1.55;
      const dist = Math.sqrt(rng()) * 0.86;
      const lx = Math.round(cx + rx * 0.04 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.08 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx - 1, ly - 1, 3, 2);
      ctx.fillRect(lx, ly - 2, 2, 3);
    }

    ctx.fillStyle = lit;
    for (let i = 0; i < Math.floor(count * 0.98); i++) {
      const ang = -Math.PI * 0.95 + rng() * Math.PI * 1.25;
      const dist = Math.sqrt(rng()) * 0.82;
      const lx = Math.round(cx + rx * 0.10 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.18 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx, ly, (i & 1) ? 3 : 2, 2);
    }

    ctx.fillStyle = bright;
    for (let i = 0; i < Math.floor(count * 0.78); i++) {
      const ang = -Math.PI * 0.88 + rng() * Math.PI * 1.05;
      const dist = 0.08 + rng() * 0.72;
      const lx = Math.round(cx + rx * 0.14 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.24 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx, ly, 3, 2);
    }

    ctx.fillStyle = tip;
    for (let i = 0; i < Math.max(12, Math.floor(count * 0.36)); i++) {
      const ang = -Math.PI * 0.82 + rng() * Math.PI * 0.88;
      const dist = 0.16 + rng() * 0.66;
      const lx = Math.round(cx + rx * 0.16 + Math.cos(ang) * rx * dist);
      const ly = Math.round(cy - ry * 0.28 + Math.sin(ang) * ry * dist);
      ctx.fillRect(lx, ly, 2, 2);
    }

    ctx.fillStyle = deep;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + rng() * 0.4;
      const lx = Math.round(cx + Math.cos(ang) * rx * 0.96);
      const ly = Math.round(cy + Math.sin(ang) * ry * 0.96);
      ctx.fillRect(lx, ly, 2, 2);
    }
  }

  function drawHeroParkTree(ctx, trunkX, baseY, height, crownRx, crownRy, seed) {
    ctx.fillStyle = '#4a5730';
    ctx.globalAlpha = 0.36;
    fillPixelEllipse(ctx, trunkX + 12, baseY + 3, crownRx * 0.95, Math.max(9, crownRy * 0.30));
    ctx.globalAlpha = 1;

    const trunkW = Math.max(7, Math.round(crownRx * 0.22));
    const trunkTop = Math.round(baseY - height * 0.50);
    fillPoly(ctx, [
      [trunkX - trunkW * 0.95, baseY + 3],
      [trunkX - trunkW * 0.50, baseY - 12],
      [trunkX - trunkW * 0.36, trunkTop],
      [trunkX + trunkW * 0.36, trunkTop],
      [trunkX + trunkW * 0.55, baseY - 12],
      [trunkX + trunkW * 0.95, baseY + 3]
    ], '#5c422e', '#332318');
    fillPoly(ctx, [
      [trunkX - trunkW * 0.55, baseY],
      [trunkX - trunkW * 0.34, trunkTop + 4],
      [trunkX - trunkW * 0.08, trunkTop + 4],
      [trunkX - trunkW * 0.14, baseY]
    ], '#7e5c42', null);

    ctx.strokeStyle = '#473222';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(trunkX, trunkTop + 8);
    ctx.quadraticCurveTo(trunkX - crownRx * 0.24, trunkTop - 6, trunkX - crownRx * 0.44, trunkTop - 18);
    ctx.moveTo(trunkX, trunkTop + 5);
    ctx.quadraticCurveTo(trunkX + crownRx * 0.20, trunkTop - 8, trunkX + crownRx * 0.42, trunkTop - 16);
    ctx.moveTo(trunkX, trunkTop + 2);
    ctx.lineTo(trunkX - 3, trunkTop - 20);
    ctx.stroke();

    const cy = Math.round(baseY - height * 0.72);
    drawStippledFoliageCluster(ctx, trunkX - crownRx * 0.46, cy + crownRy * 0.20, crownRx * 0.58, crownRy * 0.54, seed + 11);
    drawStippledFoliageCluster(ctx, trunkX + crownRx * 0.48, cy + crownRy * 0.18, crownRx * 0.56, crownRy * 0.52, seed + 23);
    drawStippledFoliageCluster(ctx, trunkX - crownRx * 0.08, cy - crownRy * 0.30, crownRx * 0.68, crownRy * 0.62, seed + 37);
    drawStippledFoliageCluster(ctx, trunkX + crownRx * 0.16, cy + crownRy * 0.04, crownRx * 0.62, crownRy * 0.56, seed + 53);
  }

  function drawForegroundFoliage(ctx) {
    // Gorge-side overhang shrubs aligned to shifted parapet spline
    drawStippledFoliageCluster(ctx, 1036, 526, 20, 13, 1011);
    drawStippledFoliageCluster(ctx, 834, 622, 22, 13, 1021);
    drawStippledFoliageCluster(ctx, 782, 646, 18, 11, 1031);

    // Lower-left gorge shrubs
    drawStippledFoliageCluster(ctx, 624, 696, 34, 24, 2003);
    drawStippledFoliageCluster(ctx, 662, 688, 34, 24, 2011);
    drawStippledFoliageCluster(ctx, 700, 696, 28, 20, 2027);

    // Right edge framing shrubs
    drawStippledFoliageCluster(ctx, 1266, 620, 28, 24, 3011);
    drawStippledFoliageCluster(ctx, 1272, 668, 30, 25, 3029);

    // Enlarged hero deciduous park tree
    drawHeroParkTree(ctx, 1116, 696, 160, 58, 48, 4001);

    // Expanded foreground SE bush cluster (x=860..1020, y=620..720)
    drawStippledFoliageCluster(ctx, 902, 704, 36, 26, 5003);
    drawStippledFoliageCluster(ctx, 944, 686, 40, 30, 5011);
    drawStippledFoliageCluster(ctx, 984, 658, 44, 34, 5027);
    drawStippledFoliageCluster(ctx, 1022, 690, 36, 28, 5041);
    drawStippledFoliageCluster(ctx, 976, 634, 32, 24, 5059);
  }

  // --------------------------------------------------------------------------
  // 9. Wooden "NIAGARA FALLS" Monument Sign (x: 1150..1280, y: 685..720)
  // --------------------------------------------------------------------------
  function drawNiagaraMonumentSign(ctx, kits) {
    const pf = (kits && kits.PixelFont) || PixelCity.PixelFont || null;

    ctx.fillStyle = '#4a5730';
    ctx.globalAlpha = 0.34;
    ctx.fillRect(1148, 715, 132, 6);
    ctx.globalAlpha = 1;

    fillPoly(ctx, [
      [1162, 687], [1282, 702],
      [1282, 722], [1162, 718]
    ], '#5c3f2a', '#362316');

    fillPoly(ctx, [
      [1164, 690], [1280, 705],
      [1280, 720], [1164, 714]
    ], '#7a563b', null);

    ctx.strokeStyle = '#9c7250';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1163, 689);
    ctx.lineTo(1281, 704);
    ctx.stroke();

    ctx.strokeStyle = '#4d3422';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(1164, 701);
    ctx.lineTo(1280, 715);
    ctx.moveTo(1164, 709);
    ctx.lineTo(1240, 719);
    ctx.stroke();

    ctx.fillStyle = '#715037';
    ctx.fillRect(1150, 685, 15, 35);
    ctx.fillStyle = '#8c6545';
    ctx.fillRect(1150, 685, 5, 35);
    ctx.fillStyle = '#4d3422';
    ctx.fillRect(1161, 685, 4, 35);
    fillPoly(ctx, [
      [1148, 685], [1157, 681], [1167, 685], [1165, 687], [1150, 687]
    ], '#9c7250', '#362316');
    ctx.strokeStyle = '#362316';
    ctx.lineWidth = 1;
    ctx.strokeRect(1150.5, 685.5, 14, 34);

    ctx.save();
    ctx.translate(1170, 696);
    ctx.rotate(0.125);
    if (pf && typeof pf.drawText === 'function') {
      pf.drawText(ctx, 'NIAGARA FALLS', 1, 1, {
        scale: 2,
        gap: 1,
        spaceWidth: 4,
        color: '#362316',
        outlineColor: null,
        align: 'left'
      });
      pf.drawText(ctx, 'NIAGARA FALLS', 0, 0, {
        scale: 2,
        gap: 1,
        spaceWidth: 4,
        color: '#f5efe2',
        outlineColor: null,
        align: 'left'
      });
    } else {
      ctx.font = 'bold 13px monospace';
      ctx.fillStyle = '#362316';
      ctx.fillText('NIAGARA FALLS', 1, 12);
      ctx.fillStyle = '#f5efe2';
      ctx.fillText('NIAGARA FALLS', 0, 11);
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 10. Scale-Matched 16-Bit Railing Sightseers Aligned to Shifted Parapet
  // --------------------------------------------------------------------------
  function drawSightseer(ctx, x, y, scale, cfg) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(scale, scale);

    ctx.fillStyle = '#847e72';
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.ellipse(3, 1, 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = INK;
    ctx.fillRect(-4, -9, 4, 9);
    ctx.fillRect(0, -9, 4, 9);
    ctx.fillStyle = cfg.pants;
    ctx.fillRect(-3, -9, 2, 7);
    ctx.fillRect(1, -9, 2, 7);
    ctx.fillStyle = '#362f2c';
    ctx.fillRect(-3, -2, 2, 2);
    ctx.fillRect(1, -2, 2, 2);

    ctx.fillStyle = INK;
    ctx.fillRect(-5, -17, 10, 9);
    ctx.fillStyle = cfg.shirt;
    ctx.fillRect(-4, -16, 8, 7);
    ctx.fillStyle = cfg.shirtHi;
    ctx.fillRect(-4, -16, 8, 3);

    if (cfg.pack) {
      ctx.fillStyle = INK;
      ctx.fillRect(-3, -15, 6, 6);
      ctx.fillStyle = cfg.pack;
      ctx.fillRect(-2, -14, 4, 4);
    }

    if (cfg.camera) {
      ctx.fillStyle = INK;
      ctx.fillRect(-7, -19, 3, 5);
      ctx.fillRect(4, -18, 3, 5);
      ctx.fillStyle = cfg.skin;
      ctx.fillRect(-6, -18, 2, 3);
      ctx.fillRect(5, -17, 2, 3);
      ctx.fillStyle = '#24292e';
      ctx.fillRect(-8, -20, 3, 2);
      ctx.fillStyle = '#a3d8f0';
      ctx.fillRect(-7, -20, 1, 1);
    } else {
      ctx.fillStyle = INK;
      ctx.fillRect(-6, -16, 2, 6);
      ctx.fillRect(4, -16, 2, 6);
      ctx.fillStyle = cfg.skin;
      ctx.fillRect(-5, -13, 1, 3);
      ctx.fillRect(4, -13, 1, 3);
    }

    ctx.fillStyle = INK;
    ctx.fillRect(-4, -23, 8, 6);
    ctx.fillStyle = cfg.skin;
    ctx.fillRect(-3, -22, 6, 4);
    ctx.fillStyle = cfg.hair;
    ctx.fillRect(-3, -22, 6, 2);
    if (cfg.hat) {
      ctx.fillStyle = cfg.hat;
      ctx.fillRect(-4, -23, 8, 2);
    }

    ctx.restore();
  }

  function drawRailingSightseers(ctx) {
    drawSightseer(ctx, 1236, 348, 0.52, {
      skin: '#e5b58d', hair: '#3b2d24', shirt: '#c95648', shirtHi: '#de786b', pants: '#35485c', camera: false
    });
    drawSightseer(ctx, 1248, 347, 0.52, {
      skin: '#d9a378', hair: '#5c4230', shirt: '#4c86b8', shirtHi: '#74a8d6', pants: '#4a433d', camera: true
    });

    drawSightseer(ctx, 1118, 484, 0.82, {
      skin: '#e5b58d', hair: '#382a22', shirt: '#d8a23f', shirtHi: '#ebc065', pants: '#3b5169', camera: true
    });
    drawSightseer(ctx, 1132, 480, 0.80, {
      skin: '#d8a07a', hair: '#2e241f', shirt: '#5282ad', shirtHi: '#79a5cc', pants: '#45403b', pack: '#b84b3e', camera: false
    });

    drawSightseer(ctx, 1018, 560, 0.90, {
      skin: '#e5b58d', hair: '#4a3526', shirt: '#cf7042', shirtHi: '#e69268', pants: '#364b63', camera: true
    });

    // 4 crisp scale-matched foreground photographers leaning against the lower-left iron parapet
    drawSightseer(ctx, 925, 592, 0.96, {
      skin: '#dfa983', hair: '#30251f', shirt: '#bf5140', shirtHi: '#d97262', pants: '#3f566e', camera: true
    });

    drawSightseer(ctx, 860, 622, 1.02, {
      skin: '#e5b58d', hair: '#694930', shirt: '#dca940', shirtHi: '#edc468', pants: '#455970', camera: true
    });
    drawSightseer(ctx, 876, 618, 0.98, {
      skin: '#d9a37c', hair: '#332721', shirt: '#6ba0c7', shirtHi: '#91bfe0', pants: '#524942', camera: false
    });

    drawSightseer(ctx, 805, 646, 1.06, {
      skin: '#e5b58d', hair: '#3d3028', shirt: '#7d8e8a', shirtHi: '#99aba6', pants: '#4a453d', camera: true
    });

    drawSightseer(ctx, 735, 678, 1.12, {
      skin: '#dfa983', hair: '#382a22', shirt: '#855a3e', shirtHi: '#a67657', pants: '#364c66', pack: '#4f5c4e', camera: true
    });
  }

  // ==========================================================================
  // REGISTER NIAGARA FALLS 3-PASS BACKDROP WITH SCENE COMPOSER
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('niagara', function (composer, cfg, kits) {
    composer.layer('L0_SKY', 1, 'niagara-pass1-base', function (ctx, mask, c, k) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.pass1 === 'function') {
        PixelCity.CityPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.layer('L5_LANDMARKS', 2, 'niagara-pass2-landmarks', function (ctx, mask, c, k) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.pass2 === 'function') {
        PixelCity.CityPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.layer('L6_FOLIAGE_LIGHTING', 3, 'niagara-pass3-rainbow-promenade-pavilion', function (ctx) {
      drawArchedRainbow(ctx);
      drawPromenadeAndLawn(ctx);
      drawTableRockPavilion(ctx);
      drawPromenadeParapet(ctx);
    });

    composer.layer('L7_MICRO_DETAIL', 3, 'niagara-pass3-fixtures-foliage-sign', function (ctx, mask, c, k) {
      drawFlowerbedPlanter(ctx);
      drawParkBenches(ctx);
      drawRailingSightseers(ctx);
      drawAllLampposts(ctx);
      drawForegroundFoliage(ctx);
      drawNiagaraMonumentSign(ctx, k);
    });
  });
})(window);
