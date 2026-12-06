/* ==========================================================================
   World Pack: Seoul / Namsan — backdrop.js
   1280x720 3-Pass SceneComposer Panorama (Lotte Tower, 3x Myeong-dong
   Cathedral, Han River, Sebitseom, Itaewon, Haebangchon, Sowol-ro, Namsan)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const PLAZA_POLY = [
    [420, 468], [738, 294], [810, 256], [1062, 368],
    [1074, 412], [1066, 494], [992, 518], [930, 482],
    [866, 538], [732, 596]
  ];

  // Visible plaza deck surface excluding N Seoul Tower's podium footprint (for Pass 3 paving)
  const PLAZA_VISIBLE_POLY = [
    [420, 468], [738, 294], [810, 256], [812, 260],
    [812, 314], [916, 360], [982, 332], [1062, 368],
    [1074, 412], [1066, 494], [992, 518], [930, 482],
    [866, 538], [732, 596]
  ];

  // Region north of Namsan's mountain ridge so the East Bridge tucks cleanly behind Namsan
  const NORTH_OF_NAMSAN_CLIP = [
    [0, 214], [860, 214], [590, 326], [310, 452], [0, 442]
  ];

  const SOWOL_ROAD_PTS = [
    [0, 602], [64, 608], [130, 594], [184, 548], [230, 504], [276, 466], [308, 444]
  ];

  const BUS_LOOP_PTS = [
    [356, 720], [386, 648], [418, 606], [472, 594],
    [528, 604], [552, 650], [534, 720]
  ];

  const FORTRESS_WALL_PTS = [
    [184, 720], [254, 628], [234, 544], [252, 482], [346, 392], [444, 352]
  ];

  const CLOUDS = [
    { x: 110,  y: 122, s: 1.00 },
    { x: 290,  y: 108, s: 1.25 },
    { x: 510,  y: 118, s: 1.10 },
    { x: 730,  y: 104, s: 1.15 },
    { x: 1140, y: 88,  s: 1.05 }
  ];

  const VILLA_STYLES = ['flat', 'gable', 'rooftopLights'];

  // --------------------------------------------------------------------------
  // Seoul Bespoke Landmark & District Helpers (using engine kits & DrawUtils)
  // --------------------------------------------------------------------------

  function drawSummitRetainingWalls(ctx, p, du) {
    // South-west granite retaining wall
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[418, 470], [732, 602], [732, 646], [418, 510]]);
    ctx.fillStyle = p.plazaWall;
    du.fillPoly(ctx, [[420, 472], [730, 602], [730, 642], [420, 508]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[732, 602], [848, 546], [848, 592], [732, 644]]);
    ctx.strokeStyle = '#7c654e';
    ctx.lineWidth = 1;
    for (let off = 10; off <= 30; off += 10) {
      ctx.beginPath();
      ctx.moveTo(422, 472 + off);
      ctx.lineTo(730, 602 + off);
      ctx.stroke();
    }

    // East Beacon Mounds retaining wall
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[930, 482], [992, 518], [1068, 494], [1068, 522], [992, 544], [930, 508]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[932, 484], [992, 518], [1066, 494], [1066, 518], [992, 540], [932, 504]]);

    // Underpass stone arch beneath south plaza
    ctx.fillStyle = p.outline;
    ctx.fillRect(672, 588, 30, 34);
    ctx.fillStyle = '#332820';
    ctx.fillRect(676, 592, 22, 30);
    ctx.fillStyle = '#bfa98d';
    ctx.fillRect(674, 590, 26, 4);
  }

  function drawStoneStepsTerrace(ctx, p, du, terrain) {
    // 1. Stone retaining wall supporting the lower gathering landing
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[838, 588], [872, 616], [992, 606], [992, 632], [872, 642], [838, 614]]);
    ctx.fillStyle = p.plazaWall;
    du.fillPoly(ctx, [[840, 590], [872, 616], [872, 638], [840, 612]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[872, 616], [990, 606], [990, 628], [872, 638]]);

    // 2. Lower flat stone gathering landing plaza
    const landing = [[840, 588], [946, 536], [994, 574], [990, 606], [872, 616]];
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[838, 588], [946, 534], [996, 574], [992, 608], [872, 618]]);
    terrain.drawPavedPlaza(ctx, landing, {
      baseCol: '#c4b299',
      style: 'isometric',
      gridCol: p.plazaGrid,
      gridStep: 18
    });

    // Low stone curb & warm sitting parapet around lower landing edge
    du.drawLineThick(ctx, 840, 588, 872, 616, 4, p.outline);
    du.drawLineThick(ctx, 840, 587, 872, 615, 2, '#dfd0b8');
    du.drawLineThick(ctx, 872, 616, 946, 610, 4, p.outline);
    du.drawLineThick(ctx, 872, 615, 946, 609, 2, '#dfd0b8');

    // 3. Broad granite amphitheater sitting steps (5 tiers)
    for (let i = 0; i < 5; i++) {
      const ox = i * 7;
      const oy = i * 8;
      const ax = 834 + ox;
      const ay = 550 + oy;
      const bx = 930 + ox;
      const by = 496 + oy;
      du.drawLineThick(ctx, ax, ay + 5, bx, by + 5, 6, p.outline);
      du.drawLineThick(ctx, ax, ay + 4, bx, by + 4, 4, '#877663');
      du.drawLineThick(ctx, ax, ay, bx, by, 7, p.outline);
      du.drawLineThick(ctx, ax, ay, bx, by, 5, (i & 1) === 0 ? '#d4c3aa' : '#c7b59c');
      du.drawLineThick(ctx, ax, ay - 2, bx, by - 2, 1, '#ebe0cc');
    }
  }

  function drawBusStopPlatformAndCrosswalk(ctx, p, du) {
    // White Bus Stop Bay Markings ("BUS" box right in front of shelter)
    ctx.strokeStyle = '#e6dac5';
    ctx.lineWidth = 1;
    ctx.strokeRect(436, 584, 74, 16);

    // Raised granite bus stop sidewalk platform (x: 382..558, y: 544..586)
    ctx.fillStyle = p.outline;
    ctx.fillRect(380, 542, 180, 46);
    ctx.fillStyle = '#877a6b';
    ctx.fillRect(382, 580, 176, 6);
    ctx.fillStyle = '#c4b39b';
    ctx.fillRect(382, 544, 176, 36);
    ctx.fillStyle = '#9e8d77';
    for (let sx = 398; sx < 556; sx += 16) ctx.fillRect(sx, 544, 1, 36);
    ctx.fillStyle = '#d9b252';
    ctx.fillRect(386, 576, 168, 3);

    // Zebra crosswalk & stone walkway linking bus stop platform to south-west stairs
    ctx.fillStyle = '#b8a68e';
    du.fillPoly(ctx, [[542, 554], [618, 628], [592, 650], [528, 586]]);
    ctx.fillStyle = '#ebe2d1';
    for (let c = 0; c < 4; c++) {
      ctx.fillRect(546 + c * 9, 594 + c * 6, 7, 3);
    }
  }

  function drawNorthBankLandmarks(ctx, arch) {
    // Far North-Bank Skyline
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 790, step: 8, baseY: 227,
      minH: 8, maxH: 38, seed: 201,
      shadeCol: '#8b9188', litCol: '#aeb3a6', windowCol: '#f2d99b', windowProb: 0.5
    });

    // Iconic Grand Lotte World Tower (롯데월드타워)
    {
      const lx = 38;
      const baseY = 227;
      const topY = 24;
      ctx.fillStyle = '#263238';
      ctx.beginPath();
      ctx.moveTo(lx - 26, baseY); ctx.lineTo(lx - 11, topY + 18);
      ctx.lineTo(lx - 9, topY); ctx.lineTo(lx - 2, topY + 13);
      ctx.lineTo(lx + 2, topY + 13); ctx.lineTo(lx + 9, topY);
      ctx.lineTo(lx + 11, topY + 18); ctx.lineTo(lx + 26, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#d4e0de';
      ctx.beginPath();
      ctx.moveTo(lx - 24, baseY); ctx.lineTo(lx - 10, topY + 18);
      ctx.lineTo(lx - 8, topY + 4); ctx.lineTo(lx, topY + 15);
      ctx.lineTo(lx, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#b4c7c9';
      ctx.beginPath();
      ctx.moveTo(lx - 10, baseY); ctx.lineTo(lx - 4, topY + 18);
      ctx.lineTo(lx, topY + 15); ctx.lineTo(lx, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#7e949c';
      ctx.beginPath();
      ctx.moveTo(lx, baseY); ctx.lineTo(lx, topY + 15);
      ctx.lineTo(lx + 8, topY + 4); ctx.lineTo(lx + 10, topY + 18);
      ctx.lineTo(lx + 24, baseY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#fff5dc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx - 23, baseY - 2); ctx.lineTo(lx - 10, topY + 18);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(65, 84, 92, 0.55)';
      ctx.lineWidth = 1;
      for (let v = -1; v <= 1; v++) {
        ctx.beginPath();
        ctx.moveTo(lx + v * 12, baseY);
        ctx.lineTo(lx + v * 5, topY + 18);
        ctx.stroke();
      }
      for (let fy = topY + 22; fy < baseY - 4; fy += 8) {
        const frac = (fy - topY) / (baseY - topY);
        const halfW = Math.max(6, Math.floor(8 + frac * 15));
        ctx.fillStyle = '#4a5e66';
        ctx.fillRect(lx - halfW, fy, halfW * 2, 1);
        if (fy < topY + 62 || (fy % 24 === 0)) {
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(lx - halfW + 3, fy + 2, Math.max(4, halfW * 2 - 6), 3);
          ctx.fillStyle = '#fff8de';
          ctx.fillRect(lx - halfW + 4, fy + 2, Math.max(2, halfW - 4), 1);
        } else {
          ctx.fillStyle = '#e8f4f2';
          ctx.fillRect(lx - halfW + 3, fy + 3, Math.max(3, halfW - 3), 2);
          ctx.fillStyle = '#5c747d';
          ctx.fillRect(lx + 2, fy + 3, Math.max(2, halfW - 5), 2);
        }
      }
    }

    // Golden 63 Building & Red-Framed Parc1 (Yeouido)
    ctx.fillStyle = '#b58d52';
    ctx.fillRect(74, 176, 14, 51);
    ctx.fillStyle = '#e6c27a';
    ctx.fillRect(75, 177, 8, 49);
    ctx.fillStyle = '#fae6b1';
    ctx.fillRect(76, 178, 2, 47);

    ctx.fillStyle = '#738285';
    ctx.fillRect(102, 182, 11, 45);
    ctx.fillRect(116, 190, 9, 37);
    ctx.fillStyle = '#bd5442';
    ctx.fillRect(102, 182, 1, 45); ctx.fillRect(112, 182, 1, 45);
    ctx.fillRect(102, 198, 11, 1); ctx.fillRect(102, 212, 11, 1);

    // East north-bank low-rise building
    ctx.fillStyle = '#8b9188';
    ctx.fillRect(736, 207, 13, 21);
    ctx.fillStyle = '#aeb3a6';
    ctx.fillRect(736, 207, 9, 21);
    ctx.fillStyle = '#f2d99b';
    ctx.fillRect(738, 211, 2, 2);
    ctx.fillRect(741, 216, 2, 2);
  }

  function drawSebitseomComplex(ctx, p, du) {
    // Illuminated floating pedestrian walkways
    const links = [
      [182, 240, 188, 266],
      [248, 240, 248, 260],
      [188, 266, 248, 260],
      [248, 260, 304, 268]
    ];
    for (let i = 0; i < links.length; i++) {
      const [x1, y1, x2, y2] = links[i];
      du.drawLineThick(ctx, x1, y1 + 2, x2, y2 + 2, 7, 'rgba(30, 52, 58, 0.55)');
      du.drawLineThick(ctx, x1, y1, x2, y2, 6, p.outline);
      du.drawLineThick(ctx, x1, y1, x2, y2, 4, '#c9b89e');
      du.drawLineThick(ctx, x1, y1 - 1, x2, y2 - 1, 1, '#ffe6a6');
    }

    const drawFloatingIsland = (cx, cy, rx, ry, h, domeCol, accentCol) => {
      ctx.fillStyle = 'rgba(247, 214, 150, 0.24)';
      du.fillPixelEllipse(ctx, cx, cy + 9, rx + 7, ry + 2);
      ctx.fillStyle = 'rgba(130, 206, 204, 0.20)';
      du.fillPixelEllipse(ctx, cx, cy + 12, rx + 2, ry);

      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, cy + 3, rx + 3, ry + 3);
      ctx.fillStyle = '#5c6a6e';
      du.fillPixelEllipse(ctx, cx, cy + 2, rx + 1, ry + 1);
      ctx.fillStyle = '#d6c8b2';
      du.fillPixelEllipse(ctx, cx, cy, rx, ry);

      const drx = Math.floor(rx * 0.78);
      const dry = Math.floor(ry * 0.85);
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, cy - h, drx + 2, dry + 2);
      ctx.fillRect(cx - drx - 2, cy - h, (drx + 2) * 2, h);

      const irx = Math.floor(rx * 0.76);
      ctx.fillStyle = '#36555e';
      ctx.fillRect(cx - irx, cy - h + 1, irx * 2, h - 1);
      ctx.fillStyle = domeCol;
      du.fillPixelEllipse(ctx, cx, cy - h, irx, Math.floor(ry * 0.8));

      ctx.fillStyle = accentCol;
      for (let gx = cx - Math.floor(rx * 0.6); gx <= cx + Math.floor(rx * 0.56); gx += 6) {
        ctx.fillRect(gx, cy - h + 3, 3, Math.max(3, h - 4));
      }
      ctx.fillStyle = '#fff3d1';
      du.fillPixelEllipse(ctx, cx - 2, cy - h - 2, Math.floor(rx * 0.42), Math.max(2, Math.floor(ry * 0.42)));
    };

    drawFloatingIsland(188, 268, 26, 10, 13, '#e0a96b', '#fae29e'); // Gavit
    drawFloatingIsland(248, 262, 24, 9,  11, '#78b0b3', '#f7d88f'); // Chavit
    drawFloatingIsland(302, 268, 19, 8,   9, '#d6836b', '#fce5a8'); // Solvit

    // Yevit LED Media Stage
    ctx.fillStyle = 'rgba(30, 52, 58, 0.5)';
    ctx.fillRect(204, 291, 46, 7);
    ctx.fillStyle = p.outline;
    ctx.fillRect(202, 272, 48, 20);
    ctx.fillStyle = '#33464f';
    ctx.fillRect(204, 274, 44, 14);
    ctx.fillStyle = '#5c4b3c';
    ctx.fillRect(204, 287, 44, 3);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(208, 275, 36, 2);
    ctx.fillStyle = '#e8c47a';
    ctx.fillRect(210, 278, 32, 8);
    ctx.fillStyle = '#8cc4c2';
    ctx.fillRect(212, 279, 10, 5);
    ctx.fillStyle = '#e07a64';
    ctx.fillRect(225, 279, 14, 5);

    // Festive pennant garland
    const gCols = ['#e67863', '#f5cf6e', '#74bfb8', '#e38ca8', '#9bc269'];
    ctx.fillStyle = '#29211b';
    ctx.fillRect(184, 248, 124, 1);
    for (let gx = 188; gx < 306; gx += 7) {
      ctx.fillStyle = gCols[(gx / 7) % gCols.length];
      ctx.fillRect(gx, 249, 4, 3);
    }
  }

  function drawItaewonAndMosque(ctx, p, du) {
    // 1) European Mansard Corner Bistro (x: 2..36)
    {
      const x = 2, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 34, 34, 34);
      ctx.fillRect(x + 3, y - 41, 28, 8);
      ctx.fillStyle = '#36524b';
      ctx.fillRect(x + 4, y - 40, 26, 7);
      ctx.fillStyle = '#f2d99b';
      ctx.fillRect(x + 14, y - 38, 6, 4);
      ctx.fillStyle = '#d4c3a8';
      ctx.fillRect(x + 1, y - 32, 27, 31);
      ctx.fillStyle = '#9e8d75';
      ctx.fillRect(x + 28, y - 32, 5, 31);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 14, 21, 12);
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(x + 13, y - 14, 2, 12);
      for (let ax = 0; ax < 24; ax += 4) {
        ctx.fillStyle = (ax % 8 === 0) ? '#c95442' : '#f7ead0';
        ctx.fillRect(x + 3 + ax, y - 18, 4, 5);
      }
      ctx.fillStyle = '#3d4f52';
      ctx.fillRect(x + 5, y - 28, 7, 7);
      ctx.fillRect(x + 16, y - 28, 7, 7);
      ctx.fillStyle = '#ffe296';
      ctx.fillRect(x + 6, y - 27, 5, 5);
      ctx.fillRect(x + 17, y - 27, 5, 5);
    }

    // 2) Stacked Shipping-Container Pop-up Café (x: 40..72)
    {
      const x = 40, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 16, 32, 16);
      ctx.fillStyle = '#c98e49';
      ctx.fillRect(x + 1, y - 15, 30, 14);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 12, 14, 9);
      ctx.fillStyle = '#334a52';
      ctx.fillRect(x + 20, y - 12, 8, 11);
      ctx.fillStyle = p.outline;
      ctx.fillRect(x + 3, y - 30, 29, 15);
      ctx.fillStyle = '#3f686e';
      ctx.fillRect(x + 4, y - 29, 27, 13);
      ctx.fillStyle = '#8cc4c2';
      ctx.fillRect(x + 7, y - 26, 18, 7);
      ctx.fillStyle = '#ffe394';
      for (let lx = x + 4; lx < x + 30; lx += 5) ctx.fillRect(lx, y - 33, 2, 2);
    }

    // 3) Stepped-Parapet Red-Brick LP Bar & Pub (x: 76..112)
    {
      const x = 76, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 38, 34, 38);
      ctx.fillRect(x + 6, y - 43, 22, 6);
      ctx.fillStyle = '#8f4938';
      ctx.fillRect(x + 1, y - 37, 26, 36);
      ctx.fillRect(x + 7, y - 42, 16, 6);
      ctx.fillStyle = '#5c2d22';
      ctx.fillRect(x + 27, y - 37, 6, 36);
      ctx.fillStyle = '#241a15';
      ctx.fillRect(x + 5, y - 15, 18, 14);
      ctx.fillStyle = '#f5c76e';
      ctx.fillRect(x + 7, y - 13, 14, 11);
      ctx.fillStyle = '#1f1814';
      ctx.fillRect(x + 4, y - 24, 20, 6);
      ctx.fillStyle = '#f28268';
      ctx.fillRect(x + 6, y - 22, 16, 2);
      ctx.fillStyle = '#1f1814';
      ctx.fillRect(x + 33, y - 33, 5, 15);
      ctx.fillStyle = '#7ef0e8';
      ctx.fillRect(x + 34, y - 31, 3, 11);
    }

    // 4) Sloped-Gable Stucco Bakery & Gelato House (x: 116..148)
    {
      const x = 116, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 28, 30, 28);
      du.fillPoly(ctx, [[x - 2, y - 26], [x + 15, y - 40], [x + 32, y - 26]]);
      ctx.fillStyle = '#b56348';
      du.fillPoly(ctx, [[x, y - 26], [x + 15, y - 38], [x + 30, y - 26]]);
      ctx.fillStyle = '#e6d7be';
      ctx.fillRect(x + 1, y - 26, 24, 25);
      ctx.fillStyle = '#b3a38c';
      ctx.fillRect(x + 25, y - 26, 4, 25);
      for (let ax = 0; ax < 22; ax += 4) {
        ctx.fillStyle = (ax % 8 === 0) ? '#e6b84c' : '#fff5e0';
        ctx.fillRect(x + 2 + ax, y - 15, 4, 4);
      }
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 3, y - 11, 19, 9);
      ctx.fillStyle = '#5c4232';
      ctx.fillRect(x + 8, y - 24, 10, 6);
      ctx.fillStyle = '#f5d996';
      ctx.fillRect(x + 9, y - 23, 8, 4);
    }

    // 5) Glass-Front Rooftop Lounge & Boutique Gallery (x: 151..188)
    {
      const x = 151, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 38, 36, 38);
      ctx.fillStyle = '#3b454a';
      ctx.fillRect(x + 1, y - 37, 34, 36);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 16, 28, 13);
      ctx.fillStyle = '#f2c97e';
      ctx.fillRect(x + 4, y - 33, 28, 13);
      ctx.fillStyle = '#2d363b';
      ctx.fillRect(x + 13, y - 34, 2, 32);
      ctx.fillRect(x + 23, y - 34, 2, 32);
      ctx.fillStyle = '#d46b53';
      ctx.fillRect(x + 8, y - 43, 12, 4);
      ctx.fillStyle = '#ffe599';
      for (let lx = x + 2; lx < x + 34; lx += 5) ctx.fillRect(lx, y - 40, 2, 2);
    }

    // 6) Cozy Kebab / Taco Corner Shop (x: 191..220)
    {
      const x = 191, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 29, 28, 29);
      ctx.fillStyle = '#b87654';
      ctx.fillRect(x + 1, y - 28, 22, 27);
      ctx.fillStyle = '#784a34';
      ctx.fillRect(x + 23, y - 28, 4, 27);
      ctx.fillStyle = '#477a7d';
      ctx.fillRect(x, y - 16, 24, 5);
      ctx.fillStyle = '#fae2a2';
      ctx.fillRect(x + 3, y - 11, 17, 9);
      ctx.fillStyle = '#f2d98d';
      ctx.fillRect(x + 4, y - 24, 15, 5);
    }

    // 7) Sloped-Roof Corner Wine Bar east of Mosque (x: 286..324)
    {
      const x = 286, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 33, 36, 33);
      ctx.fillStyle = '#4d3a40';
      ctx.fillRect(x + 1, y - 28, 29, 27);
      ctx.fillStyle = '#33262a';
      ctx.fillRect(x + 30, y - 28, 5, 27);
      ctx.fillStyle = '#2d464d';
      ctx.fillRect(x - 1, y - 33, 38, 6);
      ctx.fillStyle = '#f5d489';
      ctx.fillRect(x + 4, y - 14, 22, 11);
      ctx.fillStyle = '#c95c48';
      ctx.fillRect(x + 3, y - 17, 24, 4);
      ctx.fillStyle = '#ffe599';
      for (let lx = x + 2; lx < x + 34; lx += 5) ctx.fillRect(lx, y - 35, 2, 2);
    }

    // Iconic Seoul Central Mosque (이태원 서울중앙성원)
    {
      const mx = 224, my = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx, my - 46, 7, 46);
      ctx.fillRect(mx + 50, my - 46, 7, 46);
      ctx.fillStyle = '#ede2cc';
      ctx.fillRect(mx + 1, my - 45, 5, 44);
      ctx.fillRect(mx + 51, my - 45, 5, 44);
      ctx.fillStyle = '#5c8587';
      ctx.fillRect(mx + 2, my - 51, 3, 6);
      ctx.fillRect(mx + 52, my - 51, 3, 6);

      ctx.fillStyle = p.outline;
      ctx.fillRect(mx + 8, my - 26, 41, 26);
      ctx.fillStyle = '#dfd3be';
      ctx.fillRect(mx + 9, my - 25, 39, 24);
      ctx.fillStyle = '#b8aa94';
      ctx.fillRect(mx + 39, my - 25, 9, 24);

      ctx.fillStyle = '#476b73';
      for (let ax = mx + 12; ax <= mx + 32; ax += 8) {
        ctx.fillRect(ax, my - 16, 5, 10);
        ctx.fillStyle = '#f5dc9b';
        ctx.fillRect(ax + 1, my - 13, 3, 6);
        ctx.fillStyle = '#476b73';
      }

      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, mx + 28, my - 27, 15, 11);
      ctx.fillStyle = '#f0e4cc';
      du.fillPixelEllipse(ctx, mx + 28, my - 27, 13, 9);
      ctx.fillStyle = '#e0b25c';
      ctx.fillRect(mx + 27, my - 41, 2, 5);
    }
  }

  function drawHaebangchonAndHyatt(ctx, p, mu, du, arch, terrain) {
    // 1. Intersecting narrow horizontal & vertical stepped hillside alleys
    ctx.fillStyle = '#8a8072';
    ctx.fillRect(0, 452, 264, 9);
    ctx.fillRect(0, 486, 232, 9);
    ctx.fillStyle = '#9e9384';
    ctx.fillRect(0, 454, 260, 5);
    ctx.fillRect(0, 488, 228, 5);

    const vAlleys = [58, 158, 222];
    for (let i = 0; i < vAlleys.length; i++) {
      const vx = vAlleys[i];
      const maxY = vx > 200 ? 488 : 514;
      ctx.fillStyle = '#8c8273';
      ctx.fillRect(vx, 424, 10, maxY - 424);
      ctx.fillStyle = '#b8ad9c';
      for (let sy = 430; sy < maxY - 4; sy += 5) ctx.fillRect(vx + 1, sy, 8, 2);
    }

    const drawVillaRow = (rows) => {
      for (let i = 0; i < rows.length; i++) {
        const v = rows[i];
        arch.drawResidentialHouse(ctx, {
          x: v[0], baseY: v[1], w: v[2], h: v[3],
          wall: v[4], shade: v[5], roof: v[6],
          style: VILLA_STYLES[v[7]] || 'flat',
          outline: p.outline
        });
      }
    };

    // Row 1 (Upper Haebangchon, 11 villas)
    drawVillaRow([
      [2,   451, 22, 22, '#a85a43', '#6b3627', '#4e6948', 2],
      [26,  451, 18, 19, '#cfc0a8', '#8c806f', '#465a63', 1],
      [46,  451, 12, 17, '#b87654', '#754933', '#5c5246', 0],
      [70,  451, 20, 21, '#944d3b', '#5c2e22', '#4a6345', 0],
      [92,  451, 22, 23, '#c7b59b', '#877a68', '#b05e44', 1],
      [116, 451, 19, 20, '#a35640', '#663426', '#3d5259', 2],
      [137, 451, 19, 18, '#bf8c5e', '#7d5a3b', '#526348', 0],
      [170, 451, 22, 22, '#9e533d', '#633224', '#465c4a', 2],
      [194, 451, 25, 20, '#d1c2aa', '#8f8372', '#4a5a61', 1],
      [234, 451, 22, 21, '#a65942', '#693627', '#4e6346', 0],
      [258, 451, 20, 18, '#c2b096', '#827664', '#594b3e', 1]
    ]);

    // Row 2 (Mid Haebangchon, 7 villas + Shinheung Market)
    drawVillaRow([
      [2,   485, 19, 20, '#c4b299', '#857866', '#465a63', 0],
      [23,  485, 20, 22, '#9e523c', '#633124', '#4a6346', 2],
      [45,  485, 12, 18, '#b86e4e', '#75442f', '#574b40', 1],
      [70,  485, 22, 21, '#a85b44', '#6b3829', '#3e545c', 0],
      [170, 485, 24, 22, '#c9b89f', '#8a7d6b', '#4d6348', 2],
      [196, 485, 24, 20, '#964e3b', '#5e2e22', '#b05c44', 1],
      [234, 482, 20, 19, '#b57b52', '#754e34', '#42545c', 0]
    ]);

    // Shinheung Market Arcade (신흥시장)
    {
      const sx = 95, sy = 462;
      ctx.fillStyle = p.outline;
      ctx.fillRect(sx - 1, sy - 1, 60, 25);
      ctx.fillStyle = '#6e523d';
      ctx.fillRect(sx, sy + 7, 58, 16);
      ctx.fillStyle = '#8fa3a6';
      ctx.fillRect(sx + 2, sy + 1, 54, 6);
      ctx.fillStyle = '#d1e3e3';
      ctx.fillRect(sx + 4, sy + 2, 50, 2);
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(sx + 3 + k * 14, sy + 11, 11, 10);
        ctx.fillStyle = (k % 2 === 0) ? '#d96b52' : '#5c9c99';
        ctx.fillRect(sx + 3 + k * 14, sy + 9, 11, 2);
      }
    }

    // Row 3 (Lower Haebangchon above Sowol-ro, 8 villas)
    drawVillaRow([
      [4,   508, 22, 18, '#9e523d', '#633224', '#3e5259', 2],
      [28,  510, 24, 19, '#cfc0a8', '#8c8170', '#574a3e', 1],
      [72,  514, 21, 19, '#b06448', '#703d2c', '#4a6147', 0],
      [95,  516, 22, 20, '#c4b39a', '#857866', '#465861', 2],
      [119, 518, 20, 19, '#964e3b', '#5e2e22', '#b05e44', 1],
      [141, 516, 16, 17, '#ba885a', '#7a5738', '#4d6148', 0],
      [170, 514, 22, 19, '#a65842', '#693627', '#3f545c', 2],
      [194, 506, 22, 18, '#c7b59b', '#877a68', '#526348', 0]
    ]);

    // Cleanly re-stroke Sowol-ro curve below Row 3 & directly beneath Grand Hyatt Plaza
    terrain.drawRoadPath(ctx, SOWOL_ROAD_PTS, {
      outline: p.outline, outlineWidth: 24,
      curbWidth: 20, curbCol: '#8a7a68',
      asphaltWidth: 16, asphaltCol: '#4c4d4a',
      innerWidth: 12, innerCol: '#5c5d59',
      centerDashCol: '#e0c68b', dashLen: 5, gapLen: 5
    });

    // Photo-Accurate Grand Hyatt Seoul + Front Granite Plaza, Fountain & Pool Garden
    {
      const hx = 10, hy = 562;

      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [[0, 560], [136, 560], [124, 594], [0, 596]]);
      ctx.fillStyle = '#c4b69f';
      du.fillPoly(ctx, [[2, 562], [133, 562], [122, 592], [2, 594]]);
      ctx.fillStyle = '#a89a84';
      for (let px = 14; px < 126; px += 14) ctx.fillRect(px, 564, 1, 28);
      ctx.fillRect(2, 576, 126, 1);

      ctx.fillStyle = '#8f8270';
      du.fillPixelEllipse(ctx, 50, 580, 22, 8);
      ctx.fillStyle = '#dfd2bc';
      du.fillPixelEllipse(ctx, 50, 580, 12, 5);
      ctx.fillStyle = '#74c2c4';
      du.fillPixelEllipse(ctx, 50, 580, 8, 3);
      ctx.fillStyle = '#e8f9fa';
      ctx.fillRect(49, 578, 2, 2);

      ctx.fillStyle = p.outline;
      ctx.fillRect(84, 566, 36, 16);
      ctx.fillStyle = '#5eb0b5';
      ctx.fillRect(86, 568, 32, 12);
      ctx.fillStyle = '#a8e3e6';
      ctx.fillRect(88, 570, 20, 4);
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(88, 584, 7, 3);
      ctx.fillRect(102, 584, 7, 3);
      ctx.fillStyle = '#3c592a';
      ctx.fillRect(4, 572, 12, 7);
      ctx.fillRect(4, 583, 14, 7);

      ctx.fillStyle = p.outline;
      ctx.fillRect(2, hy - 14, 118, 16);
      ctx.fillStyle = '#ebe2d1';
      ctx.fillRect(4, hy - 13, 114, 5);
      ctx.fillStyle = '#33454d';
      ctx.fillRect(6, hy - 8, 110, 8);
      for (let gx = 8; gx < 112; gx += 8) {
        ctx.fillStyle = (gx > 34 && gx < 66) ? '#fae09e' : '#7ba6ab';
        ctx.fillRect(gx, hy - 7, 5, 6);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(4, hy - 13, 114, 2);

      const bw = 88, bh = 44, ty = hy - 14 - bh;
      ctx.fillStyle = p.outline;
      ctx.fillRect(hx - 1, ty - 1, bw + 2, bh + 2);
      ctx.fillStyle = '#e8dfd0';
      ctx.fillRect(hx, ty, 13, bh);
      ctx.fillStyle = '#c4baa8';
      ctx.fillRect(hx + 10, ty, 3, bh);
      ctx.fillStyle = '#24292b';
      for (let sy = ty + 3; sy < ty + bh - 2; sy += 4) ctx.fillRect(hx + 5, sy, 3, 2);

      ctx.fillStyle = '#2a2e2c';
      ctx.fillRect(hx + 13, ty, bw - 13, bh);
      ctx.fillStyle = '#383d3a';
      for (let gx = hx + 16; gx < hx + bw - 1; gx += 4) ctx.fillRect(gx, ty + 1, 1, bh - 2);
      for (let gy = ty + 4; gy < ty + bh - 1; gy += 4) ctx.fillRect(hx + 13, gy, bw - 14, 1);
      for (let gy = ty + 5; gy < ty + bh - 4; gy += 4) {
        for (let gx = hx + 17; gx < hx + bw - 4; gx += 8) {
          const h = mu.hash2D(gx * 7, gy * 11);
          if (h > 0.72) {
            ctx.fillStyle = '#f2d99b';
            ctx.fillRect(gx, gy, 3, 2);
          } else if (h > 0.56) {
            ctx.fillStyle = '#63706b';
            ctx.fillRect(gx, gy, 3, 2);
          }
        }
      }
      ctx.fillStyle = '#d4cab6';
      ctx.fillRect(hx, ty, bw, 1);

      ctx.fillStyle = '#141717';
      ctx.fillRect(hx + 34, ty - 11, 28, 11);
      ctx.fillStyle = '#262b2b';
      ctx.fillRect(hx + 35, ty - 10, 26, 9);
      ctx.fillStyle = '#d9ccb4';
      for (let rx = hx + 37; rx < hx + 59; rx += 3) ctx.fillRect(rx, ty - 7, 2, 2);
    }
  }

  function drawMyeongdongStructures(ctx, p, du, arch, terrain, foliage) {
    // 1. Distant Jung-gu / Euljiro Cityscape Silhouette
    arch.drawDistantSkyline(ctx, {
      x0: 1016, x1: 1280, step: 11, baseY: 260,
      minH: 16, maxH: 50, seed: 307,
      shadeCol: '#8b9188', litCol: '#aeb3a6', windowCol: '#f2d99b', windowProb: 0.45
    });

    // 2. 3x-Detailed Gothic Myeong-dong Cathedral Hill (명동성당 언덕)
    ctx.fillStyle = '#2d4522';
    du.fillPixelEllipse(ctx, 1198, 294, 78, 24);
    ctx.fillStyle = '#47632e';
    du.fillPixelEllipse(ctx, 1198, 290, 68, 18);
    {
      const mx = 1152, my = 290;

      ctx.fillStyle = p.outline;
      ctx.fillRect(mx - 2, my - 5, 86, 8);
      ctx.fillStyle = '#b8aa96';
      ctx.fillRect(mx, my - 4, 82, 5);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(mx + 30, my - 4, 22, 2);
      ctx.fillRect(mx + 28, my - 1, 26, 2);
      ctx.fillRect(mx + 26, my + 2, 30, 2);

      ctx.fillStyle = p.outline;
      ctx.fillRect(mx, my - 48, 82, 44);
      du.fillPoly(ctx, [[mx - 2, my - 46], [mx + 41, my - 68], [mx + 84, my - 46]]);
      ctx.fillStyle = '#32454c';
      du.fillPoly(ctx, [[mx, my - 46], [mx + 41, my - 66], [mx + 82, my - 46]]);
      ctx.fillStyle = '#4f6a73';
      du.fillPoly(ctx, [[mx + 4, my - 46], [mx + 41, my - 64], [mx + 41, my - 46]]);
      ctx.fillStyle = '#d4c6ae';
      ctx.fillRect(mx, my - 46, 82, 2);

      ctx.fillStyle = '#994c3b';
      ctx.fillRect(mx + 2, my - 44, 66, 40);
      ctx.fillStyle = '#6b3326';
      ctx.fillRect(mx + 68, my - 44, 12, 40);
      ctx.fillStyle = 'rgba(56, 24, 16, 0.28)';
      for (let by = my - 40; by < my - 6; by += 4) ctx.fillRect(mx + 2, by, 78, 1);

      const buttresses = [mx + 2, mx + 22, mx + 54, mx + 74];
      for (let i = 0; i < buttresses.length; i++) {
        const bx = buttresses[i];
        ctx.fillStyle = p.outline;
        ctx.fillRect(bx, my - 52, 6, 48);
        ctx.fillStyle = '#ad5845';
        ctx.fillRect(bx + 1, my - 48, 4, 44);
        ctx.fillStyle = '#d6c8b2';
        ctx.fillRect(bx + 1, my - 51, 4, 3);
        ctx.fillRect(bx + 1, my - 32, 4, 2);
        ctx.fillRect(bx + 1, my - 18, 4, 2);
      }

      const portals = [
        { px: mx + 10, pw: 10, ph: 16 },
        { px: mx + 33, pw: 16, ph: 21 },
        { px: mx + 62, pw: 10, ph: 16 }
      ];
      for (let i = 0; i < portals.length; i++) {
        const pt = portals[i];
        ctx.fillStyle = '#d6c7b0';
        ctx.fillRect(pt.px - 1, my - pt.ph - 4, pt.pw + 2, pt.ph);
        ctx.fillRect(pt.px + 2, my - pt.ph - 6, pt.pw - 4, 3);
        ctx.fillStyle = '#291c15';
        ctx.fillRect(pt.px + 1, my - pt.ph - 2, pt.pw - 2, pt.ph - 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(pt.px + 3, my - pt.ph + 2, pt.pw - 6, pt.ph - 6);
      }

      const lancets = [mx + 12, mx + 63];
      for (let i = 0; i < lancets.length; i++) {
        ctx.fillStyle = '#d6c7b0';
        ctx.fillRect(lancets[i] - 1, my - 39, 8, 13);
        ctx.fillStyle = '#3b5963';
        ctx.fillRect(lancets[i], my - 38, 6, 11);
        ctx.fillStyle = '#ffdf8c';
        ctx.fillRect(lancets[i] + 1, my - 36, 4, 7);
      }

      // Stained-glass rose window
      ctx.fillStyle = '#d9cbb3';
      du.fillPixelDisc(ctx, mx + 41, my - 36, 8);
      ctx.fillStyle = '#26343b';
      du.fillPixelDisc(ctx, mx + 41, my - 36, 6);
      ctx.fillStyle = '#e86858'; ctx.fillRect(mx + 39, my - 40, 4, 2);
      ctx.fillStyle = '#6ed4cf'; ctx.fillRect(mx + 37, my - 37, 2, 4);
      ctx.fillStyle = '#6ed4cf'; ctx.fillRect(mx + 43, my - 37, 2, 4);
      ctx.fillStyle = '#ffe27a'; ctx.fillRect(mx + 39, my - 38, 4, 4);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(mx + 40, my - 37, 2, 2);

      // Tall Gothic belfry bell tower + spire + golden cross
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx + 29, my - 98, 24, 52);
      du.fillPoly(ctx, [[mx + 29, my - 96], [mx + 41, my - 134], [mx + 53, my - 96]]);
      ctx.fillStyle = '#a35240';
      ctx.fillRect(mx + 31, my - 96, 16, 48);
      ctx.fillStyle = '#73372a';
      ctx.fillRect(mx + 47, my - 96, 4, 48);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(mx + 30, my - 96, 22, 3);
      ctx.fillRect(mx + 30, my - 72, 22, 2);
      ctx.fillStyle = '#1f1814';
      ctx.fillRect(mx + 34, my - 90, 5, 14);
      ctx.fillRect(mx + 43, my - 90, 5, 14);
      ctx.fillStyle = '#f2c872';
      ctx.fillRect(mx + 35, my - 88, 3, 10);
      ctx.fillRect(mx + 44, my - 88, 3, 10);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(mx + 29, my - 105, 3, 9);
      ctx.fillRect(mx + 50, my - 105, 3, 9);
      ctx.fillStyle = '#384e57';
      du.fillPoly(ctx, [[mx + 31, my - 96], [mx + 41, my - 130], [mx + 51, my - 96]]);
      ctx.fillStyle = '#5c7c85';
      du.fillPoly(ctx, [[mx + 32, my - 96], [mx + 41, my - 128], [mx + 41, my - 96]]);
      ctx.fillStyle = '#ffe07d';
      ctx.fillRect(mx + 40, my - 142, 2, 12);
      ctx.fillRect(mx + 36, my - 138, 10, 2);

      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(mx + 18, my - 8, 3, 3);
      ctx.fillRect(mx + 60, my - 8, 3, 3);
    }

    foliage.drawBroadleaf(ctx, 1140, 286, 12, 71, p, 'auto');
    foliage.drawBroadleaf(ctx, 1244, 288, 13, 83, p, 'auto');

    // 3. Back Row of Myeong-dong Flagship Stores
    arch.drawCommercialBuilding(ctx, { x: 1132, baseY: 366, w: 46, h: 58, wall: '#a6624c', shade: '#6b3e30', roof: '#38464d', sign1: '#70d4ce', sign2: '#ffe07d', isGlass: false, outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1182, baseY: 364, w: 50, h: 56, wall: '#d1c2aa', shade: '#8f8372', roof: '#495259', sign1: '#f5b856', sign2: '#f0829d', isGlass: true,  outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1236, baseY: 368, w: 44, h: 62, wall: '#8c5646', shade: '#59362c', roof: '#3b4a52', sign1: '#7ad68e', sign2: null,      isGlass: false, outline: p.outline });

    // 4. Upper Myeong-dong Pedestrian Street (명동 1번가)
    ctx.fillStyle = '#8c7e6c';
    ctx.fillRect(1124, 366, 156, 42);
    ctx.fillStyle = '#a3947f';
    ctx.fillRect(1128, 370, 152, 32);
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1134, 373, 142, 1);
    ctx.fillStyle = '#ffe599';
    for (let lx = 1138; lx < 1274; lx += 10) ctx.fillRect(lx, 374, 3, 2);

    // 5. Mid Row of Myeong-dong Boutiques
    arch.drawCommercialBuilding(ctx, { x: 1142, baseY: 466, w: 44, h: 48, wall: '#536b70', shade: '#35464a', roof: '#2a363b', sign1: '#82d9d4', sign2: '#f28c78', isGlass: true,  outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1190, baseY: 464, w: 48, h: 56, wall: '#c98856', shade: '#8a5936', roof: '#4a413b', sign1: '#ffe07d', sign2: '#e87898', isGlass: false, outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1242, baseY: 468, w: 40, h: 52, wall: '#c7b8a1', shade: '#857b6c', roof: '#3d4c52', sign1: '#7ad68e', sign2: null,      isGlass: true,  outline: p.outline });

    // 6. Main Street-Food Avenue (명동 먹자골목)
    ctx.fillStyle = '#7d7162';
    ctx.fillRect(1124, 466, 156, 84);
    ctx.fillStyle = '#9e8f7b';
    ctx.fillRect(1128, 472, 152, 70);
    ctx.fillStyle = '#827464';
    for (let gx = 1144; gx < 1280; gx += 22) ctx.fillRect(gx, 472, 1, 70);
    for (let gy = 486; gy < 542; gy += 16) ctx.fillRect(1128, gy, 152, 1);

    // Downhill stone walkway connecting Namsan's eastern slope into Myeong-dong
    terrain.drawParapetStairs(ctx, 1072, 514, 1132, 526, 20, 7, p);

    // 5 Glowing Striped Myeong-dong Street-Food Stalls (포장마차)
    const stallCols = ['#d96452', '#e8b84c', '#5ca8a4', '#d97892', '#82a858'];
    for (let i = 0; i < 5; i++) {
      arch.drawStreetStall(ctx, 1132 + i * 30, 474 + (i % 2) * 3, {
        w: 22, h: 18, outline: p.outline, awningCol: stallCols[i % stallCols.length]
      });
    }
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1130, 502, 146, 1);
    ctx.fillStyle = '#ffe599';
    for (let lx = 1134; lx < 1274; lx += 9) ctx.fillRect(lx, 503, 3, 2);

    // 7. Foreground Row of Myeong-dong Corner Shops
    arch.drawCommercialBuilding(ctx, { x: 1148, baseY: 626, w: 54, h: 60, wall: '#c7b8a1', shade: '#857a6b', roof: '#45545c', sign1: '#e87068', sign2: '#ffe38a', isGlass: true,  outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1206, baseY: 624, w: 48, h: 54, wall: '#5a7378', shade: '#384a4f', roof: '#2b383c', sign1: '#82d9d4', sign2: '#f28c78', isGlass: true,  outline: p.outline });
    arch.drawCommercialBuilding(ctx, { x: 1258, baseY: 628, w: 24, h: 50, wall: '#b58454', shade: '#785535', roof: '#4a3d33', sign1: '#ffe07d', sign2: null,      isGlass: false, outline: p.outline });

    // 8. Foreground Myeong-dong Station Entrance Boulevard & Exit 3 Canopy
    ctx.fillStyle = '#73685c';
    ctx.fillRect(1108, 626, 172, 94);
    ctx.fillStyle = '#998b78';
    ctx.fillRect(1114, 632, 166, 48);
    ctx.fillStyle = '#474845';
    ctx.fillRect(1110, 682, 170, 38);
    ctx.fillStyle = '#dfb863';
    for (let dx = 1118; dx < 1274; dx += 18) ctx.fillRect(dx, 700, 9, 2);

    ctx.fillStyle = p.outline;
    ctx.fillRect(1148, 646, 36, 18);
    ctx.fillStyle = '#3b6a70';
    ctx.fillRect(1150, 648, 32, 7);
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1152, 656, 28, 7);
    ctx.fillStyle = '#70d4ce';
    ctx.fillRect(1152, 650, 28, 3);
  }

  function drawFullNSeoulTower(ctx, p, du) {
    const cx = 916;

    // 1. Grand Isometric Granite & Glass Podium
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[812, 260], [916, 212], [1020, 260], [1020, 316], [916, 360], [812, 314]]);
    ctx.fillStyle = '#a89c8a';
    du.fillPoly(ctx, [[816, 262], [916, 306], [916, 354], [816, 310]]);
    ctx.fillStyle = '#7d7466';
    du.fillPoly(ctx, [[916, 306], [1016, 262], [1016, 312], [916, 354]]);

    ctx.strokeStyle = '#dfd2bc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(816, 264); ctx.lineTo(916, 308); ctx.lineTo(1016, 264);
    ctx.stroke();

    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      const lx = Math.round(816 + 100 * t);
      const ly = Math.round(262 + 44 * t);
      ctx.fillStyle = '#8a7f6f';
      ctx.fillRect(lx, ly, 3, 44);
      const rx = Math.round(916 + 100 * t);
      const ry = Math.round(306 - 44 * t);
      ctx.fillStyle = '#635c50';
      ctx.fillRect(rx, ry, 3, 44);
    }

    // Stepped rooftop garden deck
    ctx.fillStyle = '#4e6931';
    du.fillPoly(ctx, [[818, 260], [916, 216], [1014, 260], [916, 304]]);
    ctx.fillStyle = '#738c46';
    du.fillPoly(ctx, [[834, 260], [916, 224], [998, 260], [916, 296]]);
    ctx.fillStyle = '#2d4521';
    ctx.fillRect(838, 256, 12, 5);
    ctx.fillRect(982, 256, 12, 5);
    ctx.fillStyle = '#dfd0b8';
    for (let rx = 824; rx < 914; rx += 10) {
      const ry = Math.round(260 + (rx - 818) * 0.44);
      ctx.fillRect(rx, ry - 2, 2, 3);
    }

    // Multi-pane glass lobby vestibules
    const drawLobbyGlass = (gx, gy, gw, gh) => {
      ctx.fillStyle = p.outline;
      ctx.fillRect(gx - 2, gy - 3, gw + 4, gh + 5);
      ctx.fillStyle = '#45585e';
      ctx.fillRect(gx - 3, gy - 4, gw + 6, 4);
      ctx.fillStyle = '#85a6ab';
      ctx.fillRect(gx - 2, gy - 3, gw + 4, 1);
      ctx.fillStyle = p.towerGlass;
      ctx.fillRect(gx, gy, gw, gh);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(gx + 2, gy + 7, gw - 4, gh - 8);
      ctx.fillStyle = '#fff5d1';
      ctx.fillRect(gx + 4, gy + 11, gw - 8, 5);
      ctx.fillStyle = '#2a3d42';
      for (let mx = gx + 6; mx < gx + gw - 2; mx += 7) ctx.fillRect(mx, gy, 2, gh);
      ctx.fillStyle = p.towerGlassLight;
      for (let mx = gx + 2; mx < gx + gw - 3; mx += 7) ctx.fillRect(mx, gy + 1, 2, 5);
    };
    drawLobbyGlass(834, 290, 44, 24);
    drawLobbyGlass(954, 290, 44, 24);

    // Glowing 'N' emblem plaque
    ctx.fillStyle = p.outline; ctx.fillRect(909, 310, 14, 14);
    ctx.fillStyle = '#c95240'; ctx.fillRect(910, 311, 12, 12);
    ctx.fillStyle = '#fff3d1';
    ctx.fillRect(912, 313, 2, 8); ctx.fillRect(918, 313, 2, 8);
    ctx.fillRect(914, 315, 2, 2); ctx.fillRect(916, 317, 2, 2);

    // 2. Curved Elliptical Lower Observatory Drum
    ctx.fillStyle = p.outline;
    du.fillPixelEllipse(ctx, cx, 256, 64, 21);
    ctx.fillRect(cx - 64, 226, 128, 30);
    du.fillPixelEllipse(ctx, cx, 226, 64, 19);

    ctx.fillStyle = p.towerGlass;
    ctx.fillRect(cx - 62, 230, 124, 24);
    du.fillPixelEllipse(ctx, cx, 254, 62, 19);
    ctx.fillStyle = '#f2d594';
    ctx.fillRect(cx - 58, 244, 116, 8);
    for (let gx = cx - 56; gx <= cx + 54; gx += 6) {
      ctx.fillStyle = '#2c474f';
      ctx.fillRect(gx, 231, 2, 26);
      ctx.fillStyle = p.towerGlassLight;
      ctx.fillRect(gx + 2, 232, 2, 11);
    }
    ctx.fillStyle = '#e6d8c0';
    du.fillPixelEllipse(ctx, cx, 226, 62, 18);
    ctx.fillStyle = p.towerDeck;
    du.fillPixelEllipse(ctx, cx, 226, 58, 15);
    ctx.fillStyle = '#5c3828';
    du.fillPixelEllipse(ctx, cx, 226, 42, 10);
    ctx.fillStyle = '#f2e0c2'; ctx.fillRect(cx - 46, 224, 2, 4); ctx.fillRect(cx + 42, 223, 2, 4);
    ctx.fillStyle = '#d96b57'; ctx.fillRect(cx - 38, 228, 2, 4);

    // 3. Fluted Concrete Tower Shaft
    ctx.fillStyle = p.outline;
    ctx.fillRect(cx - 21, 134, 42, 100);
    ctx.fillStyle = p.towerCream;
    ctx.fillRect(cx - 19, 134, 18, 98);
    ctx.fillStyle = p.towerCreamMid;
    ctx.fillRect(cx - 1, 134, 11, 98);
    ctx.fillStyle = p.towerCreamShade;
    ctx.fillRect(cx + 10, 134, 9, 98);
    ctx.fillStyle = '#fff7e0';
    ctx.fillRect(cx - 18, 134, 3, 98);
    ctx.fillStyle = '#b59f7d';
    ctx.fillRect(cx - 8, 134, 1, 98);
    ctx.fillRect(cx + 4, 134, 1, 98);

    // Dual Elliptical Steel Mid-Shaft Rings
    const drawEllipticalRing = (ry, rx) => {
      ctx.strokeStyle = '#38464a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - rx + 4, ry + 6); ctx.lineTo(cx - 18, ry + 16);
      ctx.moveTo(cx + rx - 4, ry + 6); ctx.lineTo(cx + 18, ry + 16);
      ctx.stroke();

      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, ry + 5, rx + 2, 10);
      ctx.fillRect(cx - rx - 2, ry, (rx + 2) * 2, 6);
      du.fillPixelEllipse(ctx, cx, ry, rx + 2, 9);
      ctx.fillStyle = '#576669';
      du.fillPixelEllipse(ctx, cx, ry + 4, rx, 8);
      ctx.fillStyle = '#9aaab0';
      du.fillPixelEllipse(ctx, cx, ry, rx, 7);
      for (let sx = cx - rx + 6; sx < cx + rx - 4; sx += 6) {
        ctx.fillStyle = (sx % 12 === 0) ? '#ffe294' : '#c8e3e3';
        ctx.fillRect(sx, ry + 2, 3, 3);
      }
    };
    drawEllipticalRing(196, 33);
    drawEllipticalRing(170, 31);

    // 4. 3-Tier Circular Upper Observatory Pod
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[cx - 24, 142], [cx - 46, 122], [cx + 46, 122], [cx + 24, 142]]);
    ctx.fillStyle = '#8b999c';
    du.fillPoly(ctx, [[cx - 21, 140], [cx - 42, 122], [cx + 42, 122], [cx + 21, 140]]);
    ctx.strokeStyle = '#3b4a4f';
    ctx.lineWidth = 1;
    for (let tx = -30; tx <= 30; tx += 10) {
      ctx.beginPath();
      ctx.moveTo(cx + tx, 123);
      ctx.lineTo(cx + Math.round(tx * 0.55), 139);
      ctx.stroke();
    }

    ctx.fillStyle = p.outline;
    du.fillPixelEllipse(ctx, cx, 122, 48, 13);
    ctx.fillRect(cx - 48, 94, 96, 28);
    du.fillPixelEllipse(ctx, cx, 94, 48, 12);

    ctx.fillStyle = '#2d4852';
    ctx.fillRect(cx - 46, 96, 92, 26);
    du.fillPixelEllipse(ctx, cx, 121, 46, 11);
    for (let wx = cx - 42; wx <= cx + 38; wx += 5) {
      ctx.fillStyle = '#ffe296'; ctx.fillRect(wx, 99, 3, 5);
      ctx.fillStyle = '#92c4c7'; ctx.fillRect(wx, 107, 3, 6);
      ctx.fillStyle = '#f5c77e'; ctx.fillRect(wx, 116, 3, 5);
    }
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(cx - 46, 105, 92, 2);
    ctx.fillRect(cx - 46, 114, 92, 2);
    ctx.fillStyle = '#d4cab6';
    du.fillPixelEllipse(ctx, cx, 94, 46, 10);
    ctx.fillStyle = '#738285';
    du.fillPixelEllipse(ctx, cx, 90, 32, 7);
    ctx.fillStyle = '#e8dfd1';
    ctx.fillRect(cx - 26, 86, 5, 4);
    ctx.fillRect(cx + 22, 86, 5, 4);

    // 5. Red-and-White Lattice Broadcast Spire Antenna
    ctx.fillStyle = p.outline;
    ctx.fillRect(cx - 6, 44, 12, 46);
    ctx.fillRect(cx - 3, 12, 6, 36);
    for (let sy = 16; sy < 86; sy += 9) {
      ctx.fillStyle = ((sy / 9) % 2 === 0) ? '#cc4d3d' : '#f7edd9';
      const sw = sy < 44 ? 4 : 8;
      ctx.fillRect(cx - Math.floor(sw / 2), sy, sw, 6);
    }
    ctx.fillStyle = '#d4cab6';
    ctx.fillRect(cx - 10, 56, 20, 2);
    ctx.fillRect(cx - 8, 36, 16, 2);
  }

  function drawRiversideParksAndFestival(ctx) {
    // North-bank riverside park trees, picnic mats & waterfront streetlamps
    const nbCols = ['#e37a64', '#f2cf72', '#70bfb8', '#e08ca6', '#9bc269'];
    for (let nx = 14; nx < 780; nx += 26) {
      ctx.fillStyle = '#2d4522';
      ctx.fillRect(nx, 230, 5, 5);
      ctx.fillStyle = '#688542';
      ctx.fillRect(nx + 1, 229, 3, 3);
      if ((nx / 26) % 2 === 0) {
        ctx.fillStyle = nbCols[(nx / 26) % nbCols.length];
        ctx.fillRect(nx + 10, 233, 6, 3);
      } else {
        ctx.fillStyle = '#2b2420';
        ctx.fillRect(nx + 12, 231, 1, 6);
        ctx.fillStyle = '#ffe599';
        ctx.fillRect(nx + 11, 230, 3, 2);
      }
    }

    // South-bank Hangang Park picnic tents & mats
    const tentCols = ['#d97860', '#e8c468', '#6cb0ad', '#d4829c', '#8eb56c'];
    for (let px = 18; px < 570; px += 46) {
      ctx.fillStyle = tentCols[(px / 46) % tentCols.length];
      ctx.fillRect(px, 356, 7, 3);
      ctx.fillStyle = '#3b322b';
      ctx.fillRect(px + 10, 352, 8, 5);
      ctx.fillStyle = tentCols[((px / 46) + 2) % tentCols.length];
      ctx.fillRect(px + 11, 353, 6, 4);
    }

    // Mini Hangang riverside basketball court
    ctx.fillStyle = '#476b63';
    ctx.fillRect(184, 352, 28, 8);
    ctx.fillStyle = '#d9ccb4';
    ctx.fillRect(184, 352, 28, 1);
    ctx.fillRect(184, 359, 28, 1);
    ctx.fillRect(198, 352, 1, 8);

    // Banpo Hangang Moonlight Festival & Bamdokkaebi Night Market
    ctx.fillStyle = '#b8a890';
    ctx.fillRect(326, 348, 236, 12);
    ctx.fillStyle = '#8f7d68';
    ctx.fillRect(326, 358, 236, 2);

    const trucks = [
      { x: 332, col: '#d9735d', awning: '#fae2a8' },
      { x: 362, col: '#69a8a6', awning: '#f5e4c3' },
      { x: 392, col: '#e0a64f', awning: '#fff0cc' },
      { x: 422, col: '#8fa85b', awning: '#f5e4c3' }
    ];
    for (let i = 0; i < trucks.length; i++) {
      const tr = trucks[i];
      ctx.fillStyle = '#1c1512';
      ctx.fillRect(tr.x, 344, 22, 12);
      ctx.fillStyle = tr.col;
      ctx.fillRect(tr.x + 1, 345, 16, 9);
      ctx.fillStyle = '#d4c9b8';
      ctx.fillRect(tr.x + 17, 347, 4, 7);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(tr.x + 3, 348, 10, 4);
      ctx.fillStyle = tr.awning;
      ctx.fillRect(tr.x + 2, 346, 12, 2);
    }

    // Waterfront festival concert stage
    ctx.fillStyle = '#1c1512';
    ctx.fillRect(464, 340, 48, 17);
    ctx.fillStyle = '#33464f';
    ctx.fillRect(466, 342, 44, 12);
    ctx.fillStyle = '#5c4b3c';
    ctx.fillRect(466, 352, 44, 4);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(470, 343, 36, 2);
    ctx.fillStyle = '#f29e74';
    ctx.fillRect(478, 346, 20, 5);

    // Colorful festival pennant garland
    const flagCols = ['#e67863', '#f5cf6e', '#74bfb8', '#e38ca8', '#9bc269'];
    ctx.fillStyle = '#29211b';
    ctx.fillRect(326, 339, 236, 1);
    for (let fx = 330; fx < 558; fx += 8) {
      ctx.fillStyle = flagCols[(fx / 8) % flagCols.length];
      ctx.fillRect(fx, 340, 4, 3);
    }

    // Miniature festival crowd dots along waterfront & walkways
    const crowdCols = ['#f2dfc0', '#d9735d', '#6fb0ad', '#e8c468', '#c7859a', '#8eb56c'];
    const crowdPts = [
      [340, 356], [348, 357], [366, 356], [375, 357], [396, 356], [405, 357], [428, 356], [436, 357],
      [470, 357], [478, 358], [486, 357], [494, 358], [502, 357], [512, 356], [524, 355], [536, 354],
      [394, 330], [404, 322], [444, 316], [458, 315], [504, 318], [518, 322]
    ];
    for (let i = 0; i < crowdPts.length; i++) {
      const [cx, cy] = crowdPts[i];
      ctx.fillStyle = '#1a1410';
      ctx.fillRect(cx, cy - 3, 3, 4);
      ctx.fillStyle = crowdCols[i % crowdCols.length];
      ctx.fillRect(cx + 1, cy - 2, 1, 2);
    }

    // South-bank riverside trees
    for (let tx = 8; tx < 610; tx += 28) {
      ctx.fillStyle = '#384f29';
      ctx.fillRect(tx, 350, 5, 5);
      ctx.fillStyle = '#6c8747';
      ctx.fillRect(tx + 1, 349, 3, 3);
    }
  }

  // --------------------------------------------------------------------------
  // 3-Pass SceneComposer Registration (?city=seoul&dev=1&maxPass=1|2|3)
  // --------------------------------------------------------------------------
  PixelCity.SceneComposer.defineBackdrop('seoul', function (composer, cfg, kits) {
    // ========================================================================
    // PASS 1: Layout, Horizon, Water, Slopes, Roads & Plaza Silhouette Blocking
    // ========================================================================
    composer.pass(1, 'layout-and-masks', function (ctx, mask, config, k) {
      const W = config.width;
      const H = config.height;
      const p = config.palette;
      const du = k.DrawUtils;
      const sky = k.SkyWaterKit;
      const terrain = k.TerrainKit;

      // 1. Multi-band sunset sky + Bayer dithering + elliptical sunset glow + cumulus clouds
      sky.drawSkyBands(ctx, W, [
        { y: 0,   h: 44, col: p.skyTop },
        { y: 44,  h: 46, col: p.skyUpper },
        { y: 90,  h: 48, col: p.skyMid },
        { y: 138, h: 98, col: p.skyLow }
      ], [
        { y: 38,  h: 12, col: p.skyUpper, threshold: 0.62 },
        { y: 84,  h: 12, col: p.skyMid,   threshold: 0.62 },
        { y: 132, h: 12, col: p.skyLow,   threshold: 0.62 }
      ]);

      sky.drawCelestialGlow(ctx, 290, 176, [
        { rx: 240, ry: 74, col: '#ffecbc', alpha: 0.14 },
        { rx: 165, ry: 52, col: '#fff2cc', alpha: 0.18 },
        { rx: 95,  ry: 32, col: '#fff8de', alpha: 0.24 }
      ]);

      sky.drawClouds(ctx, CLOUDS, p);

      // 2. Three-layer Bukhansan mountain horizon (filled cleanly down to y=268 so zero black gap appears behind skyline)
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: 1280, baseY: 192, amp: 28, col: p.farMountain, freq: 0.0085, bottomY: 268 },
        { x0: 140, x1: 1280, baseY: 204, amp: 16, col: p.warmHill,    freq: 0.0120, bottomY: 268 },
        { x0: 0,   x1: 1280, baseY: 216, amp: 14, col: p.midMountain, freq: 0.0105, bottomY: 268 }
      ]);

      // 3. Han River water bands, wave ripples, North-bank embankment & Bamseom islet
      sky.drawWaterBody(ctx, [
        { x: 0, y: 238, w: 860, h: 12, col: p.riverDeep },
        { x: 0, y: 250, w: 845, h: 22, col: p.riverDark },
        { x: 0, y: 272, w: 820, h: 40, col: p.riverMid },
        { x: 0, y: 312, w: 770, h: 44, col: p.riverLight }
      ], {
        count: 230, x0: 0, width: 760, y0: 244, height: 106,
        sparkleMinX: 215, sparkleMaxX: 365,
        sparkleCol: p.riverSparkle, darkCol: '#48767a', lightCol: '#a3d4cf'
      });

      sky.drawWaterfrontEmbankment(ctx, 0, 226, 816, [
        { h: 2, col: '#4e504c' },
        { h: 1, col: '#8a8578' },
        { h: 2, col: '#4e504c' },
        { h: 5, col: '#556e3f' },
        { h: 4, col: '#c4b59d' },
        { h: 3, col: '#7d786c' }
      ]);

      // Bamseom green river islet
      ctx.fillStyle = '#3b5436'; ctx.fillRect(68, 290, 68, 12);
      ctx.fillStyle = '#557042'; ctx.fillRect(76, 286, 52, 9);
      ctx.fillStyle = '#758f4e'; ctx.fillRect(86, 283, 30, 5);
      ctx.fillStyle = '#406a6e'; ctx.fillRect(70, 302, 64, 3);

      // 4. South-bank urban ground, Olympic-daero & Itaewon/Haebangchon hillside terrain
      ctx.fillStyle = '#8c8a7d'; ctx.fillRect(0, 352, 680, 126);
      ctx.fillStyle = '#5c7344'; ctx.fillRect(0, 352, 650, 10);
      ctx.fillStyle = '#5c5b55'; ctx.fillRect(0, 360, 620, 8);
      ctx.fillStyle = '#8a8578'; ctx.fillRect(0, 363, 610, 1);
      ctx.fillStyle = '#737468'; ctx.fillRect(0, 368, 630, 110);
      ctx.fillStyle = '#6c685d'; ctx.fillRect(0, 368, 360, 74);
      ctx.fillStyle = '#5c584e'; ctx.fillRect(0, 424, 310, 88);

      // Itaewon-ro main evening avenue
      ctx.fillStyle = '#474642';
      ctx.fillRect(0, 412, 336, 12);
      ctx.fillStyle = '#d4c6ab';
      for (let dx = 6; dx < 326; dx += 18) ctx.fillRect(dx, 417, 8, 1);

      // 5. Namsan Mountain forest base silhouette & sunlit olive meadow contours
      ctx.fillStyle = p.forestDeep;
      du.fillPoly(ctx, [
        [0, 442], [310, 452], [590, 326], [860, 214],
        [1062, 268], [1118, 412], [1096, 720], [0, H]
      ]);
      ctx.fillStyle = '#4a612d';
      du.fillPoly(ctx, [[150, 720], [290, 492], [540, 368], [740, 590], [580, 720]]);
      ctx.fillStyle = '#627a39';
      du.fillPoly(ctx, [[340, 620], [512, 456], [628, 580], [486, 720]]);

      // Myeong-dong valley urban base & Namsan eastern downhill green slope + stone wall
      // Overlap cleanly behind Namsan's eastern ridge (x: 1030..1280, y: 260..720) so ZERO black void gap can appear
      ctx.fillStyle = '#69655c';
      du.fillPoly(ctx, [[1030, 260], [1280, 260], [1280, 720], [1060, 720]]);
      ctx.fillStyle = '#2d4521';
      du.fillPoly(ctx, [[994, 248], [1118, 268], [1128, 496], [1112, 720], [1018, 720], [1044, 480]]);
      ctx.fillStyle = '#47612d';
      du.fillPoly(ctx, [[1020, 280], [1108, 304], [1114, 492], [1096, 650], [1042, 650], [1060, 480]]);
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [[1112, 344], [1124, 344], [1132, 494], [1116, 686], [1104, 686], [1120, 494]]);
      ctx.fillStyle = '#8f7d69';
      du.fillPoly(ctx, [[1114, 346], [1122, 346], [1130, 494], [1114, 684], [1106, 684], [1122, 494]]);

      // 6. Mountain Bus Loop Road, Winding Dirt Trails & Sowol-ro Scenic Road
      terrain.drawRoadPath(ctx, BUS_LOOP_PTS, {
        outline: p.outline, outlineWidth: 36,
        curbWidth: 32, curbCol: '#918270',
        asphaltWidth: 26, asphaltCol: '#434542',
        innerWidth: 22, innerCol: '#525450',
        centerDashCol: '#dfb863', dashLen: 6, gapLen: 5
      });

      const prevCap = ctx.lineCap;
      const prevJoin = ctx.lineJoin;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      du.drawStrokePath(ctx, [[16, 668], [96, 642], [126, 600]], 20, p.dirtShadow);
      du.drawStrokePath(ctx, [[16, 668], [96, 642], [126, 600]], 12, p.dirtMain);

      const leftTrail = [[224, 720], [286, 632], [268, 540], [306, 468], [364, 412], [438, 470]];
      du.drawStrokePath(ctx, leftTrail, 44, p.dirtShadow);
      du.drawStrokePath(ctx, leftTrail, 34, p.dirtMain);
      du.drawStrokePath(ctx, leftTrail, 18, p.dirtLight);

      du.drawStrokePath(ctx, [[262, 648], [192, 644], [122, 644]], 30, p.dirtShadow);
      du.drawStrokePath(ctx, [[262, 648], [192, 644], [122, 644]], 22, p.dirtMain);
      ctx.fillStyle = p.dirtShadow; du.fillPixelEllipse(ctx, 148, 644, 58, 30);
      ctx.fillStyle = p.dirtMain;   du.fillPixelEllipse(ctx, 148, 644, 52, 25);
      ctx.fillStyle = p.dirtLight;  du.fillPixelEllipse(ctx, 148, 644, 38, 17);
      ctx.lineCap = prevCap;
      ctx.lineJoin = prevJoin;

      // Haebangchon neighborhood hillside pad (beneath Sowol-ro curve)
      ctx.fillStyle = '#5c564c';
      du.fillPoly(ctx, [[0, 424], [292, 424], [250, 492], [202, 522], [134, 532], [0, 516]]);

      terrain.drawRoadPath(ctx, SOWOL_ROAD_PTS, {
        outline: p.outline, outlineWidth: 24,
        curbWidth: 20, curbCol: '#8a7a68',
        asphaltWidth: 16, asphaltCol: '#4c4d4a',
        innerWidth: 12, innerCol: '#5c5d59',
        centerDashCol: '#e0c68b', dashLen: 5, gapLen: 5
      });

      // 7. Base Summit Plaza & Retaining Wall Silhouette (for Pass 1 blocking inspection)
      drawSummitRetainingWalls(ctx, p, du);
      ctx.fillStyle = p.plazaTileA;
      du.fillPoly(ctx, PLAZA_POLY);
    });

    // ========================================================================
    // PASS 2: Landmarks, Districts, Bridges, Cliffs, Walls, Tower & Forests
    // ========================================================================
    composer.pass(2, 'structures-and-foliage', function (ctx, mask, config, k) {
      const p = config.palette;
      const mu = k.MathUtils;
      const du = k.DrawUtils;
      const arch = k.ArchKit;
      const terrain = k.TerrainKit;
      const foliage = k.FoliageKit;

      // 1. North-bank skyline, Lotte World Tower, Golden 63 Building & Parc1
      drawNorthBankLandmarks(ctx, arch);

      // 2. Three Han River Bridges (West girder, Central Banpo Truss, East girder clipped north of Namsan)
      const bridgePalette = {
        deckCol: p.bridge, shadowCol: p.bridgeShadow,
        highlightCol: '#ebe2d3', trussCol: '#69645c', pierLightCol: '#a89c8a'
      };
      arch.drawBridge(ctx, Object.assign({ x1: 148, y1: 238, x2: 94,  y2: 356, w: 8,  piers: 7, style: 'girder' }, bridgePalette));
      arch.drawBridge(ctx, Object.assign({ x1: 356, y1: 238, x2: 296, y2: 356, w: 12, piers: 7, style: 'truss'  }, bridgePalette));
      du.clipPoly(ctx, NORTH_OF_NAMSAN_CLIP, function () {
        arch.drawBridge(ctx, Object.assign({ x1: 636, y1: 238, x2: 742, y2: 336, w: 9, piers: 7, style: 'girder' }, bridgePalette));
      });

      // 3. Sebitseom Floating Island Complex
      drawSebitseomComplex(ctx, p, du);

      // 4. Itaewon Boutique Street & Seoul Central Mosque
      drawItaewonAndMosque(ctx, p, du);

      // 5. Haebangchon Villas, Shinheung Market & Grand Hyatt Seoul
      drawHaebangchonAndHyatt(ctx, p, mu, du, arch, terrain);

      // 6. Myeong-dong Cathedral, Commercial Streets, Stalls & Subway Canopy
      drawMyeongdongStructures(ctx, p, du, arch, terrain, foliage);

      // 7. Open-Slope Grass Tufts, Mossy Boulders (RegionMask-guarded) & Trail Pebbles
      // Drawn BEFORE cliffs, fortress wall, stairs & foreground forests so they never overlap!
      terrain.scatterGroundDetails(
        ctx,
        { x: 200, y: 445, w: 480, h: 260 },
        140,
        { outline: p.outline, blockedTags: ['water', 'plaza', 'road', 'building'] },
        mask
      );
      for (let i = 0; i < 60; i++) {
        const t = i / 60;
        const px = Math.round(240 + Math.sin(t * 9) * 38 + t * 140);
        const py = Math.round(710 - t * 290);
        ctx.fillStyle = (i % 2 === 0) ? '#d1b58c' : '#6e4a2d';
        ctx.fillRect(px, py, 3, 2);
      }

      // 8. Granite Cliffs & Hanyangdoseong Fortress Wall
      terrain.drawGraniteCliff(ctx, 956, 516, 86, 36, p);
      terrain.drawGraniteCliff(ctx, 738, 608, 108, 38, p);
      terrain.drawFortressWall(ctx, FORTRESS_WALL_PTS, p);

      // 9. Back Forest Canopy (RegionMask guarantees ZERO trees on Han River water!)
      const backForestOpts = { densityScale: 0.96, minRadius: 11, maxRadius: 21, palette: p, blockedTags: ['water'] };
      foliage.scatterCluster(ctx, 418, 358, 175, 48, 30, backForestOpts, mask);
      foliage.scatterCluster(ctx, 565, 322, 165, 62, 34, backForestOpts, mask);
      foliage.scatterCluster(ctx, 705, 258, 118, 56, 24, backForestOpts, mask);
      foliage.scatterCluster(ctx, 976, 250, 88,  72, 18, backForestOpts, mask);

      // 10. Summit Plaza Retaining Walls, Stone Steps Terrace, Parapet Stairs, Bus Stop & Clean Deck Base
      drawBusStopPlatformAndCrosswalk(ctx, p, du);
      drawSummitRetainingWalls(ctx, p, du);
      drawStoneStepsTerrace(ctx, p, du, terrain);
      terrain.drawParapetStairs(ctx, 686, 602, 594, 718, 36, 18, p);
      terrain.drawParapetStairs(ctx, 968, 592, 1062, 718, 46, 18, p);

      ctx.fillStyle = p.plazaTileA;
      du.fillPoly(ctx, PLAZA_POLY);

      // 11. Full Iconic N Seoul Tower
      drawFullNSeoulTower(ctx, p, du);

      // 12. Lush Foreground Pine & Broadleaf Forests Framing Every Slope (above ground details!)
      const fgForestOpts = { densityScale: 0.96, minRadius: 11, maxRadius: 21, palette: p, blockedTags: ['water'] };
      foliage.scatterCluster(ctx, 0,   666, 174, 54,  24, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 4,   622, 74,  44,  10, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 300, 560, 66,  154, 24, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 332, 476, 86,  52,  14, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 434, 646, 76,  74,  18, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 678, 622, 310, 98,  52, fgForestOpts, mask);

      const eastForestOpts = { densityScale: 0.96, minRadius: 11, maxRadius: 21, palette: p, blockedTags: ['water', 'plaza'] };
      foliage.scatterCluster(ctx, 1020, 274, 96, 118, 28, eastForestOpts, mask);
      foliage.scatterCluster(ctx, 1054, 384, 72, 116, 22, eastForestOpts, mask);
      foliage.scatterCluster(ctx, 1042, 526, 78, 148, 26, eastForestOpts, mask);
    });

    // ========================================================================
    // PASS 3: Plaza Paving, Railings, Fixtures, Park Details & Ground Texture
    // ========================================================================
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const p = config.palette;
      const terrain = k.TerrainKit;
      const arch = k.ArchKit;
      const foliage = k.FoliageKit;

      // 1. Clipped Granite Plaza Paving, Isometric Grid, Palgakjeong Medallion & Courtyard Border
      terrain.drawPavedPlaza(ctx, PLAZA_VISIBLE_POLY, {
        baseCol: p.plazaTileA,
        tileB: p.plazaTileB,
        tileC: p.plazaTileC,
        stepX: 22,
        stepY: 16,
        style: 'isometric',
        gridCol: p.plazaGrid,
        gridStep: 20,
        onClipped: function (g) {
          // Inlaid Octagonal Granite Medallion around Palgakjeong Pavilion
          g.strokeStyle = p.plazaAccent;
          g.lineWidth = 3;
          g.beginPath();
          g.ellipse(734, 444, 96, 52, 0, 0, Math.PI * 2);
          g.stroke();
          g.strokeStyle = '#e3d5be';
          g.lineWidth = 1;
          g.beginPath();
          g.ellipse(734, 444, 86, 46, 0, 0, Math.PI * 2);
          g.stroke();

          // Tower courtyard stone framing border
          g.strokeStyle = p.plazaAccent;
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(820, 354);
          g.lineTo(958, 418);
          g.lineTo(1112, 344);
          g.stroke();
        }
      });

      // 2. Plaza Railings + Multi-Colored Love Locks
      const railBase = { outline: p.outline, railing: p.railing, railingDark: p.railingDark };
      terrain.drawRailing(ctx, 420, 468, 738, 294, Object.assign({ withOrnaments: true  }, railBase));
      terrain.drawRailing(ctx, 420, 468, 732, 596, Object.assign({ withOrnaments: true  }, railBase));
      terrain.drawRailing(ctx, 930, 482, 992, 518, Object.assign({ withOrnaments: false }, railBase));
      terrain.drawRailing(ctx, 992, 518, 1066, 494, Object.assign({ withOrnaments: false }, railBase));

      // 3. Isometric Slatted Wooden Plaza Benches
      arch.drawBench(ctx, 496, 432, p.outline);
      arch.drawBench(ctx, 594, 382, p.outline);
      arch.drawBench(ctx, 692, 332, p.outline);

      // 4. Dual Cable Car Steel Cables
      const cars = config.cableCars || [];
      for (let i = 0; i < cars.length; i++) {
        ctx.strokeStyle = p.outline;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cars[i].ax, cars[i].ay);
        ctx.lineTo(cars[i].bx, cars[i].by);
        ctx.stroke();
        ctx.strokeStyle = '#6c7c7e';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cars[i].ax, cars[i].ay - 1);
        ctx.lineTo(cars[i].bx, cars[i].by - 1);
        ctx.stroke();
      }

      // 5. Vintage Plaza Lantern Streetlamp Posts & Fortress Stone Lanterns
      const lamps = config.streetlights || [];
      for (let i = 0; i < lamps.length; i++) {
        arch.drawStreetlampPost(ctx, lamps[i].x, lamps[i].y, {
          style: 'vintage', outline: p.outline, lampGlow: p.lampGlow
        });
      }
      const sls = config.stoneLanterns || [];
      for (let i = 0; i < sls.length; i++) {
        arch.drawStreetlampPost(ctx, sls[i].x, sls[i].y, {
          style: 'stoneLantern', outline: p.outline, lampGlow: p.lampGlow
        });
      }

      // 6. North-bank & South-bank Hangang Park Micro-Details & Moonlight Festival
      drawRiversideParksAndFestival(ctx);

      // 7. Sowol-ro Ginkgo Roadside Trees & Haebangchon Alley Security Lamps
      const ginkgoPts = [[142, 578], [178, 540], [220, 498], [264, 462], [294, 438]];
      for (let i = 0; i < ginkgoPts.length; i++) {
        foliage.drawRoadsideTree(ctx, ginkgoPts[i][0], ginkgoPts[i][1], 7, {
          outline: p.outline,
          midCol: (i % 2 === 0) ? '#8fa349' : '#b8a04b',
          lightCol: '#dec86a',
          seed: i
        });
      }
      const alleyLamps = [[57, 452], [157, 452], [221, 452], [57, 486], [157, 486]];
      for (let i = 0; i < alleyLamps.length; i++) {
        const [lx, ly] = alleyLamps[i];
        ctx.fillStyle = '#241c18';
        ctx.fillRect(lx, ly - 6, 2, 7);
        ctx.fillStyle = '#ffe599';
        ctx.fillRect(lx - 1, ly - 7, 4, 2);
      }
    });
  });
})(window);
