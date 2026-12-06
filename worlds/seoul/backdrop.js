/* ==========================================================================
   World Pack: Seoul / Namsan — backdrop.js
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Golden-Hour Palette)
   Lotte Tower, Han River, Sebitseom, Itaewon, Mosque, Haebangchon, Hyatt,
   Sowol-ro, Namsan Summit & N Seoul Tower, Myeong-dong Cathedral & District
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const PLAZA_POLY = [
    [428, 464], [632, 352], [688, 326], [848, 336],
    [972, 384], [916, 444], [818, 502], [702, 578]
  ];

  // Visible plaza deck surface excluding relocated slender N Seoul Tower podium footprint (for Pass 3 paving)
  const PLAZA_VISIBLE_POLY = [
    [428, 464], [632, 352], [688, 326],
    [688, 362], [768, 398], [848, 362],
    [848, 336], [972, 384], [916, 444],
    [818, 502], [702, 578]
  ];

  // Region north of Namsan's mountain ridge so the East Bridge tucks cleanly behind Namsan
  const NORTH_OF_NAMSAN_CLIP = [
    [0, 214], [860, 214], [748, 258], [590, 326], [310, 452], [0, 442]
  ];

  const SOWOL_ROAD_PTS = [
    [0, 602], [54, 624], [118, 650], [192, 654], [246, 622],
    [278, 558], [304, 492], [338, 428], [376, 394], [432, 368], [496, 358]
  ];

  const BUS_LOOP_PTS = [
    [340, 424], [358, 454], [362, 502], [356, 552],
    [374, 588], [418, 594], [472, 594], [530, 606], [552, 654], [534, 720]
  ];

  const PARK_STREAM_PTS = [
    [326, 466], [318, 514], [306, 566], [306, 616], [318, 668], [306, 720]
  ];

  const CLOUDS = [
    { x: 110,  y: 122, s: 1.00 },
    { x: 290,  y: 108, s: 1.25 },
    { x: 510,  y: 118, s: 1.10 },
    { x: 730,  y: 104, s: 1.15 },
    { x: 1140, y: 88,  s: 1.05 }
  ];

  const VILLA_STYLES = ['flat', 'gable', 'rooftopLights'];

  // Subtle atmospheric golden-hour pastel palettes for distant Han River skyline towers (non-garish, varied)
  const SEOUL_SKYLINE_PALETTES = [
    { shade: '#9e8e7a', lit: '#c7b8a1', rim: '#e6dbc8' }, // warm champagne stone
    { shade: '#a68276', lit: '#cfa99b', rim: '#ebd0c4' }, // soft sunset peach terracotta
    { shade: '#7a9699', lit: '#a1bec0', rim: '#c7dede' }, // muted river-teal glass
    { shade: '#9e8089', lit: '#c4a6b0', rim: '#e0cbd2' }, // dusty rose brick
    { shade: '#a8946f', lit: '#d1bc92', rim: '#ede0be' }, // pale warm honey ochre
    { shade: '#81947c', lit: '#a8ba9f', rim: '#cdd9c5' }, // muted sage glass
    { shade: '#7f8da1', lit: '#a6b4c7', rim: '#ccd6e3' }  // soft slate-blue glass
  ];

  // --------------------------------------------------------------------------
  // Seoul Bespoke Landmark & District Helpers (High-Detail 4-Pass Craft)
  // --------------------------------------------------------------------------

  function drawSummitRetainingWalls(ctx, p, du) {
    // South-west granite retaining wall matching compact red-line plaza ([428,464] -> [702,578])
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[426, 466], [702, 582], [702, 626], [426, 506]]);
    ctx.fillStyle = p.plazaWall;
    du.fillPoly(ctx, [[428, 468], [700, 582], [700, 622], [428, 504]]);
    // South-east granite retaining wall wrapping compact SE plaza ([702,582] -> [818,506] -> [916,448] -> [972,388])
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[702, 582], [818, 506], [916, 448], [974, 386], [974, 418], [916, 480], [818, 544], [702, 624]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[702, 582], [818, 506], [916, 448], [972, 388], [972, 414], [916, 476], [818, 540], [702, 620]]);

    // Sunlit top granite coping cornice
    du.drawLineThick(ctx, 428, 468, 700, 582, 3, '#dfd0b8');
    du.drawLineThick(ctx, 702, 582, 818, 506, 2, '#b8a68e');
    du.drawLineThick(ctx, 818, 506, 916, 448, 2, '#b8a68e');
    du.drawLineThick(ctx, 916, 448, 972, 388, 2, '#cab89e');

    // Ashlar masonry horizontal courses & staggered vertical stone joints
    ctx.strokeStyle = '#6e5842';
    ctx.lineWidth = 1;
    for (let off = 9; off <= 30; off += 9) {
      ctx.beginPath();
      ctx.moveTo(430, 468 + off);
      ctx.lineTo(700, 582 + off);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(704, 582 + off);
      ctx.lineTo(818, 506 + off);
      ctx.lineTo(916, 448 + Math.min(off, 24));
      ctx.stroke();

      // Staggered vertical stone joints & sunlit block bevels
      const rowShift = ((off / 9) & 1) ? 9 : 0;
      for (let t = 0.04; t < 0.96; t += 0.062) {
        const sx = Math.round(430 + 270 * t) + rowShift;
        const sy = Math.round(468 + 114 * t) + off;
        if (sx < 696) {
          ctx.fillStyle = '#69533f';
          ctx.fillRect(sx, sy - 9, 1, 9);
          ctx.fillStyle = '#baa388';
          ctx.fillRect(sx + 1, sy - 8, 5, 1);
        }
      }
    }

    // Subtle moss & ivy tufts tucked along retaining wall base
    for (let t = 0.08; t < 0.92; t += 0.15) {
      const mx = Math.round(430 + 270 * t);
      const my = Math.round(502 + 114 * t);
      ctx.fillStyle = '#243c1e';
      ctx.fillRect(mx, my - 2, 8, 4);
      ctx.fillStyle = '#5a7837';
      ctx.fillRect(mx + 1, my - 3, 5, 2);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(mx + 2, my - 3, 2, 1);
    }

    // Compact Beacon Mounds Stone Overlook Outcrop on SE ridge (x: 840..938, y: 454..506)
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[840, 468], [936, 454], [942, 498], [846, 514]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[842, 494], [940, 478], [940, 498], [846, 512]]);
    ctx.fillStyle = '#c4b39b';
    du.fillPoly(ctx, [[842, 470], [934, 456], [940, 480], [846, 496]]);
    du.drawLineThick(ctx, 846, 496, 940, 480, 2, '#dfd0b8');

    // Open Cut-Stone Granite Stair Gateway at [644,554]..[684,571] (seamless Plaza -> Bus Stop Stairs!)
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[642, 554], [686, 572], [686, 594], [642, 576]]);
    ctx.fillStyle = '#c4b39b';
    du.fillPoly(ctx, [[644, 555], [684, 572], [684, 590], [644, 573]]);
    du.drawLineThick(ctx, 644, 556, 684, 573, 2, '#dfd0b8');
  }

  function drawStoneStepsTerrace(ctx, p, du, terrain) {
    // Relocated SW to hug the compact red-line SE plaza edge (x: 742..874, y: 516..616)
    // 1. Stone retaining wall supporting the lower gathering landing
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[742, 588], [776, 614], [876, 604], [876, 628], [776, 638], [742, 612]]);
    ctx.fillStyle = p.plazaWall;
    du.fillPoly(ctx, [[744, 590], [776, 614], [776, 634], [744, 610]]);
    ctx.fillStyle = p.plazaWallDark;
    du.fillPoly(ctx, [[776, 614], [874, 604], [874, 624], [776, 634]]);
    ctx.strokeStyle = '#524030';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(744, 600); ctx.lineTo(776, 624); ctx.lineTo(874, 614);
    ctx.stroke();

    // 2. Lower flat stone gathering landing plaza
    const landing = [[744, 588], [834, 540], [878, 574], [874, 604], [776, 614]];
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[742, 588], [834, 538], [880, 574], [876, 606], [776, 616]]);
    terrain.drawPavedPlaza(ctx, landing, {
      baseCol: '#c4b299',
      tileB: '#b9a68b',
      tileC: '#d1c2ac',
      style: 'isometric',
      gridCol: p.plazaGrid,
      gridStep: 16
    });

    // Low stone curb, warm sitting parapet & embedded amber step-lights
    du.drawLineThick(ctx, 744, 588, 776, 614, 4, p.outline);
    du.drawLineThick(ctx, 744, 587, 776, 613, 2, '#dfd0b8');
    du.drawLineThick(ctx, 776, 614, 836, 608, 4, p.outline);
    du.drawLineThick(ctx, 776, 613, 836, 607, 2, '#dfd0b8');
    const bollardPts = [[758, 597], [776, 610], [812, 607]];
    for (let i = 0; i < bollardPts.length; i++) {
      const [bx, by] = bollardPts[i];
      ctx.fillStyle = p.outline;
      ctx.fillRect(bx - 1, by - 5, 4, 6);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(bx, by - 4, 2, 2);
    }

    // 3. Broad granite amphitheater sitting steps (5 tiers descending from compact SE edge)
    for (let i = 0; i < 5; i++) {
      const ox = i * 6;
      const oy = i * 7;
      const ax = 738 + ox;
      const ay = 554 + oy;
      const bx = 824 + ox;
      const by = 504 + oy;
      du.drawLineThick(ctx, ax, ay + 5, bx, by + 5, 6, p.outline);
      du.drawLineThick(ctx, ax, ay + 4, bx, by + 4, 4, '#877663');
      du.drawLineThick(ctx, ax, ay, bx, by, 7, p.outline);
      du.drawLineThick(ctx, ax, ay, bx, by, 5, (i & 1) === 0 ? '#d4c3aa' : '#c7b59c');
      du.drawLineThick(ctx, ax, ay - 2, bx, by - 2, 1, '#f0e6d3');
      ctx.fillStyle = '#756452';
      for (let j = 1; j <= 4; j++) {
        const t = j / 5;
        ctx.fillRect(Math.round(ax + (bx - ax) * t), Math.round(ay + (by - ay) * t) + 1, 1, 3);
      }
    }
    // Iron handrail dividing amphitheater steps
    du.drawLineThick(ctx, 782, 526, 806, 554, 2, p.outline);
    du.drawLineThick(ctx, 782, 525, 806, 553, 1, '#b5ada0');
  }

  function drawBusStopPlatformAndCrosswalk(ctx, p, du, arch) {
    // White Bus Stop Bay Markings + "BUS" road paint & directional lane arrow
    ctx.strokeStyle = '#e6dac5';
    ctx.lineWidth = 1;
    ctx.strokeRect(434, 584, 78, 16);
    arch.drawMicroText(ctx, 'BUS', 466, 590, '#ebe2d1');
    // Road lane arrow ahead of bus bay
    ctx.fillStyle = '#e6dac5';
    ctx.fillRect(410, 593, 12, 2);
    ctx.fillRect(413, 591, 3, 6);

    // Raised granite bus stop sidewalk platform (x: 382..558, y: 544..586)
    ctx.fillStyle = p.outline;
    ctx.fillRect(380, 542, 180, 46);
    ctx.fillStyle = '#6e6255';
    ctx.fillRect(382, 580, 176, 6);
    ctx.fillStyle = '#cab89e';
    ctx.fillRect(382, 544, 176, 36);
    ctx.fillStyle = '#e3d5be';
    ctx.fillRect(382, 544, 176, 1);
    // Flagstone paver grid & subtle variation
    ctx.fillStyle = '#b9a68b';
    for (let sx = 384; sx < 554; sx += 24) {
      ctx.fillRect(sx, 546, 11, 12);
      ctx.fillRect(sx + 12, 560, 11, 12);
    }
    ctx.fillStyle = '#9e8d77';
    for (let sx = 396; sx < 556; sx += 12) ctx.fillRect(sx, 544, 1, 36);
    ctx.fillRect(382, 558, 176, 1);
    ctx.fillRect(382, 572, 176, 1);
    // Yellow Korean tactile warning blocks along curb edge
    ctx.fillStyle = '#d9b252';
    ctx.fillRect(386, 575, 168, 4);
    ctx.fillStyle = '#fae09e';
    for (let tx = 388; tx < 552; tx += 4) ctx.fillRect(tx, 576, 2, 1);

    // Mini steel bollard posts & trash bin on bus platform
    const posts = [390, 412, 534, 550];
    for (let i = 0; i < posts.length; i++) {
      ctx.fillStyle = p.outline;
      ctx.fillRect(posts[i], 570, 3, 7);
      ctx.fillStyle = '#b5ada0';
      ctx.fillRect(posts[i] + 1, 571, 1, 5);
    }
  }

  function drawBusStopToStairsWalkway(ctx, p, du) {
    // Unobstructed granite pedestrian connector linking Bus Stop Platform (556, 568) directly to Stairs Landing (608, 636)!
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[554, 556], [596, 594], [634, 622], [628, 654], [588, 654], [552, 586]]);
    ctx.fillStyle = '#b8a68e';
    du.fillPoly(ctx, [[556, 558], [594, 596], [632, 624], [626, 652], [590, 652], [554, 584]]);
    ctx.fillStyle = '#d1c1a8';
    du.fillPoly(ctx, [[556, 560], [592, 598], [628, 626], [622, 648], [592, 648], [556, 582]]);
    // Sunlit curb highlight & white guiding dashes connecting bus platform to stair base
    du.drawLineThick(ctx, 556, 558, 628, 624, 1, '#ebe0cc');
    ctx.fillStyle = '#f5ebd6';
    for (let c = 0; c < 5; c++) {
      ctx.fillRect(560 + c * 9, 574 + c * 11, 7, 3);
    }
    ctx.fillStyle = '#8f7d69';
    ctx.fillRect(592, 636, 30, 1);
    // Warm stone bollard lights framing the lower stair landing
    const landPosts = [[588, 644], [624, 646]];
    for (let i = 0; i < landPosts.length; i++) {
      ctx.fillStyle = p.outline;
      ctx.fillRect(landPosts[i][0] - 1, landPosts[i][1] - 6, 4, 7);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(landPosts[i][0], landPosts[i][1] - 5, 2, 2);
    }
  }

  function drawNorthBankLandmarks(ctx, arch, sky) {
    // Continuous 1280px Far North-Bank Skyline with soft atmospheric golden-hour color variety
    arch.drawDistantSkyline(ctx, {
      x0: 0, x1: 74, step: 8, baseY: 227,
      minH: 10, maxH: 42, seed: 201,
      palettes: SEOUL_SKYLINE_PALETTES,
      windowCol: '#f2d99b', coolWinCol: '#9ec2c0', windowProb: 0.62
    });
    arch.drawDistantSkyline(ctx, {
      x0: 310, x1: 1044, step: 8, baseY: 227,
      minH: 10, maxH: 42, seed: 219,
      palettes: SEOUL_SKYLINE_PALETTES,
      windowCol: '#f2d99b', coolWinCol: '#9ec2c0', windowProb: 0.62
    });

    // ========================================================================
    // SEOUL / INCHEON INTERNATIONAL AIRPORT (x: 1044..1278, baseY: 227)
    // Wing-Shaped Terminal, Jet Bridges, ATC Control Tower, Hangar, Parked Jets & Runway
    // ========================================================================
    {
      const du = PixelCity.DrawUtils;
      const baseY = 227;

      // 1. Concrete Airport Tarmac Apron, Taxiway & Illuminated Runway Strip (x: 1044..1278, y: 215..227)
      ctx.fillStyle = '#24292b';
      ctx.fillRect(1044, baseY - 12, 234, 12);
      ctx.fillStyle = '#6c7275';
      ctx.fillRect(1045, baseY - 11, 233, 5); // upper concrete apron
      ctx.fillStyle = '#474c4f';
      ctx.fillRect(1045, baseY - 6,  233, 6); // dark asphalt runway
      ctx.fillStyle = '#565c5f';
      ctx.fillRect(1045, baseY - 5,  233, 4);
      // Runway white threshold "piano keys" at both ends & crisp dashed centerline
      ctx.fillStyle = '#ebe4d5';
      for (let ty = baseY - 6; ty <= baseY - 2; ty += 2) {
        ctx.fillRect(1048, ty, 6, 1);
        ctx.fillRect(1268, ty, 6, 1);
      }
      for (let rx = 1062; rx < 1262; rx += 12) {
        ctx.fillRect(rx, baseY - 4, 6, 1);
      }
      // Subtle yellow taxiway guide lines connecting apron to runway
      ctx.fillStyle = '#e0b84c';
      ctx.fillRect(1062, baseY - 8, 198, 1);
      ctx.fillRect(1118, baseY - 8, 1, 3);
      ctx.fillRect(1204, baseY - 8, 1, 3);

      // 2. Iconic Incheon-Style Sweeping Wing Passenger Terminal (x: 1052..1176)
      {
        const tx = 1052, tw = 124;
        const midX = tx + 62; // 1114
        const ty = baseY - 10; // apron level y = 217

        // Terminal main body silhouette + soaring gull-wing curved metallic roof
        ctx.fillStyle = '#1d2429';
        ctx.fillRect(tx + 2, ty - 22, tw - 4, 22);
        du.fillPoly(ctx, [
          [tx - 2, ty - 21], [tx + 22, ty - 29], [midX - 18, ty - 33],
          [midX, ty - 35], [midX + 18, ty - 33], [tx + tw - 22, ty - 29],
          [tx + tw + 2, ty - 21], [tx + tw - 2, ty - 17], [tx + 2, ty - 17]
        ]);

        // Shaded brushed-titanium lower roof skin & sunlit silver-cream upper curve
        ctx.fillStyle = '#73858c';
        du.fillPoly(ctx, [
          [tx, ty - 21], [tx + 22, ty - 28], [midX, ty - 34],
          [tx + tw - 22, ty - 28], [tx + tw, ty - 21], [tx + tw - 2, ty - 18], [tx + 2, ty - 18]
        ]);
        ctx.fillStyle = '#c4cfd1';
        du.fillPoly(ctx, [
          [tx + 3, ty - 22], [tx + 24, ty - 28], [midX, ty - 33],
          [tx + tw - 24, ty - 28], [tx + tw - 3, ty - 22], [tx + tw - 6, ty - 20], [tx + 6, ty - 20]
        ]);
        // Crisp sunlit golden-cream top roof rim
        du.drawLineThick(ctx, tx + 2, ty - 22, tx + 24, ty - 28, 1, '#f2eadc');
        du.drawLineThick(ctx, tx + 24, ty - 28, midX, ty - 33, 1, '#fff8eb');
        du.drawLineThick(ctx, midX, ty - 33, tx + tw - 24, ty - 28, 1, '#f2eadc');
        du.drawLineThick(ctx, tx + tw - 24, ty - 28, tx + tw - 2, ty - 22, 1, '#dfd6c7');
        // Sweeping steel roof rib seams
        ctx.fillStyle = '#53646b';
        for (let rx = tx + 14; rx < tx + tw - 10; rx += 12) {
          ctx.fillRect(rx, ty - 27, 1, 8);
        }

        // 2-Story Panoramic Teal-Glass Departure Concourse Curtain Wall
        ctx.fillStyle = '#263e47';
        ctx.fillRect(tx + 4, ty - 18, tw - 8, 17);
        ctx.fillStyle = '#6da1a6';
        ctx.fillRect(tx + 5, ty - 17, tw - 10, 4); // upper sky glass reflection
        ctx.fillStyle = '#f5d48a';
        ctx.fillRect(tx + 5, ty - 12, tw - 10, 4); // 2F backlit departure gates
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(tx + 5, ty - 6,  tw - 10, 5); // 1F bright arrivals hall
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(tx + 12, ty - 11, tw - 24, 1);
        ctx.fillRect(tx + 12, ty - 5,  tw - 24, 1);
        // Horizontal floor spandrel & vertical steel mullions
        ctx.fillStyle = '#33464d';
        ctx.fillRect(tx + 4, ty - 8, tw - 8, 2);
        ctx.fillStyle = '#1b282e';
        for (let mx = tx + 12; mx < tx + tw - 6; mx += 10) {
          ctx.fillRect(mx, ty - 18, 2, 17);
        }

        // Rooftop "AIRPORT" Signboard centered atop central terminal arch
        ctx.fillStyle = '#16110e';
        ctx.fillRect(midX - 18, ty - 41, 36, 9);
        ctx.fillStyle = '#203c5c';
        ctx.fillRect(midX - 17, ty - 40, 34, 7);
        ctx.fillStyle = '#5585ba';
        ctx.fillRect(midX - 17, ty - 40, 34, 1);
        arch.drawMicroText(ctx, 'AIRPORT', midX - 13, ty - 39, '#f5ecd8');

        // Twin Glass-Walled Boarding Jet Bridges connecting terminal to parked airliners
        const bridges = [tx + 24, tx + 86];
        for (let i = 0; i < bridges.length; i++) {
          const bx = bridges[i];
          ctx.fillStyle = '#1e2426';
          ctx.fillRect(bx, ty - 8, 12, 6);
          ctx.fillRect(bx + 8, ty - 3, 2, 4); // support wheel leg
          ctx.fillStyle = '#c4cfd1';
          ctx.fillRect(bx + 1, ty - 7, 10, 4);
          ctx.fillStyle = '#7bb5ba';
          ctx.fillRect(bx + 2, ty - 6, 8, 2);
        }
      }

      // 3. Tall Iconic Air Traffic Control Tower (cx = 1192, height y: 140..217)
      {
        const cx = 1192;
        const ty = baseY - 10; // 217

        // Base operations building flanking control tower
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(cx - 12, ty - 14, 24, 14);
        ctx.fillStyle = '#cfc4b2';
        ctx.fillRect(cx - 11, ty - 13, 18, 12);
        ctx.fillStyle = '#998f80';
        ctx.fillRect(cx + 7,  ty - 13, 4, 12);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(cx - 8,  ty - 9,  12, 4);

        // Tapered architectural concrete control-tower shaft (y: 164..206)
        ctx.fillStyle = '#1e2426';
        du.fillPoly(ctx, [[cx - 7, ty - 13], [cx - 5, 166], [cx + 5, 166], [cx + 7, ty - 13]]);
        ctx.fillStyle = '#e6dcc8';
        du.fillPoly(ctx, [[cx - 6, ty - 13], [cx - 4, 166], [cx + 1, 166], [cx + 1, ty - 13]]);
        ctx.fillStyle = '#b5ab98';
        du.fillPoly(ctx, [[cx + 1, ty - 13], [cx + 1, 166], [cx + 4, 166], [cx + 6, ty - 13]]);
        // Vertical sunlit glass elevator core strip & collar rings
        ctx.fillStyle = '#538a94';
        ctx.fillRect(cx - 1, 169, 2, ty - 183);
        ctx.fillStyle = '#857b6c';
        ctx.fillRect(cx - 5, 180, 10, 1);
        ctx.fillRect(cx - 6, 193, 12, 1);

        // Cantilevered Slanted 360° Panoramic Control Cab (y: 151..167)
        ctx.fillStyle = '#1e2426';
        du.fillPoly(ctx, [[cx - 9, 167], [cx - 13, 154], [cx + 13, 154], [cx + 9, 167]]);
        ctx.fillRect(cx - 14, 151, 28, 4);
        ctx.fillStyle = '#dfd5c3';
        ctx.fillRect(cx - 13, 152, 26, 2); // overhanging cab roof visor
        ctx.fillStyle = '#25444d';
        du.fillPoly(ctx, [[cx - 8, 165], [cx - 11, 155], [cx + 11, 155], [cx + 8, 165]]);
        // Angled control-room glass reflections & glowing amber radar console dots
        ctx.fillStyle = '#7ec0c4';
        ctx.fillRect(cx - 9, 156, 3, 5);
        ctx.fillRect(cx - 3, 156, 4, 5);
        ctx.fillRect(cx + 4, 156, 3, 5);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(cx - 5, 161, 2, 2);
        ctx.fillRect(cx + 2, 161, 2, 2);
        // Collar deck beneath cab
        ctx.fillStyle = '#9e9586';
        ctx.fillRect(cx - 9, 165, 18, 2);

        // White Geodesic Radar Radome & Red/White Aviation Antenna Spire (y: 138..152)
        ctx.fillStyle = '#1e2426';
        du.fillPixelEllipse(ctx, cx, 149, 6, 4);
        ctx.fillStyle = '#ebe5d8';
        du.fillPixelEllipse(ctx, cx, 149, 5, 3);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - 2, 147, 2, 2);
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(cx - 1, 138, 2, 8);
        ctx.fillStyle = '#e04f3e';
        ctx.fillRect(cx - 1, 138, 2, 3);
        ctx.fillStyle = '#f5ecd8';
        ctx.fillRect(cx - 1, 141, 2, 2);
      }

      // 4. Arched Steel Aircraft Maintenance Hangar (x: 1230..1276, baseY: 217)
      {
        const hx = 1230, hw = 46, hy = baseY - 10;
        ctx.fillStyle = '#1e2426';
        du.fillPoly(ctx, [[hx, hy - 16], [hx + 6, hy - 22], [hx + hw - 6, hy - 22], [hx + hw, hy - 16], [hx + hw, hy], [hx, hy]]);
        // Curved ribbed steel hangar roof
        ctx.fillStyle = '#8d9ba1';
        du.fillPoly(ctx, [[hx + 1, hy - 16], [hx + 7, hy - 21], [hx + hw - 7, hy - 21], [hx + hw - 1, hy - 16]]);
        ctx.fillStyle = '#c4cfd1';
        ctx.fillRect(hx + 7, hy - 20, hw - 14, 2);
        // Hangar facade & wide illuminated service bay opening
        ctx.fillStyle = '#b8c0c2';
        ctx.fillRect(hx + 1, hy - 15, hw - 2, 14);
        ctx.fillStyle = '#536b73';
        ctx.fillRect(hx + 1, hy - 15, hw - 2, 2); // accent stripe
        ctx.fillStyle = '#242b2e';
        ctx.fillRect(hx + 6, hy - 11, hw - 12, 11);
        ctx.fillStyle = '#47433b';
        ctx.fillRect(hx + 7, hy - 10, hw - 14, 9);
        // Warm overhead hangar bay lamps & parked tail fin peeking inside
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(hx + 10, hy - 9, 4, 1);
        ctx.fillRect(hx + 21, hy - 9, 4, 1);
        ctx.fillRect(hx + 32, hy - 9, 4, 1);
        ctx.fillStyle = '#5ea8d6';
        du.fillPoly(ctx, [[hx + 26, hy - 2], [hx + 32, hy - 8], [hx + 35, hy - 2]]);
      }

      // 5. Two High-Detail Parked Commercial Airliners on the Tarmac Apron (shared EffectsKit.drawDetailedAirliner!)
      const ek = PixelCity.EffectsKit;
      if (ek && ek.drawDetailedAirliner) {
        // Subtle tarmac ground shadows beneath parked jets
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = '#14171a';
        ctx.fillRect(1078, baseY - 8, 34, 2);
        ctx.fillRect(1140, baseY - 8, 34, 2);
        ctx.globalAlpha = 1;
        // Airliner 1 (Korean Air sky-blue livery at Jet Bridge #1, deployed landing gear)
        ek.drawDetailedAirliner(ctx, 1094, baseY - 12, 1, 0, '#559fd4', '#72b8e8', true, false, false);
        // Airliner 2 (Asiana warm crimson-gold livery at Jet Bridge #2, deployed landing gear)
        ek.drawDetailedAirliner(ctx, 1156, baseY - 12, 1, 0, '#c44b3d', '#e3b652', true, false, false);
      }

      // 6. Tarmac Apron Floodlight Masts & Tiny Yellow Baggage/Fuel Service Cart
      const mastXs = [1052, 1176, 1222];
      for (let i = 0; i < mastXs.length; i++) {
        const mx = mastXs[i];
        ctx.fillStyle = '#2b3438';
        ctx.fillRect(mx, baseY - 26, 1, 16);
        ctx.fillStyle = '#ffe599';
        ctx.fillRect(mx - 2, baseY - 27, 5, 2);
      }
      // Miniature yellow airport service tug cart near apron
      ctx.fillStyle = '#16110e'; ctx.fillRect(1208, baseY - 11, 7, 4);
      ctx.fillStyle = '#e6b842'; ctx.fillRect(1209, baseY - 10, 5, 2);
      ctx.fillStyle = '#d4d8dc'; ctx.fillRect(1216, baseY - 10, 5, 3);

      // Soft warm airport apron glow reflection on Han River right below
      if (sky) {
        sky.drawWaterReflection(ctx, 1054, 240, 210, 12, '#fae09e', 0.16, 211);
      }
    }

    // Iconic Grand Lotte World Tower — Crisp Diagrid & Golden Observation Bands
    {
      const lx = 38;
      const baseY = 227;
      const topY = 22;

      // Base Lotte World Mall podium
      ctx.fillStyle = '#263238';
      ctx.fillRect(lx - 32, baseY - 12, 64, 12);
      ctx.fillStyle = '#c4cfd0';
      ctx.fillRect(lx - 31, baseY - 11, 32, 11);
      ctx.fillStyle = '#7e949c';
      ctx.fillRect(lx + 1, baseY - 11, 30, 11);
      ctx.fillStyle = '#fae09e';
      for (let px = lx - 28; px < lx + 28; px += 6) ctx.fillRect(px, baseY - 8, 4, 4);

      // Outer tapered silhouette with split crown notch
      ctx.fillStyle = '#243036';
      ctx.beginPath();
      ctx.moveTo(lx - 26, baseY); ctx.lineTo(lx - 11, topY + 18);
      ctx.lineTo(lx - 9, topY); ctx.lineTo(lx - 2, topY + 13);
      ctx.lineTo(lx + 2, topY + 13); ctx.lineTo(lx + 9, topY);
      ctx.lineTo(lx + 11, topY + 18); ctx.lineTo(lx + 26, baseY);
      ctx.closePath();
      ctx.fill();

      // Sunlit left facade
      ctx.fillStyle = '#d8e4e2';
      ctx.beginPath();
      ctx.moveTo(lx - 24, baseY); ctx.lineTo(lx - 10, topY + 18);
      ctx.lineTo(lx - 8, topY + 4); ctx.lineTo(lx, topY + 15);
      ctx.lineTo(lx, baseY);
      ctx.closePath();
      ctx.fill();

      // Mid center bevel facet
      ctx.fillStyle = '#b4c7c9';
      ctx.beginPath();
      ctx.moveTo(lx - 10, baseY); ctx.lineTo(lx - 4, topY + 18);
      ctx.lineTo(lx, topY + 15); ctx.lineTo(lx, baseY);
      ctx.closePath();
      ctx.fill();

      // Shaded right glass facet
      ctx.fillStyle = '#799098';
      ctx.beginPath();
      ctx.moveTo(lx, baseY); ctx.lineTo(lx, topY + 15);
      ctx.lineTo(lx + 8, topY + 4); ctx.lineTo(lx + 10, topY + 18);
      ctx.lineTo(lx + 24, baseY);
      ctx.closePath();
      ctx.fill();

      // Crisp golden-hour left rim reflection
      ctx.strokeStyle = '#fff8de';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx - 23, baseY - 2); ctx.lineTo(lx - 10, topY + 18);
      ctx.stroke();

      // Vertical mullions & tapered floor spandrels + lit Seoul Sky decks
      ctx.strokeStyle = 'rgba(54, 72, 80, 0.55)';
      ctx.lineWidth = 1;
      for (let v = -2; v <= 2; v++) {
        ctx.beginPath();
        ctx.moveTo(lx + v * 9, baseY);
        ctx.lineTo(lx + v * 3.5, topY + 18);
        ctx.stroke();
      }
      for (let fy = topY + 20; fy < baseY - 6; fy += 6) {
        const frac = (fy - topY) / (baseY - topY);
        const halfW = Math.max(6, Math.floor(8 + frac * 15));
        ctx.fillStyle = '#485c63';
        ctx.fillRect(lx - halfW, fy, halfW * 2, 1);
        if (fy < topY + 56 || (fy % 18 === 0)) {
          ctx.fillStyle = '#fae09e';
          ctx.fillRect(lx - halfW + 2, fy + 2, Math.max(4, halfW * 2 - 4), 2);
          ctx.fillStyle = '#fff8de';
          ctx.fillRect(lx - halfW + 3, fy + 2, Math.max(2, halfW - 3), 1);
        } else {
          ctx.fillStyle = '#e8f4f2';
          ctx.fillRect(lx - halfW + 3, fy + 2, Math.max(3, halfW - 4), 2);
          ctx.fillStyle = '#5c747d';
          ctx.fillRect(lx + 2, fy + 2, Math.max(2, halfW - 5), 2);
        }
      }
      // Subtle rooftop crown beacon & warm river reflection below
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(lx - 1, topY + 11, 2, 2);
      if (sky) sky.drawWaterReflection(ctx, lx - 14, 240, 28, 44, '#f7ddb0', 0.24, 17);
    }

    // ========================================================================
    // LOTTE WORLD THEME PARK (Adventure & Magic Island, x: 72..308, baseY: 227)
    // Adventure Glass Dome, Gyro Drop, Magic Castle, Looping Roller Coaster & Viking Ship (NO Ferris Wheel!)
    // ========================================================================
    {
      const du = PixelCity.DrawUtils;
      const baseY = 227;

      // 0. Theme Park Embankment Terrace, Lush Park Greenery & Festive River Reflection
      ctx.fillStyle = '#243c1e';
      ctx.fillRect(72, baseY - 12, 238, 12);
      ctx.fillStyle = '#47632e';
      ctx.fillRect(74, baseY - 10, 234, 8);
      ctx.fillStyle = '#c4b59d';
      ctx.fillRect(72, baseY - 4, 238, 4);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(72, baseY - 4, 238, 1);
      if (sky) {
        sky.drawWaterReflection(ctx, 84, 240, 212, 16, '#ffe296', 0.22, 131);
        sky.drawWaterReflection(ctx, 162, 244, 44, 14, '#7cb2f2', 0.20, 177);
      }

      // 1. Lotte World Adventure Geodesic Glass Dome & Carnival Gate (x: 74..122)
      {
        const ax = 74;
        // Arched glass-and-steel dome silhouette
        ctx.fillStyle = '#1e2829';
        du.fillPixelEllipse(ctx, ax + 23, baseY - 14, 22, 16);
        ctx.fillRect(ax + 1, baseY - 15, 44, 14);
        // Warm glowing indoor theme-park glass dome
        ctx.fillStyle = '#38636b';
        du.fillPixelEllipse(ctx, ax + 23, baseY - 14, 20, 14);
        ctx.fillStyle = '#6db0b5';
        du.fillPixelEllipse(ctx, ax + 21, baseY - 15, 16, 11);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(ax + 5, baseY - 15, 36, 10);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(ax + 8, baseY - 14, 30, 3);
        // White geodesic steel ribs arcing over glass dome
        ctx.fillStyle = '#e8e0d0';
        ctx.fillRect(ax + 13, baseY - 26, 1, 20);
        ctx.fillRect(ax + 23, baseY - 28, 1, 22);
        ctx.fillRect(ax + 33, baseY - 26, 1, 20);
        ctx.fillRect(ax + 5,  baseY - 17, 36, 1);
        // Festive Red & Gold Adventure Entrance Gate + Turret Flags
        ctx.fillStyle = '#241c18';
        ctx.fillRect(ax + 2, baseY - 11, 42, 10);
        ctx.fillStyle = '#f2e6cf';
        ctx.fillRect(ax + 3, baseY - 10, 40, 8);
        ctx.fillStyle = '#d92b3a';
        ctx.fillRect(ax + 3, baseY - 10, 40, 3);
        ctx.fillStyle = '#ffe07d';
        ctx.fillRect(ax + 14, baseY - 9, 18, 1);
        // Glowing arched park gate portals
        for (let gx = ax + 7; gx <= ax + 31; gx += 12) {
          ctx.fillStyle = '#241c18';
          ctx.fillRect(gx, baseY - 6, 7, 5);
          ctx.fillStyle = '#ffe08f';
          ctx.fillRect(gx + 1, baseY - 5, 5, 4);
        }
        // Tiny fluttering park flags atop dome
        ctx.fillStyle = '#d92b3a'; ctx.fillRect(ax + 23, baseY - 33, 5, 3);
        ctx.fillStyle = '#ffe07d'; ctx.fillRect(ax + 23, baseY - 33, 1, 5);
      }

      // 2. Iconic GYRO DROP Tower (cx = 138, height y: 120..227; moving drop ring animated in effects.js)
      {
        const gx = 138;
        // Circular boarding base station
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(gx - 12, baseY - 12, 24, 11);
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(gx - 11, baseY - 11, 22, 9);
        ctx.fillStyle = '#d9483b';
        ctx.fillRect(gx - 11, baseY - 11, 22, 3);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(gx - 7, baseY - 6, 14, 4);

        // Tall sleek steel drop-tower mast (y: 126..216)
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(gx - 4, 126, 8, 92);
        ctx.fillStyle = '#c8d2d6';
        ctx.fillRect(gx - 3, 126, 4, 92);
        ctx.fillStyle = '#73828a';
        ctx.fillRect(gx + 1, 126, 2, 92);
        ctx.fillStyle = '#fff9ee';
        ctx.fillRect(gx - 2, 126, 1, 92);
        // Horizontal magnetic brake fin ribs along shaft
        ctx.fillStyle = '#38464d';
        for (let ry = 136; ry < 214; ry += 8) ctx.fillRect(gx - 3, ry, 6, 1);

        // Iconic wide saucer-shaped Gyro Drop Summit Crown (y: 120..129)
        ctx.fillStyle = '#1e2426';
        du.fillPixelEllipse(ctx, gx, 126, 14, 5);
        ctx.fillStyle = '#3b6ca8';
        du.fillPixelEllipse(ctx, gx, 126, 12, 4);
        ctx.fillStyle = '#7db5eb';
        du.fillPixelEllipse(ctx, gx - 2, 125, 8, 2);
        ctx.fillStyle = '#ffe08f';
        for (let lx = gx - 9; lx <= gx + 9; lx += 4) ctx.fillRect(lx, 126, 2, 1);
        // Summit antenna finial
        ctx.fillStyle = '#e64c3c';
        ctx.fillRect(gx - 1, 117, 2, 5);
        ctx.fillStyle = '#fff5cc';
        ctx.fillRect(gx, 117, 1, 2);
      }

      // 3. Fairytale LOTTE WORLD MAGIC CASTLE (x: 156..204, peak y: 146)
      {
        const cx = 180;
        // Stone castle curtain wall & twin flanking gatehouse towers
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(cx - 22, baseY - 28, 44, 27);
        ctx.fillRect(cx - 17, baseY - 46, 34, 20);
        ctx.fillRect(cx - 8,  baseY - 62, 16, 20);

        // Warm fairytale ivory-cream castle stone walls + shaded right sides
        ctx.fillStyle = '#f2e6cf';
        ctx.fillRect(cx - 21, baseY - 27, 36, 25);
        ctx.fillRect(cx - 16, baseY - 45, 27, 19);
        ctx.fillRect(cx - 7,  baseY - 61, 11, 19);
        ctx.fillStyle = '#c4b69f';
        ctx.fillRect(cx + 15, baseY - 27, 6, 25);
        ctx.fillRect(cx + 11, baseY - 45, 5, 19);
        ctx.fillRect(cx + 4,  baseY - 61, 3, 19);

        // Castle battlements & warm glowing arched fairytale windows
        ctx.fillStyle = '#fff8de';
        for (let bx = cx - 20; bx <= cx + 18; bx += 4) ctx.fillRect(bx, baseY - 28, 2, 2);
        // Arched glowing main gate & bridge portal
        ctx.fillStyle = '#241c18';
        ctx.fillRect(cx - 5, baseY - 14, 10, 13);
        ctx.fillRect(cx - 4, baseY - 16, 8, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(cx - 4, baseY - 13, 8, 11);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(cx - 2, baseY - 12, 4, 4);
        // Upper castle glowing windows
        const cWins = [
          [cx - 16, baseY - 22], [cx + 12, baseY - 22],
          [cx - 11, baseY - 38], [cx - 2,  baseY - 38], [cx + 7, baseY - 38],
          [cx - 3,  baseY - 54]
        ];
        for (let i = 0; i < cWins.length; i++) {
          ctx.fillStyle = '#241c18';
          ctx.fillRect(cWins[i][0], cWins[i][1], 4, 6);
          ctx.fillStyle = '#ffe08f';
          ctx.fillRect(cWins[i][0] + 1, cWins[i][1] + 1, 2, 4);
        }

        // 5 Iconic Vivid Royal-Blue Fairytale Conical Castle Spires + Golden Pennants!
        const drawCastleSpire = (sx, sy, halfW, h) => {
          ctx.fillStyle = '#182436';
          du.fillPoly(ctx, [[sx - halfW - 1, sy], [sx, sy - h - 1], [sx + halfW + 1, sy]]);
          ctx.fillStyle = '#28569c';
          du.fillPoly(ctx, [[sx - halfW, sy], [sx, sy - h], [sx + halfW, sy]]);
          ctx.fillStyle = '#538ee0';
          du.fillPoly(ctx, [[sx - halfW + 1, sy], [sx, sy - h + 1], [sx, sy]]);
          ctx.fillStyle = '#a3ccfa';
          ctx.fillRect(sx - Math.max(1, Math.floor(halfW * 0.4)), sy - Math.floor(h * 0.5), 1, Math.floor(h * 0.4));
          // Gold spire finial & fluttering flag
          ctx.fillStyle = '#ffe07d';
          ctx.fillRect(sx, sy - h - 4, 1, 4);
          ctx.fillStyle = '#e64c3c';
          ctx.fillRect(sx + 1, sy - h - 4, 3, 2);
        };
        drawCastleSpire(cx - 19, baseY - 28, 5, 16); // far-left turret
        drawCastleSpire(cx + 19, baseY - 28, 5, 16); // far-right turret
        drawCastleSpire(cx - 12, baseY - 46, 6, 18); // mid-left spire
        drawCastleSpire(cx + 12, baseY - 46, 6, 18); // mid-right spire
        drawCastleSpire(cx,      baseY - 62, 8, 22); // grand central spire (peak y: 143!)
      }

      // 4. Thrilling Looping ROLLER COASTER (x: 202..276, lift hill + 360-deg loop + camelback)
      {
        const trackPts = [
          [202, 214], [210, 192], [218, 166], [226, 146], [234, 152],
          [242, 184], [250, 194], [260, 184], [266, 162], [272, 174], [278, 214]
        ];
        // Vertical steel support trestle columns
        const pillars = [
          [210, 192], [218, 166], [226, 148], [234, 154],
          [242, 184], [252, 194], [266, 164], [274, 186]
        ];
        ctx.fillStyle = '#3b4a52';
        for (let i = 0; i < pillars.length; i++) {
          ctx.fillRect(pillars[i][0], pillars[i][1], 2, baseY - 4 - pillars[i][1]);
        }
        // Subtle diagonal steel cross-bracing under tallest hill
        ctx.strokeStyle = 'rgba(59, 74, 82, 0.72)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(218, 172); ctx.lineTo(226, 194);
        ctx.moveTo(226, 172); ctx.lineTo(218, 194);
        ctx.moveTo(226, 194); ctx.lineTo(234, 216);
        ctx.stroke();

        // Main sweeping coral-red & cream steel roller-coaster track
        du.drawStrokePath(ctx, trackPts, 4, '#241c18');
        du.drawStrokePath(ctx, trackPts, 2, '#d9483b');
        du.drawStrokePath(ctx, trackPts, 1, '#ffd580');

        // Iconic 360° Vertical Coaster Loop centered at (250, 178, r = 14)
        ctx.strokeStyle = '#241c18';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(250, 178, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#d9483b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(250, 178, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#ffd580';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(250, 178, 13, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Spanish Pirate Ship / VIKING Frame (cx = 292, apex y: 164; swinging ship animated in effects.js)
      {
        const vx = 292;
        // Boardwalk boarding platform & safety fence
        ctx.fillStyle = '#241c18';
        ctx.fillRect(vx - 15, baseY - 12, 30, 11);
        ctx.fillStyle = '#8f623c';
        ctx.fillRect(vx - 14, baseY - 11, 28, 9);
        ctx.fillStyle = '#c4905c';
        ctx.fillRect(vx - 14, baseY - 11, 28, 2);
        ctx.fillStyle = '#ffe08f';
        for (let lx = vx - 12; lx <= vx + 12; lx += 6) ctx.fillRect(lx, baseY - 9, 2, 2);

        // Bold A-Frame twin steel support legs (dark outline + warm crimson-steel beams)
        du.drawLineThick(ctx, vx - 13, baseY - 10, vx, 164, 4, '#1e2426');
        du.drawLineThick(ctx, vx + 13, baseY - 10, vx, 164, 4, '#1e2426');
        du.drawLineThick(ctx, vx - 13, baseY - 10, vx, 164, 2, '#d95343');
        du.drawLineThick(ctx, vx + 13, baseY - 10, vx, 164, 2, '#9e382c');
        // Top pivot hub axle with golden cap
        ctx.fillStyle = '#1e2426';
        ctx.fillRect(vx - 4, 161, 8, 6);
        ctx.fillStyle = '#ffe07d';
        ctx.fillRect(vx - 2, 162, 4, 4);
      }

      // 6. Colorful Carnival Pennant Garland & Miniature Park Trees framing Lotte World!
      const festCols = ['#ff6b6b', '#ffe07d', '#6be0d8', '#ff94b8', '#9be06b'];
      for (let fx = 76; fx < 304; fx += 8) {
        ctx.fillStyle = festCols[(fx >> 3) % festCols.length];
        ctx.fillRect(fx, baseY - 6, 3, 2);
      }
      const parkTreeXs = [120, 152, 206, 238, 272];
      for (let i = 0; i < parkTreeXs.length; i++) {
        const tx = parkTreeXs[i];
        ctx.fillStyle = '#182b16'; ctx.fillRect(tx, baseY - 10, 7, 7);
        ctx.fillStyle = '#47632e'; ctx.fillRect(tx + 1, baseY - 11, 5, 5);
        ctx.fillStyle = '#8da352'; ctx.fillRect(tx + 1, baseY - 11, 3, 2);
      }
    }

    // Relocated Golden 63 Building & Red-Framed Parc1 (Yeouido — cleanly beside National Assembly at x: 520..576!)
    ctx.fillStyle = '#332920';
    ctx.fillRect(520, 177, 15, 50);
    ctx.fillStyle = '#b58d52';
    ctx.fillRect(521, 178, 13, 49);
    ctx.fillStyle = '#e6c27a';
    ctx.fillRect(522, 179, 8, 48);
    ctx.fillStyle = '#fff2c4';
    ctx.fillRect(523, 180, 2, 46);
    for (let gy = 184; gy < 224; gy += 5) {
      ctx.fillStyle = '#99743f';
      ctx.fillRect(521, gy, 13, 1);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(526, gy + 2, 3, 1);
    }

    // Parc1 Twin Towers with exposed crimson exoskeleton trusses (Yeouido)
    ctx.fillStyle = '#333d40';
    ctx.fillRect(546, 182, 13, 45);
    ctx.fillRect(561, 190, 10, 37);
    ctx.fillStyle = '#738285';
    ctx.fillRect(547, 183, 11, 44);
    ctx.fillRect(562, 191, 8, 36);
    ctx.fillStyle = '#9cb0b3';
    ctx.fillRect(548, 184, 5, 42);
    ctx.fillRect(563, 192, 4, 34);
    ctx.fillStyle = '#bd5442';
    ctx.fillRect(547, 183, 1, 44); ctx.fillRect(557, 183, 1, 44);
    ctx.fillRect(562, 191, 1, 36); ctx.fillRect(569, 191, 1, 36);
    for (let py = 190; py < 224; py += 9) {
      ctx.fillStyle = '#bd5442';
      ctx.fillRect(547, py, 11, 1);
      ctx.fillRect(562, py + 4, 8, 1);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(550, py + 3, 5, 2);
    }

    // Iconic Yeouido National Assembly Building (aligned with East Bridgehead)
    {
      const nx = 590;
      const baseY = 227;
      const bw = 92;
      const cx = nx + Math.floor(bw * 0.5); // 636 (directly above East Bridge x1=636)
      const du = PixelCity.DrawUtils;

      // 1. Stepped Dome Drum & Iconic Ribbed Oxidized-Copper Verdigris Dome (y: 170..195)
      // Outer silhouette of dome + drum + top lantern finial
      ctx.fillStyle = '#1e2829';
      du.fillPixelEllipse(ctx, cx, 189, 25, 17);
      ctx.fillRect(cx - 25, 189, 50, 7);
      ctx.fillRect(cx - 3, 169, 6, 5);

      // Oxidized copper verdigris dome shading (right shade -> mid -> sunlit left -> golden specular)
      ctx.fillStyle = '#335956';
      du.fillPixelEllipse(ctx, cx, 189, 23, 15);
      ctx.fillStyle = '#4c807a';
      du.fillPixelEllipse(ctx, cx - 2, 189, 20, 14);
      ctx.fillStyle = '#6da399';
      du.fillPixelEllipse(ctx, cx - 5, 188, 14, 11);
      ctx.fillStyle = '#9ac9be';
      du.fillPixelEllipse(ctx, cx - 8, 184, 6, 5);

      // Signature vertical architectural dome ribs curving to lantern apex
      ctx.fillStyle = '#254240';
      const ribOffsets = [-16, -10, -4, 3, 9, 15];
      for (let r = 0; r < ribOffsets.length; r++) {
        const rx = cx + ribOffsets[r];
        const topShift = Math.round(ribOffsets[r] * 0.45);
        du.drawLineThick(ctx, rx, 190, cx + topShift, 176, 1, '#294a47');
      }
      // Crown lantern & golden-cream dome finial
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(cx - 2, 170, 4, 3);
      ctx.fillStyle = '#fff4da';
      ctx.fillRect(cx - 1, 169, 2, 2);

      // Circular stone drum base with tiny lit clerestory windows
      ctx.fillStyle = '#b5a996';
      ctx.fillRect(cx - 24, 189, 48, 6);
      ctx.fillStyle = '#e3d6c1';
      ctx.fillRect(cx - 24, 189, 32, 2);
      ctx.fillStyle = '#2b3436';
      for (let wx = cx - 20; wx <= cx + 18; wx += 5) {
        ctx.fillRect(wx, 191, 3, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(wx + 1, 192, 1, 1);
        ctx.fillStyle = '#2b3436';
      }

      // 2. Monumental Classical Granite Main Hall & 24-Column Facade (y: 194..223)
      ctx.fillStyle = '#1e1c1a';
      ctx.fillRect(nx - 1, 194, bw + 2, 33);

      // Heavy overhanging stone entablature & roof cornice
      ctx.fillStyle = '#9e927f';
      ctx.fillRect(nx, 195, bw, 6);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(nx, 195, bw - 12, 4);
      ctx.fillStyle = '#fff5df';
      ctx.fillRect(nx, 195, bw - 14, 1);
      // Recessed cornice shadow & dentil frieze specks
      ctx.fillStyle = '#5c544a';
      ctx.fillRect(nx + 1, 200, bw - 2, 1);
      ctx.fillStyle = '#f5e6cc';
      for (let dx = nx + 3; dx < nx + bw - 3; dx += 4) ctx.fillRect(dx, 197, 2, 1);

      // Deep shaded recessed hall behind granite colonnade + glowing legislative windows
      ctx.fillStyle = '#363b3a';
      ctx.fillRect(nx + 1, 201, bw - 2, 19);
      for (let wy = 203; wy <= 214; wy += 5) {
        for (let wx = nx + 4; wx < nx + bw - 5; wx += 7) {
          ctx.fillStyle = ((wx + wy) % 3 === 0) ? '#88b3b5' : '#fae09e';
          ctx.fillRect(wx, wy, 4, 3);
        }
      }

      // Rhythmic Classical Granite Columns across entire facade (sunlit left bevel + shaded right)
      for (let colX = nx + 2; colX <= nx + bw - 5; colX += 7) {
        const isShadedSide = colX > nx + bw - 16;
        ctx.fillStyle = isShadedSide ? '#8c8172' : '#d6c9b4';
        ctx.fillRect(colX, 201, 3, 19);
        ctx.fillStyle = isShadedSide ? '#a89c8a' : '#f2e6d0';
        ctx.fillRect(colX, 201, 1, 19);
        // Column capital & plinth base
        ctx.fillStyle = '#dfd2bc';
        ctx.fillRect(colX - 1, 201, 5, 1);
        ctx.fillRect(colX - 1, 219, 5, 1);
      }

      // Central protruding entrance pediment, National Assembly crest & warm grand lobby portal
      ctx.fillStyle = '#cfc2ad';
      ctx.fillRect(cx - 12, 196, 24, 5);
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(cx - 2, 197, 4, 2); // golden emblem crest
      ctx.fillStyle = '#241c18';
      ctx.fillRect(cx - 8, 210, 16, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(cx - 6, 212, 12, 8);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx - 4, 214, 8, 4);

      // 3. Elevated Granite Podium Terrace & Grand Ceremonial Steps (y: 220..227)
      ctx.fillStyle = '#8a7f6f';
      ctx.fillRect(nx - 3, 220, bw + 6, 7);
      ctx.fillStyle = '#c4b69f';
      ctx.fillRect(nx - 2, 220, bw + 4, 3);
      ctx.fillStyle = '#ebe0cc';
      ctx.fillRect(cx - 12, 220, 24, 2);
      ctx.fillStyle = '#d4c6b0';
      ctx.fillRect(cx - 14, 222, 28, 2);
      ctx.fillStyle = '#b5a690';
      ctx.fillRect(cx - 16, 224, 32, 3);

      // Flanking manicured Yeouido park pines beside National Assembly terrace
      const treeXs = [nx - 6, nx + bw + 2];
      for (let i = 0; i < 2; i++) {
        const tx = treeXs[i];
        ctx.fillStyle = '#182b16';
        ctx.fillRect(tx, 219, 7, 8);
        ctx.fillStyle = '#3a5429';
        ctx.fillRect(tx + 1, 218, 5, 6);
        ctx.fillStyle = '#8da352';
        ctx.fillRect(tx + 1, 218, 3, 2);
      }

      // Soft oxidized-teal & warm granite reflection on Han River water below
      if (sky) {
        sky.drawWaterReflection(ctx, nx + 10, 240, bw - 20, 16, '#88b8b0', 0.24, 192);
      }
    }

    // East north-bank stepped tower (soft slate-teal glass tint)
    ctx.fillStyle = '#6f858c';
    ctx.fillRect(735, 204, 15, 23);
    ctx.fillStyle = '#9bb5bd';
    ctx.fillRect(736, 205, 10, 22);
    ctx.fillStyle = '#c9dfe3';
    ctx.fillRect(736, 205, 1, 22);
    ctx.fillStyle = '#f2d99b';
    for (let ny = 208; ny < 224; ny += 4) {
      ctx.fillRect(738, ny, 2, 2);
      ctx.fillRect(742, ny, 2, 2);
    }
  }

  function drawSebitseomComplex(ctx, p, du, sky) {
    // Illuminated floating pedestrian walkways with side lamps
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
      // Tiny bridge deck bollard lights
      const mx = Math.round((x1 + x2) * 0.5);
      const my = Math.round((y1 + y2) * 0.5);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(mx - 1, my - 2, 2, 1);
    }

    const drawFloatingIsland = (cx, cy, rx, ry, h, domeCol, accentCol) => {
      // Shimmering water reflection below floating island
      if (sky) sky.drawWaterReflection(ctx, cx - rx, cy + ry + 2, rx * 2, 16, accentCol, 0.34, cx);

      ctx.fillStyle = 'rgba(247, 214, 150, 0.24)';
      du.fillPixelEllipse(ctx, cx, cy + 9, rx + 7, ry + 2);

      // Floating pontoon deck & wooden promenade rim
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, cy + 3, rx + 3, ry + 3);
      ctx.fillStyle = '#5c6a6e';
      du.fillPixelEllipse(ctx, cx, cy + 2, rx + 1, ry + 1);
      ctx.fillStyle = '#d6c8b2';
      du.fillPixelEllipse(ctx, cx, cy, rx, ry);
      ctx.fillStyle = '#a8967c';
      du.fillPixelEllipse(ctx, cx, cy, rx - 3, Math.max(2, ry - 2));

      // Architectural glass pavilion with glowing ribs & curved roof petal
      const drx = Math.floor(rx * 0.78);
      const dry = Math.floor(ry * 0.85);
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, cy - h, drx + 2, dry + 2);
      ctx.fillRect(cx - drx - 2, cy - h, (drx + 2) * 2, h);

      const irx = Math.floor(rx * 0.76);
      ctx.fillStyle = '#2a4650';
      ctx.fillRect(cx - irx, cy - h + 1, irx * 2, h - 1);
      ctx.fillStyle = domeCol;
      du.fillPixelEllipse(ctx, cx, cy - h, irx, Math.floor(ry * 0.8));

      // Mullioned glowing interior windows + sunlit specular bars
      for (let gx = cx - Math.floor(rx * 0.62); gx <= cx + Math.floor(rx * 0.56); gx += 5) {
        ctx.fillStyle = accentCol;
        ctx.fillRect(gx, cy - h + 3, 3, Math.max(3, h - 4));
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(gx, cy - h + 3, 1, 2);
      }
      ctx.fillStyle = '#fff3d1';
      du.fillPixelEllipse(ctx, cx - 2, cy - h - 2, Math.floor(rx * 0.44), Math.max(2, Math.floor(ry * 0.42)));
      // Tiny waterfront railing specks on pontoon deck
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(cx - rx + 3, cy, 2, 1);
      ctx.fillRect(cx + rx - 5, cy, 2, 1);
    };

    drawFloatingIsland(188, 268, 26, 10, 13, '#e0a96b', '#fae29e'); // Gavit
    drawFloatingIsland(248, 262, 24, 9,  11, '#78b0b3', '#f7d88f'); // Chavit
    drawFloatingIsland(302, 268, 19, 8,   9, '#d6836b', '#fce5a8'); // Solvit

    // Yevit LED Media Stage with truss speakers & warm stage glow
    ctx.fillStyle = 'rgba(30, 52, 58, 0.5)';
    ctx.fillRect(204, 291, 46, 7);
    ctx.fillStyle = p.outline;
    ctx.fillRect(200, 271, 52, 21);
    ctx.fillStyle = '#2a3d45';
    ctx.fillRect(202, 273, 48, 15);
    ctx.fillStyle = '#5c4b3c';
    ctx.fillRect(202, 287, 48, 3);
    // Twin side speaker stacks
    ctx.fillStyle = '#1b2429';
    ctx.fillRect(203, 275, 4, 11);
    ctx.fillRect(245, 275, 4, 11);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(208, 274, 36, 2);
    ctx.fillStyle = '#e8c47a';
    ctx.fillRect(209, 277, 34, 9);
    ctx.fillStyle = '#78b8b8';
    ctx.fillRect(211, 278, 11, 6);
    ctx.fillStyle = '#e07a64';
    ctx.fillRect(224, 278, 16, 6);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(213, 280, 6, 1);
    ctx.fillRect(227, 280, 10, 1);

    // Festive pennant garland
    const gCols = ['#e67863', '#f5cf6e', '#74bfb8', '#e38ca8', '#9bc269'];
    ctx.fillStyle = '#29211b';
    ctx.fillRect(184, 248, 124, 1);
    for (let gx = 188; gx < 306; gx += 7) {
      ctx.fillStyle = gCols[(gx / 7) % gCols.length];
      ctx.fillRect(gx, 249, 4, 3);
    }

    // Floating Hangang Riverfront Concert & Festival Deck (x: 468..626, y: 238..265)
    {
      const dx = 468;
      const dy = 238;
      const dw = 158;
      const dh = 26;

      // 1. Shimmering Golden & Aqua Water Reflection beneath the floating pontoon deck
      if (sky) {
        sky.drawWaterReflection(ctx, dx + 4, dy + dh + 1, dw - 8, 12, '#ffe08f', 0.28, 540);
      }

      // 2. Two Illuminated Connecting Boardwalk Bridges from North Bank Promenade (y=236) onto Floating Deck
      const ramps = [492, 588];
      for (let i = 0; i < ramps.length; i++) {
        const rx = ramps[i];
        ctx.fillStyle = p.outline;
        ctx.fillRect(rx - 1, 234, 18, 6);
        ctx.fillStyle = '#c9b89e';
        ctx.fillRect(rx, 235, 16, 4);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(rx, 235, 2, 1);
        ctx.fillRect(rx + 14, 235, 2, 1);
      }

      // 3. Floating Steel Pontoon Hull, Slatted Timber Deck & Perimeter LED Railing
      ctx.fillStyle = p.outline;
      ctx.fillRect(dx - 1, dy - 1, dw + 2, dh + 2);
      // Shaded steel floating pontoon side wall resting on river surface
      ctx.fillStyle = '#33464f';
      ctx.fillRect(dx, dy + dh - 5, dw, 5);
      ctx.fillStyle = '#5c7580';
      ctx.fillRect(dx, dy + dh - 5, dw, 1);
      // Warm slatted wooden festival plaza deck
      ctx.fillStyle = '#c4b299';
      ctx.fillRect(dx, dy, dw, dh - 5);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(dx, dy, dw, 2);
      // Crisp wooden boardwalk plank seams & stone center plaza inlay
      ctx.fillStyle = '#9c8b75';
      for (let px = dx + 10; px < dx + dw; px += 10) ctx.fillRect(px, dy + 2, 1, dh - 7);
      ctx.fillRect(dx, dy + 11, dw, 1);
      // Subtle inlaid dark slate dance/audience plaza zone in front of stage
      ctx.fillStyle = '#8f8170';
      ctx.fillRect(dx + 16, dy + 12, 82, 9);
      ctx.fillStyle = '#b3a38d';
      ctx.fillRect(dx + 18, dy + 13, 78, 7);

      // Perimeter safety railing posts & glowing warm deck edge LED lights
      for (let lx = dx + 3; lx < dx + dw - 2; lx += 7) {
        ctx.fillStyle = '#241c18';
        ctx.fillRect(lx, dy + dh - 7, 1, 3);
        ctx.fillStyle = (lx % 14 === 0) ? '#fff8de' : '#ffe08f';
        ctx.fillRect(lx, dy + dh - 5, 2, 1);
      }

      // 4. Grand Arched Waterfront Concert Stage (x: 484..558, y: 224..251)
      const sx = 484, sy = 224, sw = 74;
      // Arched acoustic truss shell & roof canopy
      ctx.fillStyle = p.outline;
      ctx.fillRect(sx, sy + 5, sw, 21);
      du.fillPoly(ctx, [[sx - 2, sy + 6], [sx + 14, sy], [sx + sw - 14, sy], [sx + sw + 2, sy + 6]]);
      ctx.fillStyle = '#2c424d';
      du.fillPoly(ctx, [[sx, sy + 6], [sx + 15, sy + 1], [sx + sw - 15, sy + 1], [sx + sw, sy + 6]]);
      ctx.fillStyle = '#5c828c';
      du.fillPoly(ctx, [[sx + 6, sy + 5], [sx + 16, sy + 2], [sx + sw - 16, sy + 2], [sx + sw - 6, sy + 5]]);
      ctx.fillStyle = '#b8d9db';
      ctx.fillRect(sx + 16, sy + 2, sw - 32, 1);

      // Stage interior backing & glowing LED concert screen
      ctx.fillStyle = '#1b2429';
      ctx.fillRect(sx + 2, sy + 7, sw - 4, 15);
      // Twin left & right line-array speaker towers
      ctx.fillStyle = '#14181a';
      ctx.fillRect(sx + 2, sy + 7, 6, 15);
      ctx.fillRect(sx + sw - 8, sy + 7, 6, 15);
      ctx.fillStyle = '#5eb0b5';
      ctx.fillRect(sx + 4, sy + 9, 2, 2);
      ctx.fillRect(sx + 4, sy + 13, 2, 2);
      ctx.fillRect(sx + sw - 6, sy + 9, 2, 2);
      ctx.fillRect(sx + sw - 6, sy + 13, 2, 2);

      // Warm backlit concert screen backdrop
      ctx.fillStyle = '#2a3d47';
      ctx.fillRect(sx + 10, sy + 8, sw - 20, 11);
      ctx.fillStyle = '#e89668';
      ctx.fillRect(sx + 12, sy + 10, sw - 24, 6);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(sx + 16, sy + 11, sw - 32, 3);
      // Overhead stage rig spotlight bar
      ctx.fillStyle = '#fff8de';
      for (let lx = sx + 12; lx < sx + sw - 12; lx += 8) ctx.fillRect(lx, sy + 7, 3, 1);

      // Elevated wooden performance platform & 4 miniature band performers
      ctx.fillStyle = '#6e4e38';
      ctx.fillRect(sx + 4, sy + 21, sw - 8, 4);
      ctx.fillStyle = '#b8885e';
      ctx.fillRect(sx + 4, sy + 21, sw - 8, 1);
      // Band members (guitarist, lead singer, bassist, keyboardist)
      const bandPts = [
        [sx + 20, '#d96452'],
        [sx + 34, '#fff4da'],
        [sx + 46, '#5eb0b5'],
        [sx + 56, '#e8c468']
      ];
      for (let b = 0; b < bandPts.length; b++) {
        const bx = bandPts[b][0];
        ctx.fillStyle = '#16110e';
        ctx.fillRect(bx, sy + 16, 3, 5);
        ctx.fillStyle = '#ecc29a';
        ctx.fillRect(bx + 1, sy + 16, 1, 2);
        ctx.fillStyle = bandPts[b][1];
        ctx.fillRect(bx + 1, sy + 18, 1, 3);
      }

      // 5. Two Festive Night-Market Pop-up Booths on Right Wing of Floating Deck (x: 566..618)
      const booths = [
        { x: 566, col: '#d96452' },
        { x: 594, col: '#5eb0b5' }
      ];
      for (let i = 0; i < booths.length; i++) {
        const b = booths[i];
        ctx.fillStyle = p.outline;
        ctx.fillRect(b.x, dy - 1, 22, 14);
        // Striped tent awning
        for (let ax = 0; ax < 20; ax += 4) {
          ctx.fillStyle = ((ax >> 2) & 1) === 0 ? b.col : '#fff4da';
          ctx.fillRect(b.x + 1 + ax, dy, 4, 4);
        }
        // Glowing warm booth interior & counter
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(b.x + 2, dy + 5, 18, 5);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(b.x + 6, dy + 5, 2, 1);
        ctx.fillRect(b.x + 14, dy + 5, 2, 1);
        ctx.fillStyle = '#7a5038';
        ctx.fillRect(b.x + 2, dy + 10, 18, 2);
      }

      // 6. Overhead Festive String-Light & Pennant Flag Garland across Deck
      const fCols = ['#e67863', '#f5cf6e', '#74bfb8', '#e38ca8', '#9bc269'];
      ctx.fillStyle = '#241c18';
      ctx.fillRect(dx + 4, dy - 2, dw - 8, 1);
      for (let fx = dx + 6; fx < dx + dw - 6; fx += 7) {
        ctx.fillStyle = fCols[(fx / 7 | 0) % fCols.length];
        ctx.fillRect(fx, dy - 1, 3, 2);
      }

      // 7. Lively Cheering Festival Crowd gathered on the Floating Deck
      const specCols = ['#f2dfc0', '#d96452', '#5eb0b5', '#e8c468', '#d4829c', '#8eb56c'];
      const specPts = [
        [476, 255], [483, 256], [490, 254], [496, 257], [502, 254], [508, 256], [514, 253],
        [520, 257], [526, 254], [532, 256], [538, 253], [544, 257], [550, 254], [556, 256],
        [494, 259], [505, 259], [517, 259], [529, 259], [541, 259], [553, 259],
        [568, 255], [576, 256], [585, 254], [596, 256], [606, 255], [615, 257]
      ];
      for (let i = 0; i < specPts.length; i++) {
        const cx = specPts[i][0];
        const cy = specPts[i][1];
        ctx.fillStyle = '#16110e';
        ctx.fillRect(cx, cy - 3, 3, 4);
        ctx.fillStyle = specCols[i % specCols.length];
        ctx.fillRect(cx + 1, cy - 2, 1, 2);
      }
    }

    // Illuminated Han River Sightseeing Cruise Ferry moored near Banpo
    {
      const fx = 426, fy = 286;
      if (sky) sky.drawWaterReflection(ctx, fx + 2, fy + 16, 46, 10, '#fae09e', 0.32, 88);
      // Wake trail
      ctx.fillStyle = '#d4eee8';
      ctx.fillRect(fx - 12, fy + 13, 10, 1);
      ctx.fillRect(fx - 7, fy + 15, 6, 1);
      // Hull & double-deck illuminated cabin
      ctx.fillStyle = p.outline;
      ctx.fillRect(fx, fy + 7, 50, 9);
      ctx.fillRect(fx + 5, fy + 1, 38, 7);
      ctx.fillRect(fx + 14, fy - 3, 18, 5);
      ctx.fillStyle = '#2d4652';
      ctx.fillRect(fx + 1, fy + 11, 48, 4);
      ctx.fillStyle = '#f5e4c4';
      ctx.fillRect(fx + 2, fy + 8, 46, 3);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(fx + 2, fy + 10, 46, 1);
      // Upper glowing deck windows
      ctx.fillStyle = '#385259';
      ctx.fillRect(fx + 6, fy + 2, 36, 6);
      for (let wx = fx + 8; wx < fx + 39; wx += 5) {
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(wx, fy + 3, 3, 3);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx, fy + 3, 1, 1);
      }
      // Bridge & warm string lights on upper sun-deck
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(fx + 15, fy - 2, 16, 4);
      ctx.fillStyle = '#7ba8ab';
      ctx.fillRect(fx + 17, fy - 1, 12, 2);
      ctx.fillStyle = '#ffe08f';
      for (let lx = fx + 7; lx < fx + 41; lx += 6) ctx.fillRect(lx, fy + 1, 2, 1);
    }
  }

  function drawItaewonAndMosque(ctx, p, du, arch) {
    // 1) European Mansard Corner Bistro (x: 2..36) — Brick/Stone + Scalloped Awning + Interior + CAFE Sign
    {
      const x = 2, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 35, 34, 35);
      ctx.fillRect(x + 2, y - 43, 30, 9);
      // Mansard slate roof with sunlit tile ribs & dormer
      ctx.fillStyle = '#36524b';
      ctx.fillRect(x + 3, y - 42, 28, 8);
      ctx.fillStyle = '#53786f';
      for (let rx = x + 5; rx < x + 30; rx += 4) ctx.fillRect(rx, y - 41, 1, 6);
      ctx.fillStyle = p.outline;
      ctx.fillRect(x + 12, y - 41, 10, 7);
      ctx.fillStyle = '#f5e1be';
      ctx.fillRect(x + 13, y - 40, 8, 5);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 14, y - 39, 6, 3);
      // Warm cream stucco front + shaded side + stone quoins + cornice
      ctx.fillStyle = '#d4c3a8';
      ctx.fillRect(x + 1, y - 34, 27, 33);
      ctx.fillStyle = '#9e8d75';
      ctx.fillRect(x + 28, y - 34, 5, 33);
      ctx.fillStyle = '#f5e1be';
      ctx.fillRect(x + 1, y - 34, 27, 1);
      ctx.fillRect(x + 1, y - 19, 27, 1);
      // 2F arched windows with shutters & warm interiors
      for (let wx = x + 4; wx <= x + 17; wx += 12) {
        ctx.fillStyle = '#241c18';
        ctx.fillRect(wx, y - 30, 8, 9);
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(wx + 1, y - 29, 6, 2);
        ctx.fillStyle = '#ffe296';
        ctx.fillRect(wx + 1, y - 27, 6, 5);
        ctx.fillStyle = '#3b2418';
        ctx.fillRect(wx + 4, y - 29, 1, 7);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx + 2, y - 28, 1, 1);
        ctx.fillStyle = '#f5e1be';
        ctx.fillRect(wx - 1, y - 21, 10, 1);
      }
      // 1F warm bistro storefront + interior counter + pendant lamps + door
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 3, y - 14, 23, 13);
      ctx.fillStyle = '#4f3828';
      ctx.fillRect(x + 4, y - 13, 21, 3);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 10, 14, 8);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(x + 7, y - 11, 2, 1);
      ctx.fillRect(x + 13, y - 11, 2, 1);
      ctx.fillStyle = '#7a5038';
      ctx.fillRect(x + 4, y - 5, 14, 3);
      ctx.fillStyle = '#385259';
      ctx.fillRect(x + 19, y - 13, 6, 12);
      ctx.fillStyle = '#8cc4c2';
      ctx.fillRect(x + 20, y - 12, 4, 6);
      // 3D Scalloped red/cream striped awning + cast shadow
      ctx.fillStyle = '#16110e';
      ctx.fillRect(x + 2, y - 14, 25, 2);
      for (let ax = 0; ax < 24; ax += 3) {
        ctx.fillStyle = (((ax / 3) | 0) & 1) === 0 ? '#bd4e3a' : '#f5e1be';
        ctx.fillRect(x + 3 + ax, y - 18, 3, 4);
      }
      // Tiny sidewalk potted plant
      ctx.fillStyle = '#3a5429'; ctx.fillRect(x + 1, y - 5, 3, 4);
      ctx.fillStyle = '#8da352'; ctx.fillRect(x + 1, y - 6, 2, 2);
    }

    // 2) Stacked Shipping-Container Pop-up Café (x: 40..72) — Corrugated Ribs + Rooftop String Lights
    {
      const x = 40, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 17, 32, 17);
      ctx.fillStyle = '#c98e49';
      ctx.fillRect(x + 1, y - 16, 30, 15);
      // Corrugated steel vertical ribs
      ctx.fillStyle = '#9e6b31';
      for (let rx = x + 3; rx < x + 30; rx += 3) ctx.fillRect(rx, y - 15, 1, 13);
      // 1F warm glowing coffee bar window + timber door
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 3, y - 13, 16, 11);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 11, 14, 8);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(x + 7, y - 11, 2, 1);
      ctx.fillRect(x + 13, y - 11, 2, 1);
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(x + 4, y - 6, 14, 3);
      ctx.fillStyle = '#2d464f';
      ctx.fillRect(x + 21, y - 13, 8, 12);
      ctx.fillStyle = '#8cc4c2';
      ctx.fillRect(x + 22, y - 12, 6, 5);
      // Upper offset teal container with panoramic lounge glass
      ctx.fillStyle = p.outline;
      ctx.fillRect(x + 3, y - 31, 29, 15);
      ctx.fillStyle = '#3f686e';
      ctx.fillRect(x + 4, y - 30, 27, 13);
      ctx.fillStyle = '#2b4a4f';
      for (let rx = x + 5; rx < x + 30; rx += 3) ctx.fillRect(rx, y - 29, 1, 11);
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 6, y - 27, 20, 8);
      ctx.fillStyle = '#8cc4c2';
      ctx.fillRect(x + 7, y - 26, 18, 6);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 9, y - 23, 14, 3);
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 15, y - 26, 1, 6);
      // Rooftop terrace railing + Edison bulb garland
      ctx.fillStyle = p.outline;
      ctx.fillRect(x + 4, y - 35, 1, 5);
      ctx.fillRect(x + 29, y - 35, 1, 5);
      ctx.fillRect(x + 4, y - 34, 26, 1);
      for (let lx = x + 5; lx < x + 29; lx += 4) {
        ctx.fillStyle = (lx % 8 === 0) ? '#fff8de' : '#ffe08f';
        ctx.fillRect(lx, y - 33, 2, 2);
      }
    }

    // 3) Stepped-Parapet Red-Brick LP Bar & Pub (x: 76..112) — Running-Bond Brick + "BAR" Sign + Blade Neon
    {
      const x = 76, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 39, 34, 39);
      ctx.fillRect(x + 6, y - 44, 22, 6);
      ctx.fillStyle = '#994c3b';
      ctx.fillRect(x + 1, y - 38, 26, 37);
      ctx.fillRect(x + 7, y - 43, 16, 6);
      ctx.fillStyle = '#5c2d22';
      ctx.fillRect(x + 27, y - 38, 6, 37);
      // Brick courses & stone parapet trim
      ctx.fillStyle = '#78392b';
      for (let by = y - 35; by < y - 16; by += 3) ctx.fillRect(x + 2, by, 24, 1);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(x + 7, y - 43, 16, 1);
      ctx.fillRect(x + 1, y - 38, 26, 1);
      // 2F warm arched pub windows
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 4, y - 34, 8, 8);
      ctx.fillRect(x + 16, y - 34, 8, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 5, y - 32, 6, 5);
      ctx.fillRect(x + 17, y - 32, 6, 5);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(x + 6, y - 33, 1, 1);
      ctx.fillRect(x + 18, y - 33, 1, 1);
      // Signboard ("BAR") with spotlights
      ctx.fillStyle = '#16110e';
      ctx.fillRect(x + 3, y - 24, 22, 7);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(x + 4, y - 23, 20, 5);
      arch.drawMicroText(ctx, 'BAR', x + 9, y - 23, '#fff8de');
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(x + 6, y - 25, 2, 1);
      ctx.fillRect(x + 20, y - 25, 2, 1);
      // 1F cozy LP bar window & interior shelves
      ctx.fillStyle = '#241a15';
      ctx.fillRect(x + 3, y - 15, 22, 14);
      ctx.fillStyle = '#f5c76e';
      ctx.fillRect(x + 5, y - 13, 18, 11);
      ctx.fillStyle = '#6b3e30';
      ctx.fillRect(x + 5, y - 6, 18, 4);
      ctx.fillStyle = '#3b2418';
      ctx.fillRect(x + 14, y - 13, 1, 11);
      // Vertical glowing teal neon blade sign
      ctx.fillStyle = '#16110e';
      ctx.fillRect(x + 33, y - 34, 6, 17);
      ctx.fillStyle = '#70d4ce';
      ctx.fillRect(x + 34, y - 33, 4, 15);
      ctx.fillStyle = '#16110e';
      ctx.fillRect(x + 35, y - 31, 2, 2);
      ctx.fillRect(x + 35, y - 26, 2, 2);
      ctx.fillRect(x + 35, y - 21, 2, 2);
    }

    // 4) Sloped-Gable Stucco Bakery & Gelato House (x: 116..148)
    {
      const x = 116, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 29, 30, 29);
      du.fillPoly(ctx, [[x - 2, y - 27], [x + 15, y - 41], [x + 32, y - 27]]);
      ctx.fillStyle = '#b56348';
      du.fillPoly(ctx, [[x, y - 27], [x + 15, y - 39], [x + 30, y - 27]]);
      ctx.fillStyle = '#d47c5d';
      du.fillPoly(ctx, [[x + 2, y - 27], [x + 15, y - 38], [x + 15, y - 27]]);
      // Cream plaster wall + shaded side + wood half-timber trim
      ctx.fillStyle = '#e6d7be';
      ctx.fillRect(x + 1, y - 27, 24, 26);
      ctx.fillStyle = '#b3a38c';
      ctx.fillRect(x + 25, y - 27, 4, 26);
      ctx.fillStyle = '#6b4934';
      ctx.fillRect(x + 1, y - 27, 24, 1);
      // 2F attic window with flower box
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 7, y - 25, 12, 8);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 8, y - 24, 10, 6);
      ctx.fillStyle = '#5c4232';
      ctx.fillRect(x + 12, y - 24, 1, 6);
      ctx.fillStyle = '#3a5429';
      ctx.fillRect(x + 8, y - 18, 10, 2);
      // Scalloped golden/cream bakery awning + cast shadow
      ctx.fillStyle = '#16110e';
      ctx.fillRect(x + 2, y - 12, 22, 2);
      for (let ax = 0; ax < 22; ax += 3) {
        ctx.fillStyle = (((ax / 3) | 0) & 1) === 0 ? '#de9c54' : '#fff5e0';
        ctx.fillRect(x + 2 + ax, y - 16, 3, 4);
      }
      // 1F pastry display showcase + glowing oven interior
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 2, y - 11, 21, 10);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 3, y - 10, 13, 8);
      ctx.fillStyle = '#b56348';
      ctx.fillRect(x + 4, y - 5, 4, 2);
      ctx.fillRect(x + 10, y - 5, 4, 2);
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(x + 17, y - 10, 5, 9);
    }

    // 5) Glass-Front Rooftop Lounge & Boutique Gallery (x: 151..188)
    {
      const x = 151, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 39, 36, 39);
      ctx.fillStyle = '#3b454a';
      ctx.fillRect(x + 1, y - 38, 34, 37);
      ctx.fillStyle = '#798f91';
      ctx.fillRect(x + 1, y - 38, 34, 2);
      // 2F panoramic gallery glass with glowing interiors & pendant lamps
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 3, y - 34, 30, 14);
      ctx.fillStyle = '#456b73';
      ctx.fillRect(x + 4, y - 33, 28, 4);
      ctx.fillStyle = '#f2c97e';
      ctx.fillRect(x + 4, y - 29, 28, 8);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(x + 8, y - 31, 2, 1);
      ctx.fillRect(x + 18, y - 31, 2, 1);
      ctx.fillRect(x + 26, y - 31, 2, 1);
      // 1F warm glowing café lounge
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 3, y - 17, 30, 15);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(x + 4, y - 15, 28, 12);
      ctx.fillStyle = '#6b4934';
      ctx.fillRect(x + 4, y - 7, 28, 4);
      // Crisp vertical steel curtain-wall mullions
      ctx.fillStyle = '#253136';
      ctx.fillRect(x + 13, y - 35, 2, 33);
      ctx.fillRect(x + 23, y - 35, 2, 33);
      // Rooftop pergola awning, potted greenery & Edison lights
      ctx.fillStyle = p.outline;
      ctx.fillRect(x + 5, y - 45, 16, 6);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(x + 6, y - 44, 14, 4);
      ctx.fillStyle = '#f5e1be';
      ctx.fillRect(x + 9, y - 44, 3, 4);
      ctx.fillRect(x + 15, y - 44, 3, 4);
      ctx.fillStyle = '#3a5429';
      ctx.fillRect(x + 24, y - 42, 7, 4);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(x + 25, y - 43, 4, 2);
      for (let lx = x + 3; lx < x + 34; lx += 4) {
        ctx.fillStyle = (lx % 8 === 0) ? '#fff8de' : '#ffe08f';
        ctx.fillRect(lx, y - 40, 2, 2);
      }
    }

    // 6) Cozy Kebab / Taco Corner Shop (x: 191..220)
    {
      const x = 191, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 30, 28, 30);
      ctx.fillStyle = '#b87654';
      ctx.fillRect(x + 1, y - 29, 22, 28);
      ctx.fillStyle = '#784a34';
      ctx.fillRect(x + 23, y - 29, 4, 28);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(x + 1, y - 29, 22, 1);
      // 2F framed window with warm interior & sill
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 4, y - 25, 16, 7);
      ctx.fillStyle = '#f2d98d';
      ctx.fillRect(x + 5, y - 24, 14, 5);
      ctx.fillStyle = '#5c3c28';
      ctx.fillRect(x + 11, y - 24, 1, 5);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(x + 3, y - 18, 18, 1);
      // Striped teal/cream awning + warm serving window
      for (let ax = 0; ax < 22; ax += 4) {
        ctx.fillStyle = ((ax >> 2) & 1) === 0 ? '#456b73' : '#f5e1be';
        ctx.fillRect(x + 1 + ax, y - 16, 4, 4);
      }
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 2, y - 12, 20, 11);
      ctx.fillStyle = '#fae2a2';
      ctx.fillRect(x + 3, y - 11, 18, 8);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(x + 5, y - 6, 5, 2);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(x + 12, y - 6, 5, 2);
    }

    // 7) Sloped-Roof Corner Wine Bar east of Mosque (x: 286..324)
    {
      const x = 286, y = 412;
      ctx.fillStyle = p.outline;
      ctx.fillRect(x, y - 34, 36, 34);
      ctx.fillStyle = '#594246';
      ctx.fillRect(x + 1, y - 28, 29, 27);
      ctx.fillStyle = '#38292c';
      ctx.fillRect(x + 30, y - 28, 5, 27);
      ctx.fillStyle = '#2d464d';
      ctx.fillRect(x - 1, y - 34, 38, 6);
      ctx.fillStyle = '#6e969e';
      ctx.fillRect(x, y - 33, 36, 1);
      // 2F warm wine-bar windows
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 4, y - 25, 9, 6);
      ctx.fillRect(x + 17, y - 25, 9, 6);
      ctx.fillStyle = '#f5d489';
      ctx.fillRect(x + 5, y - 24, 7, 4);
      ctx.fillRect(x + 18, y - 24, 7, 4);
      // Striped crimson/cream awning & warm glowing 1F bar
      for (let ax = 0; ax < 24; ax += 4) {
        ctx.fillStyle = ((ax >> 2) & 1) === 0 ? '#bd4e3a' : '#f5e1be';
        ctx.fillRect(x + 3 + ax, y - 17, 4, 4);
      }
      ctx.fillStyle = '#241c18';
      ctx.fillRect(x + 3, y - 13, 24, 12);
      ctx.fillStyle = '#f5d489';
      ctx.fillRect(x + 4, y - 12, 22, 9);
      ctx.fillStyle = '#593927';
      ctx.fillRect(x + 4, y - 6, 22, 3);
      // Rooftop Edison bulbs
      for (let lx = x + 2; lx < x + 34; lx += 5) {
        ctx.fillStyle = (lx % 10 === 0) ? '#fff8de' : '#ffe08f';
        ctx.fillRect(lx, y - 36, 2, 2);
      }
    }

    // Iconic Seoul Central Mosque (Itaewon) — Ribbed Dome, Twin Sherefe Minarets & Arched Portico
    {
      const mx = 224, my = 412;
      // Twin minarets with carved balcony rings (sherefe) & teal conical caps
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx, my - 48, 8, 48);
      ctx.fillRect(mx + 49, my - 48, 8, 48);
      ctx.fillStyle = '#ede2cc';
      ctx.fillRect(mx + 1, my - 47, 4, 46);
      ctx.fillRect(mx + 50, my - 47, 4, 46);
      ctx.fillStyle = '#c4b69f';
      ctx.fillRect(mx + 5, my - 47, 2, 46);
      ctx.fillRect(mx + 54, my - 47, 2, 46);
      // Minaret balconies (sherefe)
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(mx - 1, my - 37, 10, 3);
      ctx.fillRect(mx + 48, my - 37, 10, 3);
      ctx.fillStyle = '#786958';
      ctx.fillRect(mx - 1, my - 34, 10, 1);
      ctx.fillRect(mx + 48, my - 34, 10, 1);
      // Minaret teal caps & golden finials
      ctx.fillStyle = '#456b73';
      ctx.fillRect(mx + 2, my - 53, 4, 6);
      ctx.fillRect(mx + 51, my - 53, 4, 6);
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(mx + 3, my - 56, 2, 3);
      ctx.fillRect(mx + 52, my - 56, 2, 3);

      // Main sanctuary facade + geometric frieze + granite steps
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx + 8, my - 27, 41, 27);
      ctx.fillStyle = '#e6dac4';
      ctx.fillRect(mx + 9, my - 26, 30, 25);
      ctx.fillStyle = '#b8aa94';
      ctx.fillRect(mx + 39, my - 26, 9, 25);
      // Turquoise geometric frieze band below roofline
      ctx.fillStyle = '#456b73';
      ctx.fillRect(mx + 9, my - 24, 39, 3);
      ctx.fillStyle = '#e3b664';
      for (let fx = mx + 11; fx < mx + 46; fx += 4) ctx.fillRect(fx, my - 23, 2, 1);

      // Pointed horseshoe-arch arcade windows with warm interior glow
      for (let ax = mx + 12; ax <= mx + 34; ax += 7) {
        ctx.fillStyle = '#2a4654';
        ctx.fillRect(ax, my - 17, 5, 11);
        ctx.fillRect(ax + 1, my - 18, 3, 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(ax + 1, my - 15, 3, 8);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(ax + 2, my - 14, 1, 2);
      }
      // Entrance steps
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(mx + 20, my - 3, 17, 3);

      // Ribbed Golden-Ivory Central Dome + Crescent Finial
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, mx + 28, my - 28, 16, 12);
      ctx.fillStyle = '#d6c8b2';
      du.fillPixelEllipse(ctx, mx + 28, my - 28, 14, 10);
      ctx.fillStyle = '#f5ebd6';
      du.fillPixelEllipse(ctx, mx + 26, my - 29, 11, 8);
      ctx.fillStyle = '#fff8de';
      du.fillPixelEllipse(ctx, mx + 24, my - 31, 5, 4);
      // Golden dome base collar & spire
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(mx + 15, my - 27, 27, 2);
      ctx.fillRect(mx + 27, my - 43, 2, 6);
      ctx.fillRect(mx + 26, my - 44, 4, 1);
    }
  }

  function drawHaebangchonAndHyatt(ctx, p, mu, du, arch, terrain) {
    // ========================================================================
    // 1. ITAEWON GLOBAL VILLAGE FESTIVAL (x 0..292, y 425..495)
    // Car-free Global Food & Culture Street, Country Booths, World Flag Garlands,
    // Cultural Performance Stage & Bold Center Ground Inlay "ITAEWON"
    // ========================================================================
    {
      // 1a. Warm Pedestrian Festival Plaza Paving (replacing upper hillside villas & alleys)
      ctx.fillStyle = '#5e5549';
      du.fillPoly(ctx, [[0, 424], [292, 424], [282, 496], [0, 496]]);
      ctx.fillStyle = '#9e907c';
      du.fillPoly(ctx, [[0, 425], [290, 425], [280, 494], [0, 494]]);
      // Brighter central festival promenade band & subtle flagstone paving grid
      ctx.fillStyle = '#b8a992';
      ctx.fillRect(0, 448, 282, 28);
      ctx.fillStyle = '#8a7c69';
      for (let gx = 12; gx < 280; gx += 16) {
        ctx.fillRect(gx, 426, 1, 68);
      }
      ctx.fillRect(0, 448, 282, 1);
      ctx.fillRect(0, 475, 280, 1);

      // 1b. Bold Center Ground Typography Plaque: "ITAEWON" (x: 92..192, y: 453..471)
      {
        const bx = 94, by = 453, bw = 96, bh = 18;
        ctx.fillStyle = '#6e6355';
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = '#cfc0a8';
        ctx.fillRect(bx + 1, by + 1, bw - 2, bh - 2);
        ctx.fillStyle = '#857766';
        ctx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
        // Subtle decorative crimson/gold festival side accent strips flanking "ITAEWON"
        ctx.fillStyle = '#bd4e3a';
        ctx.fillRect(bx + 3, by + 3, 2, bh - 6);
        ctx.fillRect(bx + bw - 5, by + 3, 2, bh - 6);
        ctx.fillStyle = '#e8c468';
        ctx.fillRect(bx + 6, by + bh - 4, bw - 12, 1);

        // Crisp 2x-scale PixelFont "ITAEWON" inlaid on the festival plaza floor!
        const pf = PixelCity.PixelFont;
        if (pf && pf.drawText) {
          pf.drawText(ctx, 'ITAEWON', bx + Math.floor(bw * 0.5), by + 4, {
            scale: 2, gap: 2, align: 'center', color: '#fff5dc', outlineColor: '#241c18'
          });
        } else {
          arch.drawMicroText(ctx, 'ITAEWON', bx + 26, by + 6, '#fff5dc');
        }
      }

      // Helper: Draw a Detailed Country Festival Booth with National Flag, Striped Canopy & World Food Display
      const drawCountryBooth = (bx, by, bw, colA, colB, colC, flagA, flagB, flagC, isVerticalFlag) => {
        const bh = 19;
        // Dark crisp pixel silhouette
        ctx.fillStyle = p.outline;
        ctx.fillRect(bx, by, bw, bh);
        // Striped / Tri-color Country Canopy Awning (top 6px)
        const stripeW = Math.max(3, Math.floor((bw - 2) / 3));
        ctx.fillStyle = colA;
        ctx.fillRect(bx + 1, by + 1, stripeW, 5);
        ctx.fillStyle = colB;
        ctx.fillRect(bx + 1 + stripeW, by + 1, stripeW, 5);
        ctx.fillStyle = colC;
        ctx.fillRect(bx + 1 + stripeW * 2, by + 1, (bw - 2) - stripeW * 2, 5);
        // Sunlit canopy ridge highlight & dark scallop trim
        ctx.fillStyle = '#fff5dc';
        ctx.globalAlpha = 0.35;
        ctx.fillRect(bx + 1, by + 1, bw - 2, 1);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#241c18';
        ctx.fillRect(bx + 1, by + 6, bw - 2, 1);

        // Warm Glowing Booth Interior, Hanging Lights & World Cuisine Counter
        ctx.fillStyle = '#473326';
        ctx.fillRect(bx + 1, by + 7, bw - 2, 11);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(bx + 2, by + 8, bw - 4, 6);
        // Tiny warm pendant lamps inside booth
        ctx.fillStyle = '#fff9e6';
        ctx.fillRect(bx + 5, by + 8, 2, 1);
        ctx.fillRect(bx + bw - 7, by + 8, 2, 1);
        // Vendor silhouette behind food counter
        ctx.fillStyle = '#382921';
        ctx.fillRect(bx + Math.floor(bw * 0.5) - 1, by + 9, 3, 4);
        // Wooden serving counter & colorful international dish plates
        ctx.fillStyle = '#85583a';
        ctx.fillRect(bx + 2, by + 14, bw - 4, 4);
        ctx.fillStyle = '#c49062';
        ctx.fillRect(bx + 2, by + 14, bw - 4, 1);
        ctx.fillStyle = colA;
        ctx.fillRect(bx + 4, by + 13, 3, 2);
        ctx.fillStyle = '#fff5dc';
        ctx.fillRect(bx + 9, by + 13, 3, 2);
        ctx.fillStyle = colC;
        ctx.fillRect(bx + bw - 8, by + 13, 3, 2);

        // Mini National Flag Pole mounted on booth roof!
        const fx = bx + Math.floor(bw * 0.5) - 4;
        ctx.fillStyle = '#16110e';
        ctx.fillRect(fx - 1, by - 6, 1, 7);
        ctx.fillRect(fx, by - 6, 9, 6);
        if (isVerticalFlag) {
          ctx.fillStyle = flagA; ctx.fillRect(fx,     by - 5, 3, 4);
          ctx.fillStyle = flagB; ctx.fillRect(fx + 3, by - 5, 3, 4);
          ctx.fillStyle = flagC; ctx.fillRect(fx + 6, by - 5, 2, 4);
        } else {
          ctx.fillStyle = flagA; ctx.fillRect(fx, by - 5, 8, 2);
          ctx.fillStyle = flagB; ctx.fillRect(fx, by - 3, 8, 1);
          ctx.fillStyle = flagC; ctx.fillRect(fx, by - 2, 8, 1);
        }
      };

      // 1c. Top Row of Global Country Food & Culture Booths (y = 430, flanking Central Cultural Stage!)
      // Korea (KR — Taegeukgi), Mexico (MX), Italy (IT) on left of Stage
      drawCountryBooth(4,   430, 30, '#3665a8', '#f5ebd6', '#c9433c', '#f5f2eb', '#c9433c', '#3665a8', false);
      drawCountryBooth(37,  430, 30, '#387d44', '#f5ebd6', '#c9433c', '#387d44', '#f5f2eb', '#c9433c', true);
      drawCountryBooth(70,  430, 30, '#448c4d', '#f5f2eb', '#bd4638', '#448c4d', '#f5f2eb', '#bd4638', true);

      // 1d. Central Itaewon Cultural Performance & World Dance Main Stage (x: 104..176, y: 425..449)
      {
        const sx = 104, sy = 425, sw = 72, sh = 24;
        ctx.fillStyle = p.outline;
        ctx.fillRect(sx, sy, sw, sh);
        // Steel concert truss roof header & side towers
        ctx.fillStyle = '#334047';
        ctx.fillRect(sx + 1, sy + 1, sw - 2, 4);
        ctx.fillStyle = '#6f828a';
        ctx.fillRect(sx + 2, sy + 1, sw - 4, 1);
        // Truss spotlight bulbs
        for (let lx = sx + 7; lx < sx + sw - 6; lx += 8) {
          ctx.fillStyle = (lx % 16 === 0) ? '#ffe08f' : '#8ef0ec';
          ctx.fillRect(lx, sy + 4, 3, 2);
        }
        // Deep stage backdrop screen + side concert speaker stacks
        ctx.fillStyle = '#1e2c36';
        ctx.fillRect(sx + 2, sy + 5, sw - 4, 14);
        ctx.fillStyle = '#14191c';
        ctx.fillRect(sx + 2, sy + 7, 5, 11);
        ctx.fillRect(sx + sw - 7, sy + 7, 5, 11);
        ctx.fillStyle = '#475257';
        ctx.fillRect(sx + 3, sy + 9, 3, 2);
        ctx.fillRect(sx + 3, sy + 13, 3, 2);
        ctx.fillRect(sx + sw - 6, sy + 9, 3, 2);
        ctx.fillRect(sx + sw - 6, sy + 13, 3, 2);
        // Illuminated Global Festival Backdrop Arch ("GLOBAL" vibe)
        ctx.fillStyle = '#2d4e63';
        ctx.fillRect(sx + 10, sy + 7, sw - 20, 10);
        ctx.fillStyle = '#e87868';
        ctx.fillRect(sx + 14, sy + 8, sw - 28, 3);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(sx + 18, sy + 9, sw - 36, 1);
        // Raised wooden stage deck & apron
        ctx.fillStyle = '#7a5236';
        ctx.fillRect(sx + 1, sy + 19, sw - 2, 4);
        ctx.fillStyle = '#c49062';
        ctx.fillRect(sx + 2, sy + 19, sw - 4, 1);
        // 4 Colorful Multicultural Dancers / Musicians performing on stage!
        const perfCols = ['#f25c66', '#ffe07d', '#6be0d8', '#f594c2'];
        for (let d = 0; d < 4; d++) {
          const dx = sx + 18 + d * 11;
          ctx.fillStyle = '#16110e';
          ctx.fillRect(dx, sy + 13, 4, 6);
          ctx.fillStyle = '#ecc29a';
          ctx.fillRect(dx + 1, sy + 13, 2, 2);
          ctx.fillStyle = perfCols[d];
          ctx.fillRect(dx + 1, sy + 15, 2, 3);
        }
      }

      // Turkey (TR), France (FR), Thailand/India (TH) on right of Stage
      drawCountryBooth(180, 430, 30, '#c43b3b', '#f5ebd6', '#c43b3b', '#c43b3b', '#f5f2eb', '#c43b3b', false);
      drawCountryBooth(213, 430, 30, '#365899', '#f5f2eb', '#c9463d', '#365899', '#f5f2eb', '#c9463d', true);
      drawCountryBooth(246, 430, 30, '#d98a36', '#f5ebd6', '#3d7042', '#d98a36', '#f5f2eb', '#3d7042', false);

      // 1e. Bottom Row of Global Food Booths & Communal Tasting Tables (y = 475..494)
      // USA (US), Japan (JP), Spain (ES), Brazil (BR), Germany (DE), Morocco (MA)
      drawCountryBooth(4,   475, 31, '#365899', '#f5f2eb', '#c9433c', '#365899', '#f5f2eb', '#c9433c', false);
      drawCountryBooth(38,  475, 31, '#f5f2eb', '#c93c3c', '#f5f2eb', '#f5f2eb', '#c93c3c', '#f5f2eb', true);
      // Communal Festival Eating Tables & Colorful Umbrellas (x: 74..98)
      ctx.fillStyle = p.outline; ctx.fillRect(75, 480, 10, 8); ctx.fillRect(88, 480, 10, 8);
      ctx.fillStyle = '#e07a5f'; ctx.fillRect(76, 481, 8, 4);
      ctx.fillStyle = '#5eb0b5'; ctx.fillRect(89, 481, 8, 4);
      ctx.fillStyle = '#c49062'; ctx.fillRect(76, 485, 8, 2); ctx.fillRect(89, 485, 8, 2);

      drawCountryBooth(102, 475, 31, '#c9433c', '#e8be43', '#c9433c', '#c9433c', '#e8be43', '#c9433c', false);
      drawCountryBooth(136, 475, 31, '#3c8c4a', '#e8c448', '#3665a8', '#3c8c4a', '#e8c448', '#3665a8', false);
      // Communal Tasting Tables (x: 171..196)
      ctx.fillStyle = p.outline; ctx.fillRect(172, 480, 10, 8); ctx.fillRect(185, 480, 10, 8);
      ctx.fillStyle = '#e8c468'; ctx.fillRect(173, 481, 8, 4);
      ctx.fillStyle = '#d4829c'; ctx.fillRect(186, 481, 8, 4);
      ctx.fillStyle = '#c49062'; ctx.fillRect(173, 485, 8, 2); ctx.fillRect(186, 485, 8, 2);

      drawCountryBooth(199, 475, 31, '#2b2b2b', '#c9433c', '#e8be43', '#2b2b2b', '#c9433c', '#e8be43', false);
      drawCountryBooth(233, 475, 31, '#bd583c', '#f5e1be', '#47786b', '#bd583c', '#47786b', '#e8be43', false);

      // 1f. Overhead Criss-Crossing World Flag Garlands (3 vibrant rows across entire festival)
      const worldFlagCols = [
        '#e04b3e', '#3668b3', '#f2cf52', '#47944d', '#f5f2eb',
        '#e68a35', '#6bc4c4', '#d96b96', '#333b42', '#8fc454'
      ];
      const flagRowsY = [427, 450, 473];
      for (let r = 0; r < flagRowsY.length; r++) {
        const fy = flagRowsY[r];
        const maxX = r === 2 ? 276 : 284;
        ctx.fillStyle = '#241c18';
        ctx.fillRect(2, fy, maxX, 1);
        for (let fx = 4; fx < maxX - 3; fx += 6) {
          // Leave clean visibility right over the "ITAEWON" center plaque on row 1? No, row 1 is at y=450, plaque starts at y=453 — zero overlap!
          const fi = ((fx / 6 | 0) + r * 3) % worldFlagCols.length;
          const sag = (fx % 24 < 12) ? 1 : 0;
          ctx.fillStyle = '#16110e';
          ctx.fillRect(fx, fy + sag, 4, 4);
          ctx.fillStyle = worldFlagCols[fi];
          ctx.fillRect(fx, fy + sag, 4, 2);
          ctx.fillStyle = worldFlagCols[(fi + 4) % worldFlagCols.length];
          ctx.fillRect(fx, fy + sag + 2, 4, 1);
        }
      }

      // 1g. Standing Festival Visitors browsing country booths & cheering before the Cultural Stage (~80% density)
      const fCrowdCols = ['#f2dfc0', '#e05a47', '#5eb0b5', '#e8c468', '#d4829c', '#8eb56c', '#5b7db8'];
      const fCrowdPts = [
        [14, 451], [44, 451], [58, 452], [82, 451],
        [114, 451], [124, 452], [134, 451], [144, 452], [154, 451], [166, 452],
        [188, 451], [220, 451], [234, 452], [258, 451],
        [18, 472], [34, 471], [54, 472], [78, 472],
        [204, 472], [220, 471], [244, 472], [260, 471], [270, 464], [26, 464]
      ];
      for (let i = 0; i < fCrowdPts.length; i++) {
        const cx = fCrowdPts[i][0], cy = fCrowdPts[i][1];
        ctx.fillStyle = p.outline;
        ctx.fillRect(cx, cy - 3, 3, 4);
        ctx.fillStyle = fCrowdCols[i % fCrowdCols.length];
        ctx.fillRect(cx + 1, cy - 2, 1, 2);
      }
      // 1h. Stone terrace retaining curb cleanly separating Itaewon Festival from Haebangchon villas below
      ctx.fillStyle = p.outline;
      ctx.fillRect(0, 493, 278, 1);
      ctx.fillStyle = '#c4b69e';
      ctx.fillRect(0, 494, 276, 1);
      ctx.fillStyle = '#7c7161';
      ctx.fillRect(0, 495, 276, 2);
      for (let bx = 8; bx < 272; bx += 14) {
        ctx.fillStyle = '#5c5347';
        ctx.fillRect(bx, 495, 1, 2);
      }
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

    // Row 3 (Mid-Lower Haebangchon villas, 10 villas stretching cleanly across the expanded hillside)
    drawVillaRow([
      [4,   511, 22, 18, '#9e523d', '#633224', '#3e5259', 2],
      [28,  513, 24, 19, '#cfc0a8', '#8c8170', '#574a3e', 1],
      [72,  517, 21, 19, '#b06448', '#703d2c', '#4a6147', 0],
      [95,  519, 22, 20, '#c4b39a', '#857866', '#465861', 2],
      [119, 521, 20, 19, '#964e3b', '#5e2e22', '#b05e44', 1],
      [141, 519, 18, 17, '#ba885a', '#7a5738', '#4d6148', 0],
      [170, 519, 22, 19, '#a65842', '#693627', '#3f545c', 2],
      [194, 519, 22, 19, '#c7b59b', '#877a68', '#526348', 0],
      [218, 517, 22, 20, '#9e523c', '#633124', '#b05c44', 1],
      [242, 515, 24, 19, '#d1c2aa', '#8f8372', '#465a63', 2]
    ]);

    // ========================================================================
    // EXPANDED HAEBANGCHON & GRAND SHINHEUNG MARKET (x 134..284, y 514..646)
    // ========================================================================
    // 1. Terraced Hillside Stone Pad, Retaining Walls & Stepped Brick Stair Alleys
    ctx.fillStyle = '#5c554b';
    du.fillPoly(ctx, [[132, 514], [288, 514], [268, 584], [238, 636], [130, 646]]);
    ctx.fillStyle = '#7c7264';
    du.fillPoly(ctx, [[134, 516], [284, 516], [264, 582], [234, 632], [134, 642]]);
    // Horizontal stone terrace lanes between Haebangchon rows & Shinheung Market
    ctx.fillStyle = '#9e9282';
    ctx.fillRect(136, 548, 134, 7);
    ctx.fillRect(136, 604, 108, 7);
    ctx.fillStyle = '#827666';
    for (let sx = 144; sx < 264; sx += 12) {
      ctx.fillRect(sx, 548, 1, 7);
      if (sx < 240) ctx.fillRect(sx, 604, 1, 7);
    }
    // Stepped vertical Haebangchon hillside alley stairs with iron handrail
    ctx.fillStyle = '#756b5e';
    ctx.fillRect(184, 516, 10, 122);
    for (let sy = 520; sy < 634; sy += 4) {
      ctx.fillStyle = '#c9baa3';
      ctx.fillRect(185, sy, 8, 2);
      ctx.fillStyle = '#e3d5be';
      ctx.fillRect(185, sy, 8, 1);
    }
    ctx.fillStyle = '#242e33';
    ctx.fillRect(189, 518, 1, 118);

    // 2. Upper Expanded Haebangchon Terrace Row (baseY = 548 — 5 brick villas & rooftop cafés)
    drawVillaRow([
      [138, 548, 22, 21, '#a85a43', '#6b3627', '#465a63', 2],
      [162, 548, 20, 20, '#cfc0a8', '#8c806f', '#b05c44', 1],
      [196, 548, 23, 22, '#964e3b', '#5e2e22', '#4a6346', 2],
      [221, 548, 22, 20, '#c4b39a', '#857866', '#3e545c', 0],
      [245, 546, 22, 21, '#b87654', '#754933', '#526348', 2]
    ]);

    // 3. Iconic Grand Shinheung Market Arcade (Haebangchon — Arched Steel-Glass Skylight & Hipster Shops)
    {
      const mx = 140;
      const my = 556;
      const mw = 104;
      const mh = 48;

      // Cast ground shadow & outer silhouette
      ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
      ctx.fillRect(mx + 2, my + mh - 1, mw + 2, 4);
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx - 1, my - 1, mw + 2, mh + 2);

      // Arched Translucent Glass-and-Steel Skylight Roof Canopy (y: 556..570)
      ctx.fillStyle = '#334d57';
      ctx.fillRect(mx, my, mw, 14);
      ctx.fillStyle = '#6c9ca3';
      ctx.fillRect(mx + 2, my + 2, mw - 4, 10);
      ctx.fillStyle = '#b8e0e0';
      ctx.fillRect(mx + 4, my + 3, mw - 8, 4);
      ctx.fillStyle = '#fff9eb';
      ctx.fillRect(mx + 6, my + 3, mw - 12, 2);
      // Curved steel truss ribs dividing skylight bays
      ctx.fillStyle = '#24363d';
      for (let tx = mx + 12; tx < mx + mw - 6; tx += 14) {
        ctx.fillRect(tx, my, 2, 14);
      }
      ctx.fillRect(mx, my + 13, mw, 2);

      // Framed Central Market Arch Signboard ("MARKET") with spotlights
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx + 33, my + 3, 38, 9);
      ctx.fillStyle = '#182228';
      ctx.fillRect(mx + 34, my + 4, 36, 7);
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(mx + 34, my + 4, 36, 1);
      ctx.fillRect(mx + 34, my + 10, 36, 1);
      arch.drawMicroText(ctx, 'MARKET', mx + 40, my + 5, '#fff8de');

      // Warm Brick Market Arcade Body & 5 Glowing Retro-Hipster Shops with Striped Awnings
      ctx.fillStyle = '#6e4e38';
      ctx.fillRect(mx, my + 15, mw, mh - 15);
      // Hanging warm Edison string lights beneath glass arcade canopy
      ctx.fillStyle = '#241c18';
      ctx.fillRect(mx + 2, my + 16, mw - 4, 1);
      for (let lx = mx + 5; lx < mx + mw - 4; lx += 7) {
        ctx.fillStyle = (lx % 14 === 0) ? '#fff8de' : '#ffe08f';
        ctx.fillRect(lx, my + 17, 2, 2);
      }

      const shopAwns = ['#bd4e3a', '#456b73', '#de9c54', '#5a7837', '#bd4e3a'];
      for (let k = 0; k < 5; k++) {
        const sx = mx + 3 + k * 20;
        const sy = my + 20;
        // Shop frame & warm glowing café/craft interior
        ctx.fillStyle = '#241c18';
        ctx.fillRect(sx, sy, 18, 24);
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(sx + 1, sy + 5, 16, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(sx + 1, sy + 8, 16, 11);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(sx + 4, sy + 7, 2, 1);
        ctx.fillRect(sx + 12, sy + 7, 2, 1);
        // Interior display counter & merchandise dots
        ctx.fillStyle = '#7a5038';
        ctx.fillRect(sx + 1, sy + 16, 16, 6);
        ctx.fillStyle = shopAwns[(k + 2) % shopAwns.length];
        ctx.fillRect(sx + 3, sy + 14, 4, 2);
        ctx.fillStyle = '#e3b664';
        ctx.fillRect(sx + 10, sy + 14, 4, 2);
        // 3D Striped shop awning over each market stall
        for (let ax = 0; ax < 18; ax += 3) {
          ctx.fillStyle = (((ax / 3) | 0) & 1) === 0 ? shopAwns[k] : '#f5e1be';
          ctx.fillRect(sx + ax, sy + 1, 3, 4);
        }
        // Tiny outdoor wooden stools & potted herbs in front
        ctx.fillStyle = '#b58454';
        ctx.fillRect(sx + 4, sy + 23, 3, 2);
        ctx.fillRect(sx + 11, sy + 23, 3, 2);
      }
      // Side brick rooftop café nestled east of Shinheung Market (x: 246..266)
      arch.drawResidentialHouse(ctx, {
        x: 246, baseY: 590, w: 20, h: 24,
        wall: '#b56348', shade: '#733b29', roof: '#3d4c52',
        style: 'rooftopLights', outline: p.outline
      });
    }

    // 4. Lower Haebangchon Slope-Front Boutiques & Rooftop Bars facing Curved Sowol-ro (baseY = 636)
    drawVillaRow([
      [136, 636, 22, 22, '#9e523d', '#633224', '#3f545c', 2],
      [160, 636, 22, 21, '#d1c2aa', '#8f8372', '#b05c44', 1],
      [196, 634, 22, 21, '#b57b52', '#754e34', '#4a6346', 2],
      [220, 624, 20, 19, '#c7b59b', '#877a68', '#465a63', 0]
    ]);
    // Festive Edison string lights draped across lower Haebangchon lane
    ctx.fillStyle = '#241c18';
    ctx.fillRect(138, 608, 96, 1);
    for (let lx = 142; lx < 232; lx += 8) {
      ctx.fillStyle = (lx % 16 === 0) ? '#fff8de' : '#ffe08f';
      ctx.fillRect(lx, 609 + ((lx >> 3) & 1), 2, 2);
    }

    // Cleanly re-stroke newly curved Sowol-ro around Grand Hyatt & Expanded Haebangchon/Shinheung Market
    terrain.drawRoadPath(ctx, SOWOL_ROAD_PTS, {
      outline: p.outline, outlineWidth: 24,
      curbWidth: 20, curbCol: '#8a7a68',
      asphaltWidth: 16, asphaltCol: '#4c4d4a',
      innerWidth: 12, innerCol: '#5c5d59',
      centerDashCol: '#e0c68b', dashLen: 5, gapLen: 5
    });

    // High-Detail Grand Hyatt Seoul + Front Granite Plaza, Fountain, Pool Deck & Loungers
    {
      const hx = 10, hy = 562;

      // Terraced granite motor-court & resort pool deck
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [[0, 560], [136, 560], [124, 594], [0, 596]]);
      ctx.fillStyle = '#c4b69f';
      du.fillPoly(ctx, [[2, 562], [133, 562], [122, 592], [2, 594]]);
      ctx.fillStyle = '#a89a84';
      for (let px = 14; px < 126; px += 12) ctx.fillRect(px, 564, 1, 28);
      ctx.fillRect(2, 576, 126, 1);

      // Circular granite fountain roundabout + water jet + tiny parked valet sedan
      ctx.fillStyle = '#877a68';
      du.fillPixelEllipse(ctx, 50, 580, 22, 8);
      ctx.fillStyle = '#dfd2bc';
      du.fillPixelEllipse(ctx, 50, 580, 13, 5);
      ctx.fillStyle = '#6db5b8';
      du.fillPixelEllipse(ctx, 50, 580, 9, 3);
      ctx.fillStyle = '#e8f9fa';
      ctx.fillRect(49, 577, 2, 3);
      ctx.fillRect(48, 578, 4, 1);

      // Outdoor resort swimming pool with lane lines, poolside loungers & striped resort umbrellas
      ctx.fillStyle = p.outline;
      ctx.fillRect(83, 565, 38, 17);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(84, 566, 36, 15);
      ctx.fillStyle = '#5eb0b5';
      ctx.fillRect(86, 568, 32, 11);
      ctx.fillStyle = '#a8e3e6';
      ctx.fillRect(88, 570, 26, 2);
      ctx.fillRect(88, 574, 20, 1);
      // Poolside sun loungers & tiny cream umbrella
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(87, 584, 8, 3);
      ctx.fillRect(101, 584, 8, 3);
      ctx.fillStyle = '#bd4e3a';
      ctx.fillRect(96, 582, 4, 3);
      ctx.fillStyle = '#fff4da';
      ctx.fillRect(97, 582, 2, 1);
      // Manicured terraced pine hedges
      ctx.fillStyle = '#243c1e';
      ctx.fillRect(4, 571, 14, 8);
      ctx.fillRect(4, 582, 16, 8);
      ctx.fillStyle = '#5a7837';
      ctx.fillRect(5, 572, 11, 4);
      ctx.fillRect(5, 583, 13, 4);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(6, 572, 6, 2);

      // Grand porte-cochère glass lobby podium
      ctx.fillStyle = p.outline;
      ctx.fillRect(2, hy - 15, 118, 17);
      ctx.fillStyle = '#ebe2d1';
      ctx.fillRect(4, hy - 14, 114, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(4, hy - 14, 114, 2);
      ctx.fillStyle = '#2b3b42';
      ctx.fillRect(6, hy - 9, 110, 9);
      for (let gx = 8; gx < 112; gx += 7) {
        const isLobby = (gx > 32 && gx < 70);
        ctx.fillStyle = isLobby ? '#fae09e' : '#7ba6ab';
        ctx.fillRect(gx, hy - 8, 5, 7);
        if (isLobby) {
          ctx.fillStyle = '#fff8de';
          ctx.fillRect(gx + 1, hy - 7, 3, 2);
        }
      }

      // Main Grand Hyatt Bronze-Glass Hotel Slab + Stone Elevator Core
      const bw = 88, bh = 44, ty = hy - 15 - bh;
      ctx.fillStyle = p.outline;
      ctx.fillRect(hx - 1, ty - 1, bw + 2, bh + 2);
      ctx.fillStyle = '#e8dfd0';
      ctx.fillRect(hx, ty, 13, bh);
      ctx.fillStyle = '#c4baa8';
      ctx.fillRect(hx + 10, ty, 3, bh);
      ctx.fillStyle = '#24292b';
      for (let sy = ty + 3; sy < ty + bh - 2; sy += 4) ctx.fillRect(hx + 5, sy, 3, 2);

      ctx.fillStyle = '#252928';
      ctx.fillRect(hx + 13, ty, bw - 13, bh);
      ctx.fillStyle = '#383d3a';
      for (let gx = hx + 16; gx < hx + bw - 1; gx += 4) ctx.fillRect(gx, ty + 1, 1, bh - 2);
      for (let gy = ty + 4; gy < ty + bh - 1; gy += 4) ctx.fillRect(hx + 13, gy, bw - 14, 1);
      // Diagonal sunset reflection sweep across bronze curtain wall + lit guest suites
      for (let gy = ty + 5; gy < ty + bh - 3; gy += 4) {
        for (let gx = hx + 17; gx < hx + bw - 3; gx += 4) {
          const h = mu.hash2D(gx * 7, gy * 11);
          if (h > 0.68) {
            ctx.fillStyle = '#f2d99b';
            ctx.fillRect(gx, gy, 3, 2);
            if (h > 0.86) {
              ctx.fillStyle = '#fff8de';
              ctx.fillRect(gx + 1, gy, 1, 1);
            }
          } else if (h > 0.48) {
            ctx.fillStyle = '#637573';
            ctx.fillRect(gx, gy, 3, 2);
          }
        }
      }
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(hx, ty, bw, 2);

      // Rooftop mechanical crown & warm rooftop lounge lights
      ctx.fillStyle = '#141717';
      ctx.fillRect(hx + 32, ty - 11, 32, 11);
      ctx.fillStyle = '#262b2b';
      ctx.fillRect(hx + 33, ty - 10, 30, 9);
      ctx.fillStyle = '#e6d8c0';
      ctx.fillRect(hx + 33, ty - 10, 30, 1);
      for (let rx = hx + 35; rx < hx + 61; rx += 3) {
        ctx.fillStyle = (rx % 6 === 0) ? '#ffe08f' : '#c9c0b0';
        ctx.fillRect(rx, ty - 7, 2, 2);
      }
    }
  }

  function drawMyeongdongStructures(ctx, p, du, arch, terrain, foliage) {
    // 1. Mid-ground Jung-gu / Euljiro Low Skyline sitting strictly below North-bank Embankment (y >= 244)
    arch.drawDistantSkyline(ctx, {
      x0: 1016, x1: 1280, step: 10, baseY: 274,
      minH: 10, maxH: 24, seed: 307,
      palettes: SEOUL_SKYLINE_PALETTES,
      windowCol: '#f2d99b', coolWinCol: '#9ec2c0', windowProb: 0.56
    });

    // Helper: Authentic Korean Paljak-Roof & Numaru Hanok (hip-and-gable roof, elevated verandah, stone stylobate)
    const drawHanok = (hx, baseY, hw, opts) => {
      const o = opts || {};
      const flipWing = !!o.flipWing; // mirror projecting Numaru pavilion wing (left or right)
      const wingW = 15;
      const mainW = hw - wingW + 2;
      const mainX = flipWing ? (hx + wingW - 2) : hx;
      const wingX = flipWing ? hx : (hx + hw - wingW);

      const plinthH = 5;
      const wallH = 11;
      const plinthY = baseY - plinthH;
      const eaveY = plinthY - wallH; // wall top / roof eave baseline
      const ridgeY = eaveY - 14;     // tall sweeping Giwa Paljak roof peak

      const roofInk  = '#141d21';
      const roofDark = '#1d2d34';
      const roofMid  = '#2d434d';
      const roofLit  = '#46626e';
      const roofRim  = '#7e9ba6';
      const woodDark = '#3d2214';
      const woodMid  = '#6b3d22';
      const woodLit  = '#99603b';
      const plaster  = o.wallCol || '#f2e6cf';

      // 0. Ground cast shadow
      ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
      ctx.fillRect(hx - 2, baseY - 1, hw + 5, 3);

      // 1. Substantial Sandstone/Granite Masonry Stylobate Base + Central Wooden Stairs
      ctx.fillStyle = p.outline;
      ctx.fillRect(hx - 1, plinthY - 1, hw + 2, plinthH + 2);
      ctx.fillStyle = '#c9b596';
      ctx.fillRect(hx, plinthY, hw, plinthH);
      ctx.fillStyle = '#e8dcc4';
      ctx.fillRect(hx, plinthY, hw, 1); // sunlit stone cap slab
      ctx.fillStyle = '#876f56';
      ctx.fillRect(hx, baseY - 1, hw, 1);
      // Irregular traditional stone block joints along foundation
      ctx.fillStyle = '#735c45';
      for (let sx = hx + 4; sx < hx + hw - 3; sx += 6) {
        ctx.fillRect(sx, plinthY + 1, 1, 3);
        ctx.fillRect(sx - 2, plinthY + 2, 4, 1);
      }

      // 2. Main Hall: Bright Cream Plaster Walls + Rich Walnut Pillars + Fine Lattice Hanji Doors
      ctx.fillStyle = p.outline;
      ctx.fillRect(mainX, eaveY - 1, mainW, wallH + 1);
      ctx.fillStyle = plaster;
      ctx.fillRect(mainX + 1, eaveY, mainW - 2, wallH);
      // Warm deep eaves shadow cast across top of wall
      ctx.fillStyle = '#bda98a';
      ctx.fillRect(mainX + 1, eaveY, mainW - 2, 2);

      // Dark walnut timber posts, upper lintel & lower wainscot trim
      ctx.fillStyle = woodDark;
      ctx.fillRect(mainX + 1, eaveY + 1, mainW - 2, 1);
      ctx.fillRect(mainX + 1, plinthY - 2, mainW - 2, 2);
      const bayCount = 3;
      const baySpan = Math.floor((mainW - 4) / bayCount);
      for (let b = 0; b <= bayCount; b++) {
        const px = mainX + 1 + (b === bayCount ? (mainW - 4) : b * baySpan);
        ctx.fillStyle = woodDark;
        ctx.fillRect(px, eaveY, 2, wallH);
        ctx.fillStyle = woodLit;
        ctx.fillRect(px, eaveY + 1, 1, wallH - 2);
      }

      // Crisp Finely-Gridded Traditional Lattice Doors (hanji paper panels) in every bay
      for (let b = 0; b < bayCount; b++) {
        const bx = mainX + 3 + b * baySpan;
        const bw = baySpan - 2;
        if (bw < 5) continue;
        ctx.fillStyle = woodDark;
        ctx.fillRect(bx, eaveY + 2, bw, 7);
        // Warm glowing Hanji paper backing
        ctx.fillStyle = o.lit ? '#fae09e' : '#f7edd8';
        ctx.fillRect(bx + 1, eaveY + 3, bw - 2, 5);
        ctx.fillStyle = '#fff9e6';
        ctx.fillRect(bx + 1, eaveY + 3, Math.max(2, bw - 3), 2);
        // Fine 1px criss-cross wooden lattice bars
        ctx.fillStyle = woodMid;
        const midX = bx + Math.floor(bw * 0.5);
        ctx.fillRect(midX, eaveY + 3, 1, 5);
        if (bw >= 8) {
          ctx.fillRect(bx + 2, eaveY + 3, 1, 5);
          ctx.fillRect(bx + bw - 3, eaveY + 3, 1, 5);
        }
        ctx.fillRect(bx + 1, eaveY + 5, bw - 2, 1);
      }

      // Central projecting wooden steps stepping down from main hall
      const stX = mainX + Math.floor(mainW * 0.5) - 4;
      ctx.fillStyle = woodDark;
      ctx.fillRect(stX, plinthY, 9, plinthH + 2);
      ctx.fillStyle = woodLit;
      ctx.fillRect(stX + 1, plinthY, 7, 1);
      ctx.fillRect(stX + 1, plinthY + 2, 7, 1);
      ctx.fillRect(stX + 1, plinthY + 4, 7, 1);

      // 3. Projecting Elevated Pavilion Verandah (numaru — stilts + carved wooden railing)
      // Wooden stilts supporting raised Numaru deck
      ctx.fillStyle = woodDark;
      ctx.fillRect(wingX + 2, plinthY - 1, 2, plinthH + 1);
      ctx.fillRect(wingX + wingW - 4, plinthY - 1, 2, plinthH + 1);
      ctx.fillStyle = woodLit;
      ctx.fillRect(wingX + 2, plinthY, 1, plinthH - 1);
      ctx.fillRect(wingX + wingW - 4, plinthY, 1, plinthH - 1);

      // Open-air interior recess behind Numaru pavilion columns
      ctx.fillStyle = '#332419';
      ctx.fillRect(wingX + 1, eaveY + 3, wingW - 2, 7);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(wingX + 4, eaveY + 5, wingW - 8, 4); // warm glow from inner room
      // Corner pavilion pillars
      ctx.fillStyle = woodDark;
      ctx.fillRect(wingX + 1, eaveY + 2, 2, 9);
      ctx.fillRect(wingX + wingW - 3, eaveY + 2, 2, 9);
      ctx.fillStyle = woodLit;
      ctx.fillRect(wingX + 1, eaveY + 3, 1, 7);

      // Protruding Carved Wooden Numaru Balustrade Railing (gyejanangan)
      ctx.fillStyle = woodDark;
      ctx.fillRect(wingX - 1, plinthY - 4, wingW + 2, 5);
      ctx.fillStyle = woodLit;
      ctx.fillRect(wingX, plinthY - 4, wingW, 1); // top handrail
      ctx.fillStyle = woodMid;
      ctx.fillRect(wingX, plinthY - 1, wingW, 1); // bottom deck fascia
      for (let rx = wingX + 1; rx < wingX + wingW - 1; rx += 3) {
        ctx.fillStyle = woodLit;
        ctx.fillRect(rx, plinthY - 3, 1, 2); // vertical balusters
      }

      // 4. Sweeping Concave Main Paljak Giwa Roof (curved tiles, gables & ridge finials)
      // Left & right warm timber gable triangles (hapgak) peeking under the steep ridge
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [
        [mainX - 5, eaveY - 1], [mainX - 2, eaveY - 4], [mainX + 4, ridgeY - 1],
        [mainX + mainW - 4, ridgeY - 1], [mainX + mainW + 2, eaveY - 4], [mainX + mainW + 5, eaveY - 1],
        [mainX + mainW + 3, eaveY + 2], [mainX - 3, eaveY + 2]
      ]);

      // Deep dark charcoal-slate sweeping concave roof body
      ctx.fillStyle = roofMid;
      du.fillPoly(ctx, [
        [mainX - 4, eaveY - 1], [mainX + 1, eaveY - 4], [mainX + 5, ridgeY],
        [mainX + mainW - 5, ridgeY], [mainX + mainW - 1, eaveY - 4], [mainX + mainW + 4, eaveY - 1],
        [mainX + mainW + 2, eaveY + 1], [mainX - 2, eaveY + 1]
      ]);
      // Sunlit upper-left roof face
      ctx.fillStyle = roofLit;
      du.fillPoly(ctx, [
        [mainX - 3, eaveY - 1], [mainX + 5, ridgeY + 1], [mainX + mainW - 7, ridgeY + 1],
        [mainX + mainW - 3, eaveY - 1]
      ]);

      // Visible warm wooden gable triangle (hapgak) on the left/right side
      const gableX = flipWing ? (mainX + mainW - 6) : (mainX + 2);
      ctx.fillStyle = woodLit;
      du.fillPoly(ctx, [[gableX, eaveY - 5], [gableX + 3, ridgeY + 2], [gableX + 6, eaveY - 5]]);
      ctx.fillStyle = woodDark;
      ctx.fillRect(gableX + 2, ridgeY + 5, 2, 2);

      // Deep corrugated vertical Giwa tile ribs curving down entire roof slope
      for (let tx = mainX + 1; tx < mainX + mainW - 1; tx += 2) {
        const isDarkRib = ((tx - mainX) & 2) === 0;
        ctx.fillStyle = isDarkRib ? roofInk : roofRim;
        ctx.fillRect(tx, ridgeY + 2, 1, (eaveY - ridgeY) - 1);
      }
      // Curved diagonal hip ridges sweeping out to upturned wing eaves
      du.drawLineThick(ctx, mainX + 5, ridgeY + 1, mainX - 4, eaveY - 1, 1, roofRim);
      du.drawLineThick(ctx, mainX + mainW - 5, ridgeY + 1, mainX + mainW + 4, eaveY - 1, 1, roofRim);

      // Prominent main ridge beam (yongmaru) + upturned end horns (chimi)
      ctx.fillStyle = roofInk;
      ctx.fillRect(mainX + 4, ridgeY - 1, mainW - 8, 3);
      ctx.fillStyle = roofRim;
      ctx.fillRect(mainX + 5, ridgeY, mainW - 10, 1);
      // Upturned ridge end finials (chimi)
      ctx.fillStyle = roofInk;
      ctx.fillRect(mainX + 4, ridgeY - 3, 2, 3);
      ctx.fillRect(mainX + mainW - 6, ridgeY - 3, 2, 3);
      ctx.fillStyle = roofRim;
      ctx.fillRect(mainX + 4, ridgeY - 3, 1, 2);
      ctx.fillRect(mainX + mainW - 6, ridgeY - 3, 1, 2);

      // Dramatically upturned outer eaves tips + warm wood underside rafters (seokkarae)
      ctx.fillStyle = roofInk;
      ctx.fillRect(mainX - 5, eaveY - 3, 3, 2);
      ctx.fillRect(mainX + mainW + 2, eaveY - 3, 3, 2);
      ctx.fillStyle = roofRim;
      ctx.fillRect(mainX - 4, eaveY - 2, 2, 1);
      ctx.fillRect(mainX + mainW + 2, eaveY - 2, 2, 1);
      ctx.fillStyle = '#d4b88c';
      ctx.fillRect(mainX - 1, eaveY + 1, mainW + 2, 1);

      // 5. Intersecting Lower Projecting Numaru Pavilion Gable Roof
      const wRidgeY = eaveY - 6;
      const wEaveY  = eaveY + 3;
      const wMidX   = wingX + Math.floor(wingW * 0.5);
      ctx.fillStyle = roofInk;
      du.fillPoly(ctx, [
        [wingX - 3, wEaveY], [wMidX, wRidgeY - 1], [wingX + wingW + 3, wEaveY],
        [wingX + wingW + 1, wEaveY + 2], [wingX - 1, wEaveY + 2]
      ]);
      ctx.fillStyle = roofMid;
      du.fillPoly(ctx, [[wingX - 2, wEaveY], [wMidX, wRidgeY], [wingX + wingW + 2, wEaveY]]);
      ctx.fillStyle = roofLit;
      du.fillPoly(ctx, [[wingX - 1, wEaveY], [wMidX, wRidgeY], [wMidX, wEaveY]]);
      // Warm wooden gable triangle under projecting Numaru roof (exact match to photo!)
      ctx.fillStyle = woodLit;
      du.fillPoly(ctx, [[wingX + 3, wEaveY], [wMidX, wRidgeY + 3], [wingX + wingW - 3, wEaveY]]);
      ctx.fillStyle = woodDark;
      ctx.fillRect(wMidX - 1, wRidgeY + 5, 2, 3);
      // Corrugated tile highlights & upturned Numaru roof eaves
      du.drawLineThick(ctx, wingX - 2, wEaveY, wMidX, wRidgeY, 1, roofRim);
      du.drawLineThick(ctx, wMidX, wRidgeY, wingX + wingW + 2, wEaveY, 1, roofRim);
      ctx.fillStyle = roofInk;
      ctx.fillRect(wingX - 3, wEaveY - 2, 2, 2);
      ctx.fillRect(wingX + wingW + 1, wEaveY - 2, 2, 2);
    };

    // 2. Expanded Grand Dongdaemun Design Plaza (DDP — Sweeping 210px Triple-Lobe Zaha Hadid Landmark)
    {
      // Sculpted landscaped park hill & wide granite plaza apron extending left into east forest (x: 1062..1278)
      ctx.fillStyle = '#243c1e';
      du.fillPixelEllipse(ctx, 1172, 294, 108, 25);
      ctx.fillStyle = '#47632e';
      du.fillPixelEllipse(ctx, 1172, 290, 98, 20);
      ctx.fillStyle = '#5a7837';
      du.fillPixelEllipse(ctx, 1168, 286, 84, 15);

      // Sweeping granite entrance plaza & curved promenade beneath DDP cantilevers
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, 1172, 294, 92, 13);
      ctx.fillStyle = '#b8aa96';
      du.fillPixelEllipse(ctx, 1172, 293, 90, 11);
      ctx.fillStyle = '#dfd0b8';
      du.fillPixelEllipse(ctx, 1168, 292, 74, 8);

      // DDP Grand Triple-Lobe Flowing Metallic Shell (Art Hall 1068..1138, Museum 1138..1212, Design Lab 1212..1276)
      // Outer dark silhouette
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [
        [1066, 284], [1074, 260], [1096, 244], [1128, 240],
        [1156, 248], [1186, 236], [1218, 242], [1246, 246],
        [1268, 256], [1276, 274], [1274, 292], [1238, 296],
        [1184, 292], [1128, 295], [1078, 291]
      ]);

      // Shaded brushed-aluminum lower metallic skin
      ctx.fillStyle = '#79878e';
      du.fillPoly(ctx, [
        [1068, 284], [1076, 262], [1098, 246], [1128, 242],
        [1156, 250], [1186, 238], [1218, 244], [1246, 248],
        [1266, 258], [1274, 274], [1272, 290], [1238, 294],
        [1184, 290], [1128, 293], [1080, 289]
      ]);

      // Midtone warm-silver titanium cladding (harmonized with golden-hour sunset)
      ctx.fillStyle = '#b8c1c4';
      du.fillPoly(ctx, [
        [1072, 276], [1082, 258], [1102, 246], [1130, 243],
        [1156, 251], [1186, 240], [1218, 245], [1244, 249],
        [1264, 259], [1270, 273], [1254, 281], [1216, 279],
        [1178, 274], [1134, 279], [1088, 278]
      ]);

      // Sunlit upper flowing silver-cream crown ridges across all 3 organic lobes
      ctx.fillStyle = '#eae5dc';
      du.fillPoly(ctx, [
        [1082, 260], [1102, 247], [1128, 244], [1156, 252],
        [1186, 241], [1216, 246], [1244, 250], [1258, 258],
        [1246, 265], [1214, 262], [1184, 256], [1154, 262],
        [1126, 257], [1098, 260]
      ]);
      // Crisp top golden-hour specular rim streaks
      du.drawLineThick(ctx, 1088, 255, 1126, 244, 2, '#fff9ee');
      du.drawLineThick(ctx, 1162, 249, 1188, 240, 2, '#fff9ee');
      du.drawLineThick(ctx, 1188, 240, 1222, 247, 1, '#fff9ee');
      du.drawLineThick(ctx, 1226, 248, 1254, 253, 2, '#fff9ee');

      // DDP Signature Curved Grass Roof Gardens on East & West Lobes
      ctx.fillStyle = '#3a5429';
      du.fillPoly(ctx, [[1222, 251], [1246, 249], [1266, 259], [1258, 266], [1230, 260]]);
      ctx.fillStyle = '#759444';
      du.fillPoly(ctx, [[1226, 251], [1246, 250], [1260, 258], [1248, 262], [1232, 257]]);
      // Smaller green rooftop garden ribbon on far-left Art Hall lobe
      ctx.fillStyle = '#3a5429';
      du.fillPoly(ctx, [[1078, 260], [1096, 250], [1110, 253], [1102, 261], [1084, 264]]);
      ctx.fillStyle = '#759444';
      du.fillPoly(ctx, [[1082, 259], [1096, 251], [1105, 254], [1096, 259]]);

      // Characteristic Curved Aluminum Panel Rib Seams & Perforated Facade Pixel Shimmer
      ctx.fillStyle = '#67757c';
      for (let px = 1084; px <= 1264; px += 9) {
        const pyTop = 247 + Math.round(Math.sin((px - 1070) * 0.055) * 4);
        ctx.fillRect(px, pyTop, 1, 20);
      }
      for (let gx = 1082; gx <= 1262; gx += 6) {
        const gy = Math.round(261 + Math.sin((gx - 1070) * 0.065) * 4);
        ctx.fillStyle = (gx % 12 === 0) ? '#fff8de' : '#dce8e8';
        ctx.fillRect(gx, gy, 2, 1);
        ctx.fillRect(gx + 2, gy + 4, 1, 1);
      }

      // Sweeping Sunken Cantilever Undercroft & Illuminated Exhibition Ribbon Windows
      ctx.fillStyle = '#1d252a';
      du.fillPoly(ctx, [
        [1078, 287], [1094, 275], [1132, 272], [1162, 276],
        [1192, 271], [1226, 276], [1252, 274], [1268, 280],
        [1266, 290], [1234, 292], [1184, 288], [1130, 291], [1086, 289]
      ]);
      // Warm amber glowing gallery glass ribbon beneath flowing overhang
      for (let wx = 1088; wx <= 1258; wx += 7) {
        const wy = (wx > 1170 && wx < 1216) ? 275 : 277;
        ctx.fillStyle = '#385863';
        ctx.fillRect(wx, wy, 5, 9);
        const isWarmHall = (wx > 1106 && wx < 1152) || (wx > 1176 && wx < 1236);
        ctx.fillStyle = isWarmHall ? '#fae09e' : '#7ba8ab';
        ctx.fillRect(wx + 1, wy + 2, 3, 7);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx + 1, wy + 2, 2, 2);
      }
      // Curved overhanging silver eyebrow soffit highlight
      du.drawLineThick(ctx, 1084, 276, 1132, 271, 1, '#eae5dc');
      du.drawLineThick(ctx, 1132, 271, 1162, 276, 1, '#d8d4cc');
      du.drawLineThick(ctx, 1162, 276, 1192, 270, 1, '#eae5dc');
      du.drawLineThick(ctx, 1192, 270, 1258, 275, 1, '#eae5dc');

      // Iconic Glowing LED Rose Garden stretching across front plaza terrace
      for (let rx = 1094; rx <= 1254; rx += 5) {
        const ry = 294 + ((rx * 3) % 5);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(rx, ry, 2, 2);
        ctx.fillStyle = '#fffbf0';
        ctx.fillRect(rx, ry, 1, 1);
      }
    }

    foliage.drawBroadleaf(ctx, 1062, 294, 10, 71, p, 'auto');
    foliage.drawBroadleaf(ctx, 1264, 296, 10, 83, p, 'auto');

    // 3. Traditional Hanok Village right in front of DDP — 2 Cozy Rows × 3 High-Detail Hanoks (6 Houses)
    // Stone-paved Hanok Village ground pad & narrow cobblestone alley between rows (y: 306..370)
    ctx.fillStyle = '#877a68';
    ctx.fillRect(1122, 306, 158, 66);
    ctx.fillStyle = '#9e907c';
    ctx.fillRect(1124, 308, 156, 62);
    // Cobblestone lane paving between Hanok Row A and Row B (y: 336..346)
    ctx.fillStyle = '#b5a690';
    ctx.fillRect(1124, 336, 156, 10);
    ctx.fillStyle = '#827464';
    for (let ax = 1132; ax < 1278; ax += 12) ctx.fillRect(ax, 336, 1, 10);
    ctx.fillRect(1124, 341, 156, 1);

    // Hanok Row A (Back Row directly facing DDP, baseY = 337)
    drawHanok(1129, 337, 45, { lit: true,  flipWing: false });
    drawHanok(1180, 337, 45, { lit: false, flipWing: true,  wallCol: '#ebe0c9' });
    drawHanok(1231, 337, 45, { lit: true,  flipWing: false });

    // Warm Hanok Alley wall-lantern dots along the lane between Row A & Row B
    for (let lx = 1136; lx < 1274; lx += 24) {
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(lx, 340, 2, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(lx, 340, 1, 1);
    }

    // Hanok Row B (Front Row facing Upper Pedestrian Street, baseY = 373)
    drawHanok(1129, 373, 45, { lit: false, flipWing: true,  wallCol: '#efe2cb' });
    drawHanok(1180, 373, 45, { lit: true,  flipWing: false });
    drawHanok(1231, 373, 45, { lit: true,  flipWing: true,  wallCol: '#e8dac2' });

    // 4. Connected Seoul Station <-> Myeong-dong <-> DDP Urban Road Network!
    const drawUrbanRoad = (pts, w) => {
      terrain.drawRoadPath(ctx, pts, {
        outline: p.outline, outlineWidth: w + 6,
        curbWidth: w + 4, curbCol: '#918270',
        asphaltWidth: w, asphaltCol: '#474845',
        innerWidth: Math.max(4, w - 4), innerCol: '#565753',
        centerDashCol: '#e0c68b', dashLen: 5, gapLen: 5
      });
    };
    // Road A: Seoul Station Forecourt -> West Myeong-dong Arterial -> Toegye-ro Main Boulevard
    drawUrbanRoad([
      [854, 325], [964, 325], [1018, 332], [1020, 392],
      [1004, 470], [988, 548], [974, 626], [970, 700], [1280, 700]
    ], 14);
    // Road B: Seoul Station -> DDP Front Link -> Central Myeong-dong N-S Spine -> Main Boulevard
    drawUrbanRoad([
      [964, 325], [1082, 325], [1116, 354], [1116, 392], [1116, 548], [1116, 700]
    ], 14);
    // Road C: Upper Myeong-dong Cross-Street (connecting West Ave <-> Central Spine <-> Hanok/Cathedral St)
    drawUrbanRoad([[1020, 392], [1116, 392], [1280, 392]], 14);
    // Road D: Mid Myeong-dong Cross-Avenue (between Street-Food Night Market & Foreground Row)
    drawUrbanRoad([[988, 548], [1116, 548], [1280, 548]], 14);

    // Wide Foreground Toegye-ro / Myeong-dong Station Main Boulevard (x: 944..1280, y: 682..720)
    ctx.fillStyle = '#73685c';
    ctx.fillRect(962, 626, 318, 56);
    ctx.fillStyle = '#474845';
    ctx.fillRect(944, 682, 336, 38);
    ctx.fillStyle = '#565753';
    ctx.fillRect(944, 686, 336, 30);
    ctx.fillStyle = '#dfb863';
    for (let dx = 954; dx < 1274; dx += 18) ctx.fillRect(dx, 700, 9, 2);

    // Seamless Asphalt Intersection Aprons & Crisp Zebra Crosswalks across all junctions
    const junctions = [
      [1018, 332], [1020, 392], [1116, 392], [988, 548], [1116, 548], [970, 696], [1116, 696]
    ];
    for (let i = 0; i < junctions.length; i++) {
      const jx = junctions[i][0], jy = junctions[i][1];
      ctx.fillStyle = '#474845';
      ctx.fillRect(jx - 9, jy - 9, 18, 18);
      ctx.fillStyle = '#565753';
      ctx.fillRect(jx - 7, jy - 7, 14, 14);
    }
    // Crisp white zebra crosswalk stripes at major intersections
    const drawHCrosswalk = (cx, cy) => {
      ctx.fillStyle = '#ebe2d1';
      for (let x = cx - 5; x <= cx + 5; x += 3) ctx.fillRect(x, cy, 2, 5);
    };
    const drawVCrosswalk = (cx, cy) => {
      ctx.fillStyle = '#ebe2d1';
      for (let y = cy - 5; y <= cy + 5; y += 3) ctx.fillRect(cx, y, 5, 2);
    };
    drawHCrosswalk(1116, 378); drawHCrosswalk(1116, 401);
    drawVCrosswalk(1102, 392); drawVCrosswalk(1126, 392);
    drawHCrosswalk(1116, 534); drawHCrosswalk(1116, 557);
    drawVCrosswalk(1102, 548); drawVCrosswalk(1126, 548);
    drawVCrosswalk(1000, 548); drawHCrosswalk(988, 534);
    drawHCrosswalk(1116, 678); drawVCrosswalk(1098, 696); drawVCrosswalk(1130, 696);
    drawVCrosswalk(986, 696);

    // 4b. Expanded West Myeong-dong Block 1 (North-West Annex & Cinema, x: 1030..1104, baseY: 382)
    ctx.fillStyle = '#8f8270';
    ctx.fillRect(1028, 340, 78, 44);
    arch.drawCommercialBuilding(ctx, {
      x: 1031, baseY: 382, w: 36, h: 40,
      wall: '#cfc0a8', shade: '#8c806f', roof: '#45545c',
      sign1: '#e87868', sign2: '#ffe08f', label: 'MALL',
      awningCols: ['#bd4e3a', '#f5e1be'], isGlass: false, outline: p.outline
    });
    arch.drawCommercialBuilding(ctx, {
      x: 1070, baseY: 382, w: 35, h: 42,
      wall: '#4d656b', shade: '#2f4045', roof: '#243136',
      sign1: '#ffe08f', sign2: '#78d4cf', label: 'CINE',
      isGlass: true, outline: p.outline
    });

    // 4c. Expanded West Myeong-dong Block 2 (Grand Heritage Department Store + K-Beauty Flagship, baseY: 466)
    ctx.fillStyle = '#8f8270';
    ctx.fillRect(1018, 402, 88, 66);
    // Iconic Myeong-dong DAISO Flagship Store (sunset-harmonized muted crimson/ivory & DAISO logo, x: 1020..1064)
    {
      const dx = 1020, dy = 466, dw = 44, dh = 56;
      const daisoRed = '#b53b42';
      const daisoRedLit = '#cc565b';
      const daisoRedDark = '#7d262b';

      // Outer dark pixel silhouette (main tower + wide signature DAISO rooftop signboard)
      ctx.fillStyle = p.outline;
      ctx.fillRect(dx, dy - dh, dw, dh);
      ctx.fillRect(dx, dy - dh - 9, dw, 10);

      // Warm twilight off-white exterior facade + shaded right flank
      ctx.fillStyle = '#ded5c5';
      ctx.fillRect(dx + 1, dy - dh + 1, dw - 7, dh - 2);
      ctx.fillStyle = '#aba192';
      ctx.fillRect(dx + dw - 6, dy - dh + 1, 5, dh - 2);

      // Signature Daiso Red horizontal accent ribbons & upper parapet fascia
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + 1, dy - dh + 1, dw - 2, 3);
      ctx.fillStyle = daisoRedLit;
      ctx.fillRect(dx + 1, dy - dh + 1, dw - 7, 1);
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + 1, dy - 19, dw - 7, 3);
      ctx.fillStyle = daisoRedDark;
      ctx.fillRect(dx + dw - 6, dy - 19, 5, 3);
      ctx.fillStyle = daisoRedLit;
      ctx.fillRect(dx + 1, dy - 19, dw - 7, 1);

      // Multi-story Myeong-dong Daiso Flagship Panoramic Retail Floors (4F, 3F, 2F)
      const shelfCols = ['#cc5e65', '#e0c272', '#68b0ab', '#cf8a99', '#7db06a'];
      for (let floor = 0; floor < 3; floor++) {
        const wy = dy - 50 + floor * 10;
        ctx.fillStyle = '#241c18';
        ctx.fillRect(dx + 3, wy, dw - 11, 8);
        ctx.fillStyle = '#334a54';
        ctx.fillRect(dx + 4, wy + 1, dw - 13, 2); // upper glass reflection
        ctx.fillStyle = '#f0d492';
        ctx.fillRect(dx + 4, wy + 3, dw - 13, 4); // warm golden-hour retail interior
        // Tiny muted colorful Daiso merchandise displays & vertical window mullions
        for (let sx = 0; sx < 4; sx++) {
          const px = dx + 6 + sx * 7;
          ctx.fillStyle = shelfCols[(floor * 3 + sx) % shelfCols.length];
          ctx.fillRect(px, wy + 5, 3, 2);
          ctx.fillStyle = '#f7ebd0';
          ctx.fillRect(px, wy + 3, 2, 1);
          if (sx > 0) {
            ctx.fillStyle = '#2a3338';
            ctx.fillRect(px - 2, wy + 1, 1, 6);
          }
        }
      }

      // 1F Iconic Daiso Red Portal Frame, Sliding Glass Doors & Side Retail Displays
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + 2, dy - 16, dw - 9, 15);
      ctx.fillStyle = daisoRedLit;
      ctx.fillRect(dx + 3, dy - 15, dw - 11, 1);
      // Warm backlit 1F showroom glass & automatic sliding doors
      ctx.fillStyle = '#241c18';
      ctx.fillRect(dx + 4, dy - 13, dw - 13, 12);
      ctx.fillStyle = '#ebd08a';
      ctx.fillRect(dx + 5, dy - 12, dw - 15, 10);
      ctx.fillStyle = '#f7e9c6';
      ctx.fillRect(dx + 7, dy - 11, dw - 19, 3);
      // Sliding door center divider & impulse-buy bins at entrance
      ctx.fillStyle = '#38464d';
      ctx.fillRect(dx + 19, dy - 12, 1, 10);
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + 6, dy - 5, 4, 3);
      ctx.fillStyle = '#68b0ab';
      ctx.fillRect(dx + 29, dy - 5, 4, 3);
      // Signature red/ivory vertical blade sign accent on right shaded corner
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + dw - 5, dy - 44, 3, 20);
      ctx.fillStyle = '#f2eadc';
      for (let by = dy - 42; by <= dy - 28; by += 4) ctx.fillRect(dx + dw - 4, by, 1, 2);

      // Rooftop Signature DAISO Red Signboard + Authentic DAISO Logo Mark & Crisp Warm-White "DAISO" Text
      ctx.fillStyle = daisoRed;
      ctx.fillRect(dx + 1, dy - dh - 8, dw - 2, 8);
      ctx.fillStyle = daisoRedLit;
      ctx.fillRect(dx + 1, dy - dh - 8, dw - 2, 1);
      ctx.fillStyle = daisoRedDark;
      ctx.fillRect(dx + 1, dy - dh - 1, dw - 2, 1);

      const ly = dy - dh - 6; // 5px tall logo baseline
      // Iconic DAISO geometric square-ribbon emblem (warm-white emblem with signature red center split, 5x5)
      const ex = dx + 4;
      ctx.fillStyle = '#f2eadc';
      ctx.fillRect(ex, ly, 5, 5);
      ctx.fillStyle = daisoRed;
      ctx.fillRect(ex + 2, ly + 1, 1, 3);
      ctx.fillRect(ex + 1, ly + 2, 3, 1);
      ctx.fillStyle = '#f2eadc';
      ctx.fillRect(ex + 2, ly + 2, 1, 1);

      // Crisp Hand-Tuned Bold Warm-White "DAISO" Lettering
      ctx.fillStyle = '#f2eadc';
      // D (dx + 12)
      ctx.fillRect(dx + 12, ly, 3, 1);
      ctx.fillRect(dx + 12, ly + 1, 1, 3);
      ctx.fillRect(dx + 15, ly + 1, 1, 3);
      ctx.fillRect(dx + 12, ly + 4, 3, 1);
      // A (dx + 17)
      ctx.fillRect(dx + 18, ly, 2, 1);
      ctx.fillRect(dx + 17, ly + 1, 1, 4);
      ctx.fillRect(dx + 20, ly + 1, 1, 4);
      ctx.fillRect(dx + 18, ly + 2, 2, 1);
      // I (dx + 22)
      ctx.fillRect(dx + 22, ly, 3, 1);
      ctx.fillRect(dx + 23, ly + 1, 1, 3);
      ctx.fillRect(dx + 22, ly + 4, 3, 1);
      // S (dx + 26)
      ctx.fillRect(dx + 27, ly, 3, 1);
      ctx.fillRect(dx + 26, ly + 1, 1, 1);
      ctx.fillRect(dx + 27, ly + 2, 2, 1);
      ctx.fillRect(dx + 29, ly + 3, 1, 1);
      ctx.fillRect(dx + 26, ly + 4, 3, 1);
      // O (dx + 31)
      ctx.fillRect(dx + 32, ly, 2, 1);
      ctx.fillRect(dx + 31, ly + 1, 1, 3);
      ctx.fillRect(dx + 34, ly + 1, 1, 3);
      ctx.fillRect(dx + 32, ly + 4, 2, 1);
    }
    // Iconic Myeong-dong OLIVE YOUNG Flagship Store right beside DAISO (sunset-muted olive/ivory & 2-line sign, x: 1068..1104)
    {
      const ox = 1068, oy = 466, ow = 36, oh = 50;
      const oyGreen = '#6f9934';
      const oyGreenLit = '#8cb54a';
      const oyGreenDark = '#4a6921';

      // Outer dark silhouette (main flagship body + tall 2-line OLIVE YOUNG rooftop signboard)
      ctx.fillStyle = p.outline;
      ctx.fillRect(ox, oy - oh, ow, oh);
      ctx.fillRect(ox, oy - oh - 15, ow, 16);

      // Warm twilight off-white exterior facade + soft shaded right flank
      ctx.fillStyle = '#dad9cc';
      ctx.fillRect(ox + 1, oy - oh + 1, ow - 6, oh - 2);
      ctx.fillStyle = '#a6ab9d';
      ctx.fillRect(ox + ow - 5, oy - oh + 1, 4, oh - 2);

      // Signature Olive-Green top parapet fascia & mid-floor brand ribbon
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + 1, oy - oh + 1, ow - 2, 3);
      ctx.fillStyle = oyGreenLit;
      ctx.fillRect(ox + 1, oy - oh + 1, ow - 6, 1);
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + 1, oy - 18, ow - 6, 3);
      ctx.fillStyle = oyGreenDark;
      ctx.fillRect(ox + ow - 5, oy - 18, 4, 3);
      ctx.fillStyle = oyGreenLit;
      ctx.fillRect(ox + 1, oy - 18, ow - 6, 1);

      // Warm 3F & 2F Panoramic K-Beauty Skincare & Cosmetics Showcase Windows
      const beautyCols = ['#8cb54a', '#d68194', '#6cb3a6', '#e0c272', '#b097cf'];
      for (let floor = 0; floor < 2; floor++) {
        const wy = oy - 44 + floor * 13;
        ctx.fillStyle = '#1f2622';
        ctx.fillRect(ox + 3, wy, ow - 10, 10);
        ctx.fillStyle = '#334d44';
        ctx.fillRect(ox + 4, wy + 1, ow - 12, 3); // upper glass sheen
        ctx.fillStyle = '#edd495';
        ctx.fillRect(ox + 4, wy + 4, ow - 12, 5); // warm illuminated cosmetic showroom
        // Tiny muted K-beauty display bottles & mullion dividers
        for (let sx = 0; sx < 3; sx++) {
          const px = ox + 6 + sx * 8;
          ctx.fillStyle = beautyCols[(floor * 2 + sx) % beautyCols.length];
          ctx.fillRect(px, wy + 6, 3, 2);
          ctx.fillStyle = '#f5ebd0';
          ctx.fillRect(px, wy + 4, 2, 1);
          if (sx > 0) {
            ctx.fillStyle = '#242e29';
            ctx.fillRect(px - 2, wy + 1, 1, 8);
          }
        }
      }

      // 1F Iconic Olive Young Green Portal Frame, Glass Entrance & Coral/Green Beauty Stands
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + 2, oy - 15, ow - 8, 14);
      ctx.fillStyle = oyGreenLit;
      ctx.fillRect(ox + 3, oy - 14, ow - 10, 1);
      ctx.fillStyle = '#1f2622';
      ctx.fillRect(ox + 4, oy - 12, ow - 12, 11);
      ctx.fillStyle = '#e8cd8b';
      ctx.fillRect(ox + 5, oy - 11, ow - 14, 9);
      ctx.fillStyle = '#f5e8c6';
      ctx.fillRect(ox + 7, oy - 10, ow - 18, 2);
      ctx.fillStyle = '#2c3832';
      ctx.fillRect(ox + 16, oy - 11, 1, 9); // glass entry door split
      ctx.fillStyle = '#d16f82';
      ctx.fillRect(ox + 6, oy - 5, 3, 3); // K-beauty promo stand
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + 23, oy - 5, 3, 3);

      // Vertical Olive-Green blade sign accent on right shaded corner
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + ow - 4, oy - 42, 3, 20);
      ctx.fillStyle = '#f0ebd8';
      for (let by = oy - 40; by <= oy - 26; by += 4) ctx.fillRect(ox + ow - 3, by, 1, 2);

      // Two-Line Signature OLIVE YOUNG Rooftop Signboard (muted olive-green + crisp warm-white 2-line "OLIVE / YOUNG")
      ctx.fillStyle = oyGreen;
      ctx.fillRect(ox + 1, oy - oh - 14, ow - 2, 14);
      ctx.fillStyle = oyGreenLit;
      ctx.fillRect(ox + 1, oy - oh - 14, ow - 2, 1);
      ctx.fillStyle = oyGreenDark;
      ctx.fillRect(ox + 1, oy - oh - 1, ow - 2, 1);
      // Subtle muted rose-coral dot accents flanking line 1
      ctx.fillStyle = '#d98494';
      ctx.fillRect(ox + 4, oy - oh - 10, 2, 2);
      ctx.fillRect(ox + ow - 6, oy - oh - 10, 2, 2);
      // Line 1: "OLIVE" & Line 2: "YOUNG"
      arch.drawMicroText(ctx, 'OLIVE', ox + 9, oy - oh - 12, '#f0ebd8');
      arch.drawMicroText(ctx, 'YOUNG', ox + 9, oy - oh - 6,  '#f0ebd8');
    }

    // 4d. Expanded West Myeong-dong Night Market & Illuminated Fountain Square (x: 1002..1105, y: 468..538)
    ctx.fillStyle = '#786c5e';
    ctx.fillRect(1002, 468, 104, 70);
    ctx.fillStyle = '#a3947f';
    ctx.fillRect(1004, 472, 100, 62);
    ctx.fillStyle = '#b5a690';
    for (let gy = 474; gy < 530; gy += 12) {
      for (let gx = 1008; gx < 1098; gx += 20) ctx.fillRect(gx, gy, 9, 5);
    }
    // 3 Additional Glowing Striped Myeong-dong Street-Food Stalls (West Street-Food Alley Expansion)
    const westStallCols = ['#e8b84c', '#d96452', '#5ca8a4'];
    for (let i = 0; i < 3; i++) {
      arch.drawStreetStall(ctx, 1008 + i * 31, 474 + (i % 2) * 2, {
        w: 23, h: 19, outline: p.outline, awningCol: westStallCols[i]
      });
    }
    // Illuminated Mini Stone Fountain Plaza Anchor at (1054, 518)
    ctx.fillStyle = p.outline;
    du.fillPixelEllipse(ctx, 1054, 518, 14, 7);
    ctx.fillStyle = '#cfc0a8';
    du.fillPixelEllipse(ctx, 1054, 518, 12, 6);
    ctx.fillStyle = '#4e8a94';
    du.fillPixelEllipse(ctx, 1054, 518, 9, 4);
    ctx.fillStyle = '#a8ebe8';
    ctx.fillRect(1053, 512, 2, 6);
    ctx.fillRect(1051, 514, 6, 2);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(1053, 511, 2, 1);
    // Warm overhead Edison light string across West Night Market Plaza
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1008, 502, 92, 1);
    for (let lx = 1012; lx < 1098; lx += 8) {
      ctx.fillStyle = (lx % 16 === 0) ? '#fff8de' : '#ffe08f';
      ctx.fillRect(lx, 503 + ((lx >> 3) & 1), 3, 2);
    }

    // 4e. Expanded West Myeong-dong Foreground Block (Boutique Hotel + Exchange/Cafe + Station Exit 2)
    arch.drawCommercialBuilding(ctx, {
      x: 996, baseY: 626, w: 50, h: 60,
      wall: '#ba7a57', shade: '#7d4e36', roof: '#423832',
      sign1: '#ffe07d', sign2: '#e87068', label: 'HOTEL',
      awningCols: ['#385259', '#f5e1be'], balcony: true, pergola: true,
      isGlass: false, outline: p.outline
    });
    arch.drawCommercialBuilding(ctx, {
      x: 1050, baseY: 626, w: 54, h: 54,
      wall: '#c7b8a1', shade: '#857a6b', roof: '#3b4a52',
      sign1: '#7ad68e', sign2: '#ffe08f', label: 'BANK',
      awningCols: ['#3d6e58', '#f5e1be'], isGlass: true, outline: p.outline
    });
    // West Station Sidewalk (x: 984..1104, y: 632..680) + Exit 2 Glass Canopy + Street Bus Shelter
    ctx.fillStyle = '#998b78';
    ctx.fillRect(984, 632, 120, 48);
    ctx.fillStyle = '#857766';
    for (let sx = 996; sx < 1104; sx += 16) ctx.fillRect(sx, 632, 1, 48);
    ctx.fillRect(984, 656, 120, 1);
    ctx.fillStyle = '#d9b252';
    ctx.fillRect(984, 676, 120, 3);
    // Myeong-dong Station Exit 2 Canopy (x: 1004..1044)
    ctx.fillStyle = p.outline;
    ctx.fillRect(1004, 643, 38, 22);
    ctx.fillStyle = '#335a61';
    ctx.fillRect(1006, 645, 34, 9);
    ctx.fillStyle = '#7bc2c7';
    ctx.fillRect(1008, 646, 30, 4);
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1008, 654, 30, 10);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(1012, 655, 22, 2);
    ctx.fillStyle = '#b8a68e';
    ctx.fillRect(1012, 658, 22, 1);
    // Myeong-dong Boulevard Bus Stop Shelter (x: 1058..1094)
    ctx.fillStyle = p.outline;
    ctx.fillRect(1058, 651, 36, 17);
    ctx.fillStyle = '#456b73';
    ctx.fillRect(1059, 652, 34, 4);
    ctx.fillStyle = '#8cc4c2';
    ctx.fillRect(1060, 656, 32, 10);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(1068, 658, 16, 5);
    ctx.fillStyle = '#5c4232';
    ctx.fillRect(1062, 664, 28, 2);

    // 4f. Upper East Myeong-dong Pedestrian Promenade Flagstones (tucked along Road C)
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1134, 377, 142, 1);
    for (let lx = 1138; lx < 1274; lx += 8) {
      ctx.fillStyle = (lx % 16 === 0) ? '#fff8de' : '#ffe08f';
      ctx.fillRect(lx, 378 + ((lx >> 3) & 1), 3, 2);
    }

    // 5. Mid Row (East 2nd Building Line): KPOP Boutique + Scaled Gothic Myeong-dong Cathedral + MART
    arch.drawCommercialBuilding(ctx, {
      x: 1134, baseY: 466, w: 44, h: 48,
      wall: '#536b70', shade: '#35464a', roof: '#2a363b',
      sign1: '#82d9d4', sign2: '#f28c78', label: 'KPOP',
      isGlass: true, outline: p.outline
    });

    // Scaled-Down High-Detail Gothic Myeong-dong Cathedral (Center of East 2nd Row)
    {
      const mx = 1184, my = 466;
      const cw = 62;
      const cx = mx + 31; // 1215

      // Compact green courtyard hedge pad & stone entrance steps
      ctx.fillStyle = '#243c1e';
      ctx.fillRect(mx - 3, my - 5, cw + 6, 7);
      ctx.fillStyle = '#47632e';
      ctx.fillRect(mx - 2, my - 4, cw + 4, 5);
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx - 1, my - 4, cw + 2, 6);
      ctx.fillStyle = '#b8aa96';
      ctx.fillRect(mx, my - 3, cw, 4);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(cx - 8, my - 3, 16, 2);
      ctx.fillRect(cx - 10, my - 1, 20, 2);

      // Nave body & pitched slate roof with sunlit tile highlight
      ctx.fillStyle = p.outline;
      ctx.fillRect(mx, my - 36, cw, 33);
      du.fillPoly(ctx, [[mx - 2, my - 34], [cx, my - 49], [mx + cw + 2, my - 34]]);
      ctx.fillStyle = '#2d4047';
      du.fillPoly(ctx, [[mx, my - 34], [cx, my - 47], [mx + cw, my - 34]]);
      ctx.fillStyle = '#4f6a73';
      du.fillPoly(ctx, [[mx + 3, my - 34], [cx, my - 46], [cx, my - 34]]);
      du.drawLineThick(ctx, mx + 3, my - 35, cx, my - 47, 1, '#7ba8ab');
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(mx, my - 34, cw, 2);

      // Warm Gothic red-brick facade with crisp brick courses
      ctx.fillStyle = '#994c3b';
      ctx.fillRect(mx + 2, my - 32, 49, 29);
      ctx.fillStyle = '#6b3326';
      ctx.fillRect(mx + 51, my - 32, 9, 29);
      ctx.fillStyle = 'rgba(46, 20, 14, 0.34)';
      for (let by = my - 29; by < my - 4; by += 3) ctx.fillRect(mx + 2, by, cw - 4, 1);

      // Four Gothic stone-capped buttresses with slender pinnacles
      const buttresses = [mx + 1, mx + 17, mx + 41, mx + 57];
      for (let i = 0; i < buttresses.length; i++) {
        const bx = buttresses[i];
        ctx.fillStyle = p.outline;
        ctx.fillRect(bx, my - 41, 4, 38);
        ctx.fillStyle = '#b55c45';
        ctx.fillRect(bx + 1, my - 35, 2, 32);
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(bx + 1, my - 40, 2, 4);
        ctx.fillRect(bx + 1, my - 24, 2, 2);
        ctx.fillRect(bx + 1, my - 14, 2, 2);
      }

      // Three pointed Gothic portals with carved arches & warm interior light
      const portals = [
        { px: mx + 7,  pw: 8,  ph: 12 },
        { px: mx + 25, pw: 12, ph: 16 },
        { px: mx + 47, pw: 8,  ph: 12 }
      ];
      for (let i = 0; i < portals.length; i++) {
        const pt = portals[i];
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(pt.px - 1, my - pt.ph - 3, pt.pw + 2, pt.ph);
        ctx.fillRect(pt.px + 1, my - pt.ph - 5, pt.pw - 2, 3);
        ctx.fillStyle = '#241a14';
        ctx.fillRect(pt.px + 1, my - pt.ph - 1, pt.pw - 2, pt.ph - 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(pt.px + 2, my - pt.ph + 2, pt.pw - 4, pt.ph - 5);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(pt.px + Math.floor(pt.pw * 0.5) - 1, my - pt.ph + 4, 2, 2);
      }

      // Flanking stained-glass lancet windows
      const lancets = [mx + 9, mx + 48];
      for (let i = 0; i < lancets.length; i++) {
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(lancets[i] - 1, my - 29, 6, 9);
        ctx.fillStyle = '#33525c';
        ctx.fillRect(lancets[i], my - 28, 4, 7);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(lancets[i] + 1, my - 27, 2, 5);
      }

      // Luminous stained-glass rose window
      ctx.fillStyle = '#e3d5be';
      du.fillPixelDisc(ctx, cx, my - 26, 6);
      ctx.fillStyle = '#223038';
      du.fillPixelDisc(ctx, cx, my - 26, 4);
      ctx.fillStyle = '#e86858'; ctx.fillRect(cx - 1, my - 29, 3, 2);
      ctx.fillStyle = '#6ed4cf'; ctx.fillRect(cx - 3, my - 27, 2, 2);
      ctx.fillStyle = '#6ed4cf'; ctx.fillRect(cx + 2, my - 27, 2, 2);
      ctx.fillStyle = '#ffe27a'; ctx.fillRect(cx - 1, my - 27, 3, 2);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(cx, my - 27, 1, 1);

      // Tall Gothic belfry bell tower, twin golden louvers, slate spire & golden cross (clears Hanok Row B!)
      ctx.fillStyle = p.outline;
      ctx.fillRect(cx - 9, my - 68, 18, 35);
      du.fillPoly(ctx, [[cx - 9, my - 66], [cx, my - 90], [cx + 9, my - 66]]);
      ctx.fillStyle = '#a65441';
      ctx.fillRect(cx - 7, my - 66, 11, 32);
      ctx.fillStyle = '#73372a';
      ctx.fillRect(cx + 4, my - 66, 3, 32);
      ctx.fillStyle = '#e6d8c0';
      ctx.fillRect(cx - 8, my - 66, 16, 2);
      ctx.fillRect(cx - 8, my - 50, 16, 2);
      ctx.fillStyle = '#1f1814';
      ctx.fillRect(cx - 5, my - 62, 4, 9);
      ctx.fillRect(cx + 1, my - 62, 4, 9);
      ctx.fillStyle = '#f2c872';
      ctx.fillRect(cx - 4, my - 61, 2, 7);
      ctx.fillRect(cx + 2, my - 61, 2, 7);
      ctx.fillStyle = '#dfd2bc';
      ctx.fillRect(cx - 9, my - 72, 2, 6);
      ctx.fillRect(cx + 7, my - 72, 2, 6);
      ctx.fillStyle = '#384e57';
      du.fillPoly(ctx, [[cx - 7, my - 66], [cx, my - 88], [cx + 7, my - 66]]);
      ctx.fillStyle = '#60828c';
      du.fillPoly(ctx, [[cx - 6, my - 66], [cx, my - 86], [cx, my - 66]]);
      // Golden cross finial (peeks cleanly at y=371..378 inside pedestrian street, 0 overlap with Hanoks!)
      ctx.fillStyle = '#ffe07d';
      ctx.fillRect(cx - 1, my - 95, 2, 8);
      ctx.fillRect(cx - 4, my - 92, 8, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx - 1, my - 95, 1, 5);

      // Warm courtyard lamps flanking cathedral entrance
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(mx + 14, my - 7, 2, 2);
      ctx.fillRect(mx + 46, my - 7, 2, 2);
    }

    arch.drawCommercialBuilding(ctx, {
      x: 1250, baseY: 468, w: 30, h: 52,
      wall: '#c7b8a1', shade: '#857b6c', roof: '#3d4c52',
      sign1: '#7ad68e', sign2: null, label: 'MART',
      isGlass: true, outline: p.outline
    });

    // 6. Main East Street-Food Avenue with Cobble Pavers & String Lights (clears Road D at y=548)
    ctx.fillStyle = '#786c5e';
    ctx.fillRect(1126, 466, 154, 72);
    ctx.fillStyle = '#9e8f7b';
    ctx.fillRect(1128, 472, 152, 62);
    ctx.fillStyle = '#b3a38d';
    for (let gy = 474; gy < 530; gy += 12) {
      const sh = ((gy - 474) % 24 === 0) ? 0 : 11;
      for (let gx = 1132 + sh; gx < 1272; gx += 22) ctx.fillRect(gx, gy, 10, 5);
    }
    ctx.fillStyle = '#827464';
    for (let gx = 1144; gx < 1280; gx += 22) ctx.fillRect(gx, 472, 1, 62);
    for (let gy = 484; gy < 534; gy += 12) ctx.fillRect(1128, gy, 152, 1);

    // 5 Glowing Striped Myeong-dong Street-Food Stalls via ArchKit v2
    const stallCols = ['#d96452', '#e8b84c', '#5ca8a4', '#d97892', '#82a858'];
    for (let i = 0; i < 5; i++) {
      arch.drawStreetStall(ctx, 1132 + i * 30, 474 + (i % 2) * 3, {
        w: 23, h: 19, outline: p.outline, awningCol: stallCols[i % stallCols.length]
      });
    }
    // Overhead festive Edison light wire across street-food alley
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1130, 502, 146, 1);
    for (let lx = 1134; lx < 1274; lx += 8) {
      ctx.fillStyle = (lx % 16 === 0) ? '#fff8de' : '#ffe08f';
      ctx.fillRect(lx, 503 + ((lx >> 3) & 1), 3, 2);
    }

    // 7. Foreground Row of Myeong-dong Corner Shops (Upgraded 4-Pass ArchKit v2)
    arch.drawCommercialBuilding(ctx, {
      x: 1148, baseY: 626, w: 54, h: 60,
      wall: '#c7b8a1', shade: '#857a6b', roof: '#45545c',
      sign1: '#e87068', sign2: '#ffe38a', label: 'CAFE',
      awningCols: ['#bd4e3a', '#f5e1be'], balcony: true, pergola: true,
      isGlass: false, outline: p.outline
    });
    arch.drawCommercialBuilding(ctx, {
      x: 1206, baseY: 624, w: 48, h: 54,
      wall: '#5a7378', shade: '#384a4f', roof: '#2b383c',
      sign1: '#82d9d4', sign2: '#f28c78', label: 'BAR',
      isGlass: true, outline: p.outline
    });
    arch.drawCommercialBuilding(ctx, {
      x: 1258, baseY: 628, w: 24, h: 50,
      wall: '#b58454', shade: '#785535', roof: '#4a3d33',
      sign1: '#ffe07d', sign2: null,
      isGlass: false, outline: p.outline
    });

    // 8. Foreground East Myeong-dong Station Sidewalk & Detailed Exit 3 Glass Canopy (joins Main Boulevard!)
    ctx.fillStyle = '#998b78';
    ctx.fillRect(1126, 632, 154, 48);
    // Sidewalk stone tiles & tactile edge
    ctx.fillStyle = '#857766';
    for (let sx = 1136; sx < 1278; sx += 16) ctx.fillRect(sx, 632, 1, 48);
    ctx.fillRect(1126, 656, 154, 1);
    ctx.fillStyle = '#d9b252';
    ctx.fillRect(1126, 676, 154, 3);

    // Myeong-dong Station Exit 3 Glass-Truss Canopy + Line 4 Metro Totem Sign + Descending Stairs
    ctx.fillStyle = p.outline;
    ctx.fillRect(1144, 643, 42, 22);
    // Slanted steel-framed glass roof
    ctx.fillStyle = '#335a61';
    ctx.fillRect(1146, 645, 38, 9);
    ctx.fillStyle = '#7bc2c7';
    ctx.fillRect(1148, 646, 34, 4);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(1150, 646, 26, 1);
    // Steel roof mullions
    ctx.fillStyle = '#243a40';
    for (let rx = 1154; rx < 1182; rx += 8) ctx.fillRect(rx, 645, 1, 9);
    // Descending recessed subway stairs with warm underground glow
    ctx.fillStyle = '#241c18';
    ctx.fillRect(1148, 654, 34, 10);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(1152, 655, 26, 2);
    ctx.fillStyle = '#b8a68e';
    ctx.fillRect(1152, 658, 26, 1);
    ctx.fillStyle = '#8f7d69';
    ctx.fillRect(1152, 661, 26, 1);
    // Metro Line 4 Totem Pole Signpost ("M") beside exit
    ctx.fillStyle = p.outline;
    ctx.fillRect(1191, 642, 10, 23);
    ctx.fillStyle = '#3b4a52';
    ctx.fillRect(1192, 643, 8, 21);
    ctx.fillStyle = '#5eb0b5'; // Seoul Line 4 sky-teal badge
    ctx.fillRect(1193, 644, 6, 6);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(1194, 645, 4, 4);
    ctx.fillStyle = '#3b5963';
    ctx.fillRect(1195, 646, 2, 2);
  }

  function drawNamsanPark(ctx, p, mu, du, arch, foliage) {
    // ========================================================================
    // NAMSAN PARK (Brook + Wooden Footbridge + Trails + Badminton Court + Benches + Meadow + Trees)
    // ========================================================================
    // 1. Lush Sunlit Park Meadow Contours & Grass Tufts
    ctx.fillStyle = '#47612d';
    du.fillPoly(ctx, [
      [330, 460], [344, 554], [362, 604], [488, 614],
      [524, 668], [516, 720], [218, 720], [262, 624], [308, 498]
    ]);
    ctx.fillStyle = '#5c7837';
    du.fillPoly(ctx, [
      [322, 520], [340, 594], [486, 622], [508, 706],
      [252, 712], [286, 610]
    ]);
    ctx.fillStyle = '#738e42';
    du.fillPixelEllipse(ctx, 412, 660, 74, 38);
    du.fillPixelEllipse(ctx, 294, 650, 42, 26);

    // 2. Winding Park Walking Trails (stone-bordered warm dirt/brick paths)
    const prevCap = ctx.lineCap;
    const prevJoin = ctx.lineJoin;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const parkWestTrail = [[238, 720], [266, 658], [288, 604], [326, 566], [338, 514], [346, 464]];
    const parkEastLoop  = [[288, 604], [342, 616], [426, 622], [498, 636], [506, 686], [478, 718]];
    const parkSouthLink = [[354, 620], [354, 696], [328, 720]];

    const strokeTrail = (pts, w) => {
      du.drawStrokePath(ctx, pts, w + 6, '#5c4632');
      du.drawStrokePath(ctx, pts, w + 2, '#9e7d57');
      du.drawStrokePath(ctx, pts, w - 3, '#c9ab81');
    };
    strokeTrail(parkWestTrail, 14);
    strokeTrail(parkEastLoop, 12);
    strokeTrail(parkSouthLink, 10);
    ctx.lineCap = prevCap;
    ctx.lineJoin = prevJoin;

    // 3. Babbling Namsan Mountain Brook with Pebbled Banks & Mossy Stones
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    du.drawStrokePath(ctx, PARK_STREAM_PTS, 22, '#3d4f32'); // mossy bank shadow
    du.drawStrokePath(ctx, PARK_STREAM_PTS, 18, '#8c8170'); // river pebble stones
    du.drawStrokePath(ctx, PARK_STREAM_PTS, 14, '#3d686e'); // deep brook water
    du.drawStrokePath(ctx, PARK_STREAM_PTS, 10, '#5c999c'); // mid turquoise brook
    du.drawStrokePath(ctx, PARK_STREAM_PTS, 4,  '#8cc7c4'); // sunlit central current
    ctx.lineCap = prevCap;
    ctx.lineJoin = prevJoin;

    // Stream pebbles, mossy boulders & crisp white water foam specks along brook
    const streamRocks = [
      [318, 488], [330, 504], [306, 540], [318, 562],
      [296, 628], [316, 646], [308, 684], [322, 698]
    ];
    for (let i = 0; i < streamRocks.length; i++) {
      const rx = streamRocks[i][0];
      const ry = streamRocks[i][1];
      ctx.fillStyle = p.outline;
      ctx.fillRect(rx - 1, ry - 1, 7, 5);
      ctx.fillStyle = '#8f8475';
      ctx.fillRect(rx, ry, 5, 3);
      ctx.fillStyle = '#c4baa8';
      ctx.fillRect(rx, ry, 3, 1);
      ctx.fillStyle = '#5a7837';
      ctx.fillRect(rx + 2, ry, 2, 1);
      // Tiny sparkling brook water foam next to rock
      ctx.fillStyle = '#e8f9fa';
      ctx.fillRect(rx - 3, ry + 3, 4, 1);
    }

    // 4. Charming Arched Wooden Footbridge spanning the Brook at (306, 602)
    {
      const bx = 290;
      const by = 594;
      ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
      ctx.fillRect(bx + 2, by + 13, 30, 4);
      ctx.fillStyle = p.outline;
      ctx.fillRect(bx, by + 2, 34, 12);
      // Arched timber deck planks
      ctx.fillStyle = '#99623b';
      ctx.fillRect(bx + 1, by + 4, 32, 9);
      ctx.fillStyle = '#c48a5c';
      ctx.fillRect(bx + 1, by + 4, 32, 2);
      ctx.fillStyle = '#5c3820';
      for (let px = bx + 4; px < bx + 32; px += 4) ctx.fillRect(px, by + 4, 1, 9);
      // Carved wooden bridge railings & corner posts
      ctx.fillStyle = '#4f2c18';
      ctx.fillRect(bx, by, 34, 3);
      ctx.fillRect(bx, by + 11, 34, 3);
      ctx.fillStyle = '#c48a5c';
      ctx.fillRect(bx + 1, by, 32, 1);
      ctx.fillRect(bx + 1, by + 11, 32, 1);
      for (let rx = bx + 2; rx <= bx + 30; rx += 7) {
        ctx.fillStyle = '#e3b664';
        ctx.fillRect(rx, by - 1, 2, 2);
      }
    }

    // 5. High-Detail Outdoor Namsan Park Badminton Court (x: 374..486, y: 636..692)
    {
      const cx = 374;
      const cy = 636;
      const cw = 112;
      const ch = 54;
      const midX = cx + Math.floor(cw * 0.5); // 430

      // Concrete perimeter curb & ground shadow
      ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
      ctx.fillRect(cx + 2, cy + ch - 1, cw + 2, 4);
      ctx.fillStyle = p.outline;
      ctx.fillRect(cx - 2, cy - 2, cw + 4, ch + 4);
      ctx.fillStyle = '#b5a690';
      ctx.fillRect(cx - 1, cy - 1, cw + 2, ch + 2);

      // Classic Korean park outdoor badminton court surface (terracotta outer apron + deep emerald playing floor)
      ctx.fillStyle = '#8c5a44';
      ctx.fillRect(cx, cy, cw, ch);
      ctx.fillStyle = '#3c6647';
      ctx.fillRect(cx + 6, cy + 5, cw - 12, ch - 10);
      ctx.fillStyle = '#497854';
      ctx.fillRect(cx + 8, cy + 7, cw - 16, ch - 14);

      // Crisp White Painted Badminton Court Lines (outer doubles, inner singles, service & center lines)
      ctx.fillStyle = '#f2ebdc';
      ctx.fillRect(cx + 6, cy + 5, cw - 12, 1);          // top boundary
      ctx.fillRect(cx + 6, cy + ch - 6, cw - 12, 1);     // bottom boundary
      ctx.fillRect(cx + 6, cy + 5, 1, ch - 10);          // left baseline
      ctx.fillRect(cx + cw - 7, cy + 5, 1, ch - 10);     // right baseline
      ctx.fillRect(cx + 6, cy + 10, cw - 12, 1);         // top singles sideline
      ctx.fillRect(cx + 6, cy + ch - 11, cw - 12, 1);    // bottom singles sideline
      ctx.fillRect(cx + 15, cy + 5, 1, ch - 10);         // left back service line
      ctx.fillRect(cx + cw - 16, cy + 5, 1, ch - 10);    // right back service line
      ctx.fillRect(midX - 14, cy + 5, 1, ch - 10);       // left short service line
      ctx.fillRect(midX + 14, cy + 5, 1, ch - 10);       // right short service line
      ctx.fillRect(cx + 6, cy + Math.floor(ch * 0.5), midX - cx - 20, 1);
      ctx.fillRect(midX + 14, cy + Math.floor(ch * 0.5), cx + cw - 7 - (midX + 14), 1);

      // Central Steel Net Posts & Stretched Pixel Mesh Badminton Net (x = midX)
      ctx.fillStyle = 'rgba(20, 14, 10, 0.25)';
      ctx.fillRect(midX + 1, cy + 5, 4, ch - 10); // net cast shadow
      ctx.fillStyle = '#1f282b';
      ctx.fillRect(midX - 1, cy - 2, 3, 8);       // top steel post
      ctx.fillRect(midX - 1, cy + ch - 8, 3, 10); // bottom steel post
      ctx.fillStyle = '#e6dfd3';
      ctx.fillRect(midX, cy + 2, 1, ch - 4);      // bright white top net tape
      // Fine mesh grid pixels
      ctx.fillStyle = 'rgba(242, 235, 220, 0.58)';
      for (let ny = cy + 4; ny < cy + ch - 5; ny += 3) {
        ctx.fillRect(midX - 1, ny, 3, 1);
      }

      // Two Lively Pixel Badminton Players on Court with Raised Rackets
      const drawPlayer = (px, py, shirtCol, facingRight) => {
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(px - 2, py + 7, 7, 2);
        ctx.fillStyle = p.outline;
        ctx.fillRect(px - 1, py - 2, 6, 10);
        ctx.fillStyle = '#ecc29a';
        ctx.fillRect(px, py - 1, 4, 3);
        ctx.fillStyle = shirtCol;
        ctx.fillRect(px, py + 2, 4, 3);
        ctx.fillStyle = '#2d3a42';
        ctx.fillRect(px, py + 5, 4, 2);
        // Tiny badminton racket
        const rx = facingRight ? px + 5 : px - 3;
        ctx.fillStyle = '#241c18';
        ctx.fillRect(rx, py - 1, 1, 4);
        ctx.fillStyle = '#f5e1be';
        ctx.fillRect(rx - 1, py - 4, 3, 3);
      };
      drawPlayer(cx + 26, cy + 22, '#e8c468', true);
      drawPlayer(cx + 80, cy + 26, '#d96452', false);
    }

    // 6. Slatted Wooden Park Benches & Vintage Park Lamps along Trails & Badminton Court
    arch.drawBench(ctx, 354, 606, p.outline);
    arch.drawBench(ctx, 418, 616, p.outline);
    arch.drawBench(ctx, 250, 626, p.outline);
    arch.drawBench(ctx, 398, 698, p.outline);
    arch.drawStreetlampPost(ctx, 344, 594, { style: 'vintage', outline: p.outline, lampGlow: p.lampGlow });
    arch.drawStreetlampPost(ctx, 496, 632, { style: 'vintage', outline: p.outline, lampGlow: p.lampGlow });

    // 7. Wildflower Tufts, Grass Blades & Framing Namsan Park Trees
    for (let i = 0; i < 65; i++) {
      const gx = 240 + Math.floor(mu.hash2D(i * 11, 73) * 265);
      const gy = 500 + Math.floor(mu.hash2D(i * 17, 91) * 212);
      // Skip badminton court & stream center
      if (gx > 368 && gx < 492 && gy > 630 && gy < 696) continue;
      if (Math.abs(gx - 310) < 12) continue;
      ctx.fillStyle = (i % 3 === 0) ? '#8da352' : '#3a5429';
      ctx.fillRect(gx, gy, 3, 2);
      if (i % 7 === 0) {
        ctx.fillStyle = (i % 14 === 0) ? '#f5e1be' : '#f4bc8c';
        ctx.fillRect(gx + 1, gy - 1, 2, 1);
      }
    }

    // Lush Park Pine & Broadleaf Trees framing the valley without obstructing brook/trails/court
    const parkTrees = [
      [336, 488, 12], [292, 540, 13], [336, 544, 11],
      [272, 588, 12], [332, 580, 11], [234, 672, 14],
      [254, 704, 15], [338, 668, 12], [344, 704, 13],
      [498, 608, 12], [508, 672, 13], [496, 708, 14],
      [444, 712, 12], [386, 714, 13]
    ];
    for (let i = 0; i < parkTrees.length; i++) {
      const pt = parkTrees[i];
      if ((i & 1) === 0) {
        foliage.drawPine(ctx, pt[0], pt[1], pt[2], i * 19 + 7, p);
      } else {
        foliage.drawBroadleaf(ctx, pt[0], pt[1], pt[2], i * 23 + 11, p, 'auto');
      }
    }
  }

  function drawNamsanLibrary(ctx, p, du, arch) {
    // High-Detail Seoul Namsan Public Library (Nestled between Sowol-ro & Namsan Plaza)
    const lx = 386;
    const baseY = 446;
    const w = 72;
    const h = 38;
    const ty = baseY - h; // 408
    const sideW = 14;
    const fw = w - sideW; // 58

    // 1. Terraced Granite Courtyard Pad, Retaining Curb & Broad Front Entrance Steps
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[lx - 8, baseY - 2], [lx + w + 4, baseY - 2], [lx + w + 2, baseY + 12], [lx - 10, baseY + 10]]);
    ctx.fillStyle = '#8f7d69';
    du.fillPoly(ctx, [[lx - 7, baseY + 4], [lx + w + 2, baseY + 4], [lx + w + 1, baseY + 10], [lx - 8, baseY + 9]]);
    ctx.fillStyle = '#c9baa3';
    du.fillPoly(ctx, [[lx - 7, baseY - 1], [lx + w + 2, baseY - 1], [lx + w + 2, baseY + 5], [lx - 7, baseY + 5]]);
    ctx.fillStyle = '#e3d5be';
    ctx.fillRect(lx - 6, baseY - 1, w + 7, 1);
    // Broad ceremonial granite entry stairs descending to trail
    ctx.fillStyle = p.outline;
    ctx.fillRect(lx + 15, baseY + 2, 28, 10);
    ctx.fillStyle = '#dfd0b8'; ctx.fillRect(lx + 16, baseY + 3, 26, 2);
    ctx.fillStyle = '#c4b39b'; ctx.fillRect(lx + 16, baseY + 6, 26, 2);
    ctx.fillStyle = '#a3937e'; ctx.fillRect(lx + 16, baseY + 9, 26, 2);
    // Flanking iron handrails & lush library entrance shrubs
    ctx.fillStyle = '#333b40';
    ctx.fillRect(lx + 16, baseY + 1, 1, 10);
    ctx.fillRect(lx + 41, baseY + 1, 1, 10);

    // 2. Main 3/4 Mid-Century Modernist Cream-Granite Building Volume
    ctx.fillStyle = p.outline;
    ctx.fillRect(lx - 1, ty - 1, w + 2, h + 2);
    // Sunlit warm cream granite front facade + shaded 3/4 right wing
    ctx.fillStyle = '#e3d6c1';
    ctx.fillRect(lx, ty + 3, fw, h - 3);
    ctx.fillStyle = '#a89a85';
    ctx.fillRect(lx + fw, ty + 3, sideW, h - 3);
    ctx.fillStyle = '#756857';
    ctx.fillRect(lx + fw, ty + 3, 1, h - 3); // vertical corner crease

    // Flat cantilevered concrete roof slab with parapet coping
    ctx.fillStyle = '#49585e';
    ctx.fillRect(lx - 2, ty, w + 4, 4);
    ctx.fillStyle = '#f5e6cc';
    ctx.fillRect(lx - 2, ty, fw + 3, 1);
    ctx.fillStyle = '#6e6255';
    ctx.fillRect(lx, ty + 4, fw, 1); // under-eave cast shadow

    // 3. Signature Namsan Library Horizontal Sunshade Ledges & Glowing Reading Rooms
    const floors = [ty + 7, ty + 16, ty + 25];
    for (let f = 0; f < floors.length; f++) {
      const fy = floors[f];
      // Recessed dark window band
      ctx.fillStyle = '#223238';
      ctx.fillRect(lx + 3, fy, fw - 6, 6);
      // Warm backlit reading rooms with colorful bookshelf rows & study lamps
      for (let wx = lx + 4; wx < lx + fw - 6; wx += 8) {
        ctx.fillStyle = '#456b73';
        ctx.fillRect(wx, fy + 1, 6, 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(wx, fy + 2, 6, 3);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx + 2, fy + 2, 2, 1); // reading desk lamp
        // Tiny colorful library bookshelves / seated student specks
        ctx.fillStyle = (wx % 16 === 0) ? '#bd4e3a' : '#6b4934';
        ctx.fillRect(wx + 1, fy + 4, 3, 1);
        // Vertical concrete pilaster fin
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(wx + 6, fy - 1, 2, 7);
      }
      // Protruding horizontal cream-concrete brise-soleil ledge + cast shadow below
      ctx.fillStyle = '#f5e6cc';
      ctx.fillRect(lx + 1, fy + 6, fw - 2, 1);
      ctx.fillStyle = '#9c8d7a';
      ctx.fillRect(lx + 1, fy + 7, fw - 2, 1);
      // Shaded side-wing wraparound window band
      ctx.fillStyle = '#263840';
      ctx.fillRect(lx + fw + 2, fy, sideW - 4, 5);
      ctx.fillStyle = '#c4ae78';
      ctx.fillRect(lx + fw + 3, fy + 2, sideW - 6, 2);
    }

    // 4. Recessed Ground-Floor Glass Entrance Vestibule & Protruding Porte-Cochère Canopy
    ctx.fillStyle = p.outline;
    ctx.fillRect(lx + 16, baseY - 12, 26, 12);
    ctx.fillStyle = '#49585e';
    ctx.fillRect(lx + 14, baseY - 13, 30, 3);
    ctx.fillStyle = '#dfd0b8';
    ctx.fillRect(lx + 14, baseY - 13, 30, 1);
    ctx.fillStyle = '#33525c';
    ctx.fillRect(lx + 18, baseY - 10, 22, 10);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(lx + 19, baseY - 8, 20, 8);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(lx + 22, baseY - 8, 4, 2);
    ctx.fillRect(lx + 32, baseY - 8, 4, 2);
    // Double glass lobby doors
    ctx.fillStyle = '#243a40';
    ctx.fillRect(lx + 24, baseY - 10, 1, 10);
    ctx.fillRect(lx + 29, baseY - 10, 1, 10);
    ctx.fillRect(lx + 34, baseY - 10, 1, 10);

    // 5. Rooftop Mechanical Penthouse, Crisp "LIBRARY" Signboard & Flanking Courtyard Pines
    ctx.fillStyle = p.outline;
    ctx.fillRect(lx + 10, ty - 9, 38, 9);
    ctx.fillStyle = '#24353d';
    ctx.fillRect(lx + 11, ty - 8, 36, 7);
    ctx.fillStyle = '#e3b664';
    ctx.fillRect(lx + 11, ty - 8, 36, 1);
    ctx.fillRect(lx + 11, ty - 2, 36, 1);
    arch.drawMicroText(ctx, 'LIBRARY', lx + 16, ty - 7, '#fff8de');
    // Small rooftop HVAC unit on right wing
    ctx.fillStyle = p.outline;
    ctx.fillRect(lx + fw - 4, ty - 5, 10, 5);
    ctx.fillStyle = '#c4baa8';
    ctx.fillRect(lx + fw - 3, ty - 4, 8, 4);
    ctx.fillStyle = '#2d3a40';
    ctx.fillRect(lx + fw - 1, ty - 3, 3, 2);

    // Flanking manicured library garden bushes
    const bushXs = [lx - 6, lx + fw - 4];
    for (let i = 0; i < 2; i++) {
      const bx = bushXs[i];
      ctx.fillStyle = '#182b16';
      ctx.fillRect(bx, baseY - 6, 9, 7);
      ctx.fillStyle = '#3a5429';
      ctx.fillRect(bx + 1, baseY - 7, 7, 6);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(bx + 2, baseY - 7, 4, 2);
    }
  }

  function drawSeoulStation(ctx, p, du, arch) {
    // High-Detail Seoul Station Complex (Historic Culture Station Seoul 284 + Modern KTX Glass Terminal + Plaza)
    // Positioned cleanly in the newly opened northern vista (x: 854..1054, baseY: 312)
    const baseY = 312;

    // 1. Elevated Urban Forecourt Terrace & Granite Retaining Base
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[846, 311], [1058, 311], [1060, 330], [844, 328]]);
    // Forecourt granite plaza paving
    ctx.fillStyle = '#c9baa2';
    ctx.fillRect(848, 312, 208, 10);
    ctx.fillStyle = '#dfd0b8';
    ctx.fillRect(852, 313, 200, 5);
    ctx.fillStyle = '#a89982';
    for (let px = 858; px < 1052; px += 12) ctx.fillRect(px, 313, 1, 8);
    // Station taxi drop-off asphalt lane & zebra crosswalk
    ctx.fillStyle = '#4c4d4a';
    ctx.fillRect(848, 322, 208, 6);
    ctx.fillStyle = '#5c5d59';
    ctx.fillRect(848, 323, 208, 3);
    ctx.fillStyle = '#e0c68b';
    for (let dx = 856; dx < 1048; dx += 16) ctx.fillRect(dx, 324, 6, 1);
    ctx.fillStyle = '#ebe2d1';
    for (let cx = 906; cx <= 926; cx += 4) ctx.fillRect(cx, 322, 2, 5);

    // 2. Modern Glass KTX Seoul Station Terminal (x: 978..1052)
    {
      const kx = 978, kw = 72;
      // Main terminal silhouette
      ctx.fillStyle = p.outline;
      ctx.fillRect(kx, baseY - 36, kw, 36);
      // Sweeping cantilevered steel truss roof overhang
      du.fillPoly(ctx, [[kx - 3, baseY - 37], [kx + kw + 4, baseY - 37], [kx + kw + 2, baseY - 30], [kx - 2, baseY - 30]]);
      ctx.fillStyle = '#c8d2d4';
      ctx.fillRect(kx - 1, baseY - 36, kw + 3, 2);
      ctx.fillStyle = '#6b7e84';
      ctx.fillRect(kx, baseY - 34, kw + 1, 4);
      // Steel truss diagonal ribs beneath canopy
      ctx.fillStyle = '#38484f';
      for (let tx = kx + 4; tx < kx + kw - 2; tx += 7) ctx.fillRect(tx, baseY - 33, 2, 3);

      // Panoramic 2-story teal-glass curtain wall + warm backlit concourse interior
      ctx.fillStyle = '#2d4d57';
      ctx.fillRect(kx + 2, baseY - 29, kw - 4, 28);
      // Warm backlit upper & lower concourse floors
      ctx.fillStyle = '#78adb0';
      ctx.fillRect(kx + 3, baseY - 28, kw - 6, 5);
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(kx + 3, baseY - 22, kw - 6, 7);
      ctx.fillStyle = '#f2c774';
      ctx.fillRect(kx + 3, baseY - 12, kw - 6, 10);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(kx + 6, baseY - 21, kw - 12, 2);
      ctx.fillRect(kx + 6, baseY - 11, kw - 12, 2);
      // Floor slab horizontal steel spandrel beam
      ctx.fillStyle = '#3b4f57';
      ctx.fillRect(kx + 2, baseY - 15, kw - 4, 3);
      ctx.fillStyle = '#8fa8ad';
      ctx.fillRect(kx + 2, baseY - 15, kw - 4, 1);
      // Vertical curtain-wall mullions
      ctx.fillStyle = '#1e2e36';
      for (let mx = kx + 10; mx < kx + kw - 4; mx += 8) {
        ctx.fillRect(mx, baseY - 29, 2, 28);
      }
      // Glowing blue LED departure board inside concourse
      ctx.fillStyle = '#1c324a';
      ctx.fillRect(kx + 14, baseY - 10, 12, 5);
      ctx.fillStyle = '#7ef0eb';
      ctx.fillRect(kx + 15, baseY - 9, 10, 1);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(kx + 15, baseY - 7, 8, 1);

      // Rooftop "KTX" Signboard Frame (bold high-contrast 1x-legible pixel lettering)
      ctx.fillStyle = p.outline;
      ctx.fillRect(kx + 11, baseY - 46, 26, 10);
      ctx.fillStyle = '#183a66';
      ctx.fillRect(kx + 12, baseY - 45, 24, 8);
      ctx.fillStyle = '#5794d4';
      ctx.fillRect(kx + 12, baseY - 45, 24, 1);
      // Crisp hand-tuned 5px tall K, T, X with 2px letter spacing
      ctx.fillStyle = '#fff8de';
      // K (kx+16)
      ctx.fillRect(kx + 16, baseY - 43, 1, 5);
      ctx.fillRect(kx + 17, baseY - 41, 1, 1);
      ctx.fillRect(kx + 18, baseY - 42, 1, 1);
      ctx.fillRect(kx + 19, baseY - 43, 1, 1);
      ctx.fillRect(kx + 18, baseY - 40, 1, 1);
      ctx.fillRect(kx + 19, baseY - 39, 1, 1);
      // T (kx+22)
      ctx.fillRect(kx + 22, baseY - 43, 5, 1);
      ctx.fillRect(kx + 24, baseY - 42, 1, 4);
      // X (kx+29)
      ctx.fillRect(kx + 29, baseY - 43, 1, 1);
      ctx.fillRect(kx + 33, baseY - 43, 1, 1);
      ctx.fillRect(kx + 30, baseY - 42, 1, 1);
      ctx.fillRect(kx + 32, baseY - 42, 1, 1);
      ctx.fillRect(kx + 31, baseY - 41, 1, 1);
      ctx.fillRect(kx + 30, baseY - 40, 1, 1);
      ctx.fillRect(kx + 32, baseY - 40, 1, 1);
      ctx.fillRect(kx + 29, baseY - 39, 1, 1);
      ctx.fillRect(kx + 33, baseY - 39, 1, 1);

      // Steel rail tracks & streamlined KTX Bullet Train Nose peeking from right platform!
      ctx.fillStyle = '#454a4d';
      ctx.fillRect(kx + 32, baseY - 1, 44, 2);
      ctx.fillStyle = '#9aa6ab';
      ctx.fillRect(kx + 32, baseY - 1, 44, 1);
      // KTX Bullet Train Body (x: 1018..1054)
      const bx = 1018, by = baseY - 9;
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [[bx, by + 1], [bx + 28, by + 1], [bx + 36, by + 5], [bx + 36, by + 9], [bx, by + 9]]);
      ctx.fillStyle = '#e8eef0';
      du.fillPoly(ctx, [[bx + 1, by + 2], [bx + 27, by + 2], [bx + 34, by + 5], [bx + 34, by + 8], [bx + 1, by + 8]]);
      // Signature KTX cobalt-blue stripe
      ctx.fillStyle = '#2b5f9e';
      ctx.fillRect(bx + 1, by + 5, 32, 2);
      // Tinted train windows & aerodynamic cockpit glass
      ctx.fillStyle = '#243a47';
      ctx.fillRect(bx + 4, by + 3, 5, 2);
      ctx.fillRect(bx + 12, by + 3, 5, 2);
      ctx.fillRect(bx + 20, by + 3, 6, 2);
      ctx.fillStyle = '#7eb8c4';
      ctx.fillRect(bx + 27, by + 3, 4, 2);
      // Glowing warm KTX twin headlights
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(bx + 33, by + 6, 2, 2);
    }

    // 3. Historic Old Seoul Station (Culture Station Seoul 284, x: 858..976, baseY: 312)
    {
      const sx = 858, sw = 118;
      const midX = sx + 59; // 917

      // Outer structural silhouette (wings + twin corner pavilions)
      ctx.fillStyle = p.outline;
      ctx.fillRect(sx, baseY - 35, sw, 35);
      // Twin corner mansard hipped roofs (copper-verdigris)
      du.fillPoly(ctx, [[sx - 1, baseY - 34], [sx + 4, baseY - 43], [sx + 18, baseY - 43], [sx + 23, baseY - 34]]);
      du.fillPoly(ctx, [[sx + sw - 23, baseY - 34], [sx + sw - 18, baseY - 43], [sx + sw - 4, baseY - 43], [sx + sw + 1, baseY - 34]]);
      // Twin corner roof fills
      ctx.fillStyle = '#3c6b69';
      du.fillPoly(ctx, [[sx + 1, baseY - 35], [sx + 5, baseY - 42], [sx + 17, baseY - 42], [sx + 21, baseY - 35]]);
      du.fillPoly(ctx, [[sx + sw - 21, baseY - 35], [sx + sw - 17, baseY - 42], [sx + sw - 5, baseY - 42], [sx + sw - 1, baseY - 35]]);
      ctx.fillStyle = '#62a19b';
      ctx.fillRect(sx + 5, baseY - 41, 7, 5);
      ctx.fillRect(sx + sw - 17, baseY - 41, 7, 5);
      // Mini rooftop finials on twin corner pavilions
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(sx + 10, baseY - 47, 2, 5);
      ctx.fillRect(sx + sw - 12, baseY - 47, 2, 5);

      // Sloped copper wing roofs between corner pavilions & central dome
      ctx.fillStyle = p.outline;
      ctx.fillRect(sx + 21, baseY - 39, sw - 42, 6);
      ctx.fillStyle = '#427370';
      ctx.fillRect(sx + 22, baseY - 38, sw - 44, 4);
      ctx.fillStyle = '#6fa8a2';
      ctx.fillRect(sx + 22, baseY - 38, sw - 44, 1);

      // Main Red-Brick Facade (classic Culture Station Seoul 284 masonry!)
      ctx.fillStyle = '#a14b3c';
      ctx.fillRect(sx + 1, baseY - 34, sw - 2, 33);
      // Shaded right edge of each pavilion for 3D architectural relief
      ctx.fillStyle = '#733227';
      ctx.fillRect(sx + 18, baseY - 34, 4, 33);
      ctx.fillRect(sx + sw - 5, baseY - 34, 4, 33);
      // Subtle horizontal brick mortar courses
      ctx.fillStyle = '#853c2f';
      for (let by = baseY - 31; by < baseY - 7; by += 3) {
        ctx.fillRect(sx + 2, by, sw - 4, 1);
      }

      // Signature Cream-Granite Horizontal Stringcourses, Cornice & Stone Plinth
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(sx + 1, baseY - 34, sw - 2, 2); // top cornice
      ctx.fillRect(sx + 1, baseY - 21, sw - 2, 2); // mid white stone band
      ctx.fillRect(sx + 1, baseY - 7,  sw - 2, 6); // granite ground plinth
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(sx + 1, baseY - 34, sw - 2, 1);
      ctx.fillRect(sx + 1, baseY - 21, sw - 2, 1);
      ctx.fillStyle = '#a89a84';
      ctx.fillRect(sx + 1, baseY - 2,  sw - 2, 1);

      // Corner Cream-Granite Stone Quoins (interlocking decorative blocks)
      ctx.fillStyle = '#ebe0cc';
      for (let qy = baseY - 32; qy < baseY - 7; qy += 4) {
        ctx.fillRect(sx + 1, qy, 2, 2);
        ctx.fillRect(sx + 20, qy, 2, 2);
        ctx.fillRect(sx + sw - 22, qy, 2, 2);
        ctx.fillRect(sx + sw - 3, qy, 2, 2);
      }

      // Arched 2F & 1F Facade Windows across Left Wing, Corner Pavilions & Right Wing
      const winXs = [sx + 6, sx + 12, sx + 26, sx + 34, sx + 78, sx + 86, sx + 100, sx + 106];
      for (let i = 0; i < winXs.length; i++) {
        const wx = winXs[i];
        // 2F arched window with cream stone arch keystone
        ctx.fillStyle = '#ebe0cc';
        ctx.fillRect(wx, baseY - 31, 4, 1);
        ctx.fillStyle = '#241c18';
        ctx.fillRect(wx - 1, baseY - 30, 6, 8);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(wx, baseY - 29, 4, 6);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(wx, baseY - 29, 2, 2);
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(wx + 2, baseY - 29, 1, 6);
        // 1F warm glowing station hall window
        ctx.fillStyle = '#241c18';
        ctx.fillRect(wx - 1, baseY - 17, 6, 9);
        ctx.fillStyle = '#f5cb78';
        ctx.fillRect(wx, baseY - 16, 4, 7);
        ctx.fillStyle = '#fff5d1';
        ctx.fillRect(wx + 1, baseY - 15, 2, 2);
      }

      // 4. Iconic Ribbed Oxidized-Copper Central Dome (cx = 917)
      // Octagonal cream-granite dome drum
      ctx.fillStyle = p.outline;
      ctx.fillRect(midX - 18, baseY - 47, 36, 12);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(midX - 16, baseY - 46, 26, 10);
      ctx.fillStyle = '#b0a18c';
      ctx.fillRect(midX + 10, baseY - 46, 6, 10);
      // Tiny drum oculus windows
      for (let ox = midX - 13; ox <= midX + 9; ox += 6) {
        ctx.fillStyle = '#241c18';
        ctx.fillRect(ox, baseY - 44, 4, 5);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(ox + 1, baseY - 43, 2, 3);
      }

      // Main Copper-Verdigris Curved Dome (peaking around y = 250)
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, midX, baseY - 47, 19, 14);
      ctx.fillStyle = '#2f5957';
      du.fillPixelEllipse(ctx, midX, baseY - 47, 17, 12);
      ctx.fillStyle = '#47827d';
      du.fillPixelEllipse(ctx, midX - 2, baseY - 48, 14, 10);
      ctx.fillStyle = '#73b3aa';
      du.fillPixelEllipse(ctx, midX - 5, baseY - 50, 7, 6);
      ctx.fillStyle = '#a8dbd3';
      du.fillPixelEllipse(ctx, midX - 7, baseY - 52, 3, 2);
      // Copper dome vertical ribs & base collar trim
      ctx.fillStyle = '#224242';
      ctx.fillRect(midX - 8, baseY - 58, 1, 11);
      ctx.fillRect(midX,     baseY - 59, 1, 12);
      ctx.fillRect(midX + 8, baseY - 58, 1, 11);
      ctx.fillStyle = '#f2e4cc';
      ctx.fillRect(midX - 17, baseY - 47, 34, 2);

      // Dome Rooftop Lantern Cupola & Golden Spire Finial (peaking at y = 244)
      ctx.fillStyle = p.outline;
      ctx.fillRect(midX - 5, baseY - 64, 10, 6);
      ctx.fillStyle = '#53948d';
      ctx.fillRect(midX - 4, baseY - 63, 8, 4);
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(midX - 2, baseY - 62, 4, 2);
      ctx.fillStyle = '#e3b664';
      ctx.fillRect(midX - 1, baseY - 68, 2, 5);

      // 5. Grand Central Classical Portico, Arched Clock Pediment & Triple Entrance
      // Projecting central stone portico block
      ctx.fillStyle = p.outline;
      ctx.fillRect(midX - 18, baseY - 36, 36, 36);
      // Arched Renaissance gable pediment rising cleanly in front of dome drum
      du.fillPoly(ctx, [[midX - 17, baseY - 35], [midX, baseY - 45], [midX + 17, baseY - 35]]);
      ctx.fillStyle = '#e6d8c0';
      du.fillPoly(ctx, [[midX - 14, baseY - 35], [midX, baseY - 43], [midX + 14, baseY - 35]]);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(midX - 17, baseY - 35, 34, 34);
      ctx.fillStyle = '#b8a890';
      ctx.fillRect(midX + 12, baseY - 35, 5, 34);
      // Red-brick pediment inset flanking the station clock
      ctx.fillStyle = '#9e4b3c';
      ctx.fillRect(midX - 14, baseY - 33, 28, 11);
      // Glowing Circular Station Clock Face at (midX, baseY - 33)
      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, midX, baseY - 33, 6, 6);
      ctx.fillStyle = '#e3b664';
      du.fillPixelEllipse(ctx, midX, baseY - 33, 5, 5);
      ctx.fillStyle = '#fff9e6';
      du.fillPixelEllipse(ctx, midX, baseY - 33, 4, 4);
      // Clock hands (pointing to ~5:30 golden hour!)
      ctx.fillStyle = '#16110e';
      ctx.fillRect(midX, baseY - 35, 1, 3);
      ctx.fillRect(midX, baseY - 33, 3, 1);

      // Stone cornice & micro-pixel "SEOUL" station header bar
      ctx.fillStyle = '#16110e';
      ctx.fillRect(midX - 15, baseY - 22, 30, 7);
      ctx.fillStyle = '#2d474d';
      ctx.fillRect(midX - 14, baseY - 21, 28, 5);
      arch.drawMicroText(ctx, 'SEOUL', midX - 11, baseY - 21, '#ffe8a8');

      // Grand Triple Roman-Arch Entrance Portals with Warm Glowing Interior & Stone Steps
      for (let a = -1; a <= 1; a++) {
        const ax = midX + a * 10 - 3;
        const aw = a === 0 ? 8 : 6;
        const off = a === 0 ? -1 : 0;
        ctx.fillStyle = '#241c18';
        ctx.fillRect(ax + off, baseY - 14, aw, 13);
        ctx.fillRect(ax + off + 1, baseY - 15, aw - 2, 2);
        ctx.fillStyle = '#ffe296';
        ctx.fillRect(ax + off + 1, baseY - 13, aw - 2, 11);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(ax + off + 2, baseY - 12, aw - 4, 4);
      }
      // Classical pilasters between arches & broad granite entrance steps
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(midX - 15, baseY - 15, 2, 14);
      ctx.fillRect(midX + 13, baseY - 15, 2, 14);
      ctx.fillStyle = '#ebe0cc';
      ctx.fillRect(midX - 17, baseY - 2, 34, 2);
      ctx.fillStyle = '#cfc0a8';
      ctx.fillRect(midX - 19, baseY, 38, 2);
    }

    // 4. Lively Station Forecourt Details: Warm Lamps, Taxis & Commuters
    const lampXs = [866, 948, 996];
    for (let i = 0; i < lampXs.length; i++) {
      const lx = lampXs[i];
      ctx.fillStyle = p.outline;
      ctx.fillRect(lx, baseY + 2, 2, 8);
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(lx - 1, baseY, 4, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(lx, baseY, 2, 1);
    }
    // Two tiny Seoul taxis (orange & silver) at taxi stand
    const taxis = [
      { x: 874, col: '#e07a38', top: '#f5b26b' },
      { x: 966, col: '#d4d8dc', top: '#f2f5f7' }
    ];
    for (let i = 0; i < taxis.length; i++) {
      const tx = taxis[i].x, ty = baseY + 11;
      ctx.fillStyle = p.outline;
      ctx.fillRect(tx, ty, 13, 5);
      ctx.fillStyle = taxis[i].col;
      ctx.fillRect(tx + 1, ty + 1, 11, 3);
      ctx.fillStyle = taxis[i].top;
      ctx.fillRect(tx + 3, ty, 6, 2);
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(tx + 11, ty + 2, 1, 2);
    }
    // Miniature commuters walking across Seoul Station Plaza
    const commPts = [[888, 317], [902, 318], [912, 316], [924, 318], [936, 317], [988, 317], [1006, 318], [1024, 316]];
    const commCols = ['#d96452', '#5eb0b5', '#e8c468', '#f2e0c2', '#4a6b82', '#c97892'];
    for (let i = 0; i < commPts.length; i++) {
      const cx = commPts[i][0], cy = commPts[i][1];
      ctx.fillStyle = p.outline;
      ctx.fillRect(cx, cy - 3, 3, 4);
      ctx.fillStyle = commCols[i % commCols.length];
      ctx.fillRect(cx + 1, cy - 2, 1, 2);
    }
  }

  function drawFullNSeoulTower(ctx, p, du) {
    // Relocated SW to match shortened 2/3 Namsan Plaza: cx = 768
    // Preserves EXACT 348px vertical height (y = 50..398) while slimming width by ~22%
    const cx = 768;

    // 1. Slender Isometric Granite & Glass Podium (half-width 80px instead of 104px, x: 688..848)
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[cx - 80, 314], [cx, 276], [cx + 80, 314], [cx + 80, 364], [cx, 398], [cx - 80, 362]]);
    ctx.fillStyle = '#a89c8a';
    du.fillPoly(ctx, [[cx - 76, 316], [cx, 350], [cx, 393], [cx - 76, 359]]);
    ctx.fillStyle = '#7d7466';
    du.fillPoly(ctx, [[cx, 350], [cx + 76, 316], [cx + 76, 360], [cx, 393]]);

    // Horizontal podium stone bands
    ctx.strokeStyle = '#6e6457';
    ctx.lineWidth = 1;
    for (let py = 12; py <= 34; py += 11) {
      ctx.beginPath();
      ctx.moveTo(cx - 76, 316 + py); ctx.lineTo(cx, 350 + py); ctx.lineTo(cx + 76, 316 + py);
      ctx.stroke();
    }

    ctx.strokeStyle = '#ece1cc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 76, 318); ctx.lineTo(cx, 352); ctx.lineTo(cx + 76, 318);
    ctx.stroke();

    // Vertical granite structural ribs
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const lx = Math.round((cx - 76) + 76 * t);
      const ly = Math.round(316 + 34 * t);
      ctx.fillStyle = '#8a7f6f';
      ctx.fillRect(lx, ly, 3, 40);
      ctx.fillStyle = '#c4b8a6';
      ctx.fillRect(lx, ly, 1, 40);
      const rx = Math.round(cx + 76 * t);
      const ry = Math.round(350 - 34 * t);
      ctx.fillStyle = '#635c50';
      ctx.fillRect(rx, ry, 3, 40);
    }

    // Stepped rooftop garden deck with terraced hedges & glass railing posts
    ctx.fillStyle = '#4e6931';
    du.fillPoly(ctx, [[cx - 74, 314], [cx, 280], [cx + 74, 314], [cx, 348]]);
    ctx.fillStyle = '#738c46';
    du.fillPoly(ctx, [[cx - 60, 314], [cx, 286], [cx + 60, 314], [cx, 342]]);
    ctx.fillStyle = '#243c1e';
    ctx.fillRect(cx - 58, 309, 11, 5);
    ctx.fillRect(cx + 47, 309, 11, 5);
    ctx.fillStyle = '#8da352';
    ctx.fillRect(cx - 56, 308, 7, 2);
    ctx.fillRect(cx + 49, 308, 7, 2);
    ctx.fillStyle = '#dfd0b8';
    for (let rx = cx - 70; rx < cx - 2; rx += 9) {
      const ry = Math.round(314 + (rx - (cx - 74)) * 0.44);
      ctx.fillRect(rx, ry - 3, 2, 4);
    }
    for (let rx = cx + 4; rx < cx + 72; rx += 9) {
      const ry = Math.round(348 - (rx - cx) * 0.44);
      ctx.fillRect(rx, ry - 3, 2, 4);
    }

    // Isometric Multi-Pane Glass Lobby Vestibules (aligned to exact +/-0.44 podium wall slope)
    const drawIsometricLobbyGlass = (gx, gyLeft, gw, gh, slope) => {
      const yAt = (px) => Math.round(gyLeft + (px - gx) * slope);
      const x0 = gx;
      const x1 = gx + gw;
      const y0 = yAt(x0);
      const y1 = yAt(x1);

      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [
        [x0 - 2, y0 - 3],
        [x1 + 2, y1 - 3],
        [x1 + 2, y1 + gh + 2],
        [x0 - 2, y0 + gh + 2]
      ]);

      ctx.fillStyle = '#45585e';
      du.fillPoly(ctx, [
        [x0 - 3, y0 - 5],
        [x1 + 3, y1 - 5],
        [x1 + 3, y1],
        [x0 - 3, y0]
      ]);
      du.drawLineThick(ctx, x0 - 2, y0 - 4, x1 + 2, y1 - 4, 1, '#9ac0c4');

      ctx.fillStyle = p.towerGlass;
      du.fillPoly(ctx, [
        [x0, y0],
        [x1, y1],
        [x1, y1 + gh],
        [x0, y0 + gh]
      ]);

      ctx.fillStyle = '#fae09e';
      du.fillPoly(ctx, [
        [x0 + 1, yAt(x0 + 1) + 6],
        [x1 - 1, yAt(x1 - 1) + 6],
        [x1 - 1, yAt(x1 - 1) + gh - 1],
        [x0 + 1, yAt(x0 + 1) + gh - 1]
      ]);
      ctx.fillStyle = '#fff5d1';
      du.fillPoly(ctx, [
        [x0 + 2, yAt(x0 + 2) + 11],
        [x1 - 2, yAt(x1 - 2) + 11],
        [x1 - 2, yAt(x1 - 2) + gh - 4],
        [x0 + 2, yAt(x0 + 2) + gh - 4]
      ]);

      const panes = 5;
      const paneW = gw / panes;
      for (let i = 0; i < panes; i++) {
        const px = Math.round(x0 + i * paneW);
        const py = yAt(px);
        ctx.fillStyle = p.towerGlassLight;
        ctx.fillRect(px + 2, py + 2, 2, 4);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(px + 3, py + 7, 2, 1);
        if (i === 1 || i === 3) {
          ctx.fillStyle = '#5c4635';
          ctx.fillRect(px + 3, py + gh - 7, 2, 5);
        }
        if (i > 0) {
          ctx.fillStyle = '#24363b';
          ctx.fillRect(px, py, 2, gh);
        }
      }
      du.drawLineThick(ctx, x0, y0 + gh, x1, y1 + gh, 1, p.outline);
    };
    drawIsometricLobbyGlass(cx - 64, 338, 38, 22,  0.44);
    drawIsometricLobbyGlass(cx + 26, 355, 38, 22, -0.44);

    // Glowing 'N' emblem plaque with gold frame
    ctx.fillStyle = p.outline; ctx.fillRect(cx - 7, 353, 14, 14);
    ctx.fillStyle = '#e3b664'; ctx.fillRect(cx - 6, 354, 12, 12);
    ctx.fillStyle = '#c95240'; ctx.fillRect(cx - 5, 355, 10, 10);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(cx - 3, 357, 2, 6); ctx.fillRect(cx + 1, 357, 2, 6);
    ctx.fillRect(cx - 1, 359, 2, 2);

    // 2. Slimmed Elliptical Lower Observatory Drum (rx = 44 instead of 56)
    ctx.fillStyle = p.outline;
    du.fillPixelEllipse(ctx, cx, 306, 44, 14);
    ctx.fillRect(cx - 44, 280, 88, 26);
    du.fillPixelEllipse(ctx, cx, 280, 44, 14);

    ctx.fillStyle = p.towerGlass;
    ctx.fillRect(cx - 42, 284, 84, 20);
    du.fillPixelEllipse(ctx, cx, 304, 42, 13);
    ctx.fillStyle = '#f2d594';
    ctx.fillRect(cx - 38, 294, 76, 7);
    ctx.fillStyle = '#fff8de';
    ctx.fillRect(cx - 34, 297, 68, 2);
    for (let gx = cx - 37; gx <= cx + 35; gx += 6) {
      ctx.fillStyle = '#243a42';
      ctx.fillRect(gx, 285, 2, 22);
      ctx.fillStyle = p.towerGlassLight;
      ctx.fillRect(gx + 2, 286, 2, 9);
    }
    ctx.fillStyle = '#ebe0cc';
    du.fillPixelEllipse(ctx, cx, 280, 42, 13);
    ctx.fillStyle = p.towerDeck;
    du.fillPixelEllipse(ctx, cx, 280, 38, 10);
    ctx.fillStyle = '#5c3828';
    du.fillPixelEllipse(ctx, cx, 280, 27, 7);
    // Tiny terrace visitors & umbrellas on lower deck
    ctx.fillStyle = '#f2e0c2'; ctx.fillRect(cx - 30, 278, 2, 4); ctx.fillRect(cx + 28, 277, 2, 4);
    ctx.fillStyle = '#d96b57'; ctx.fillRect(cx - 24, 281, 3, 3); ctx.fillRect(cx + 22, 280, 3, 3);
    ctx.fillStyle = '#70abae'; ctx.fillRect(cx - 33, 275, 5, 3);

    // 3. Tall, Slender Fluted Concrete Tower Shaft (width 24px instead of 30px, full tall height y: 170..282)
    ctx.fillStyle = p.outline;
    ctx.fillRect(cx - 12, 170, 24, 114);
    ctx.fillStyle = p.towerCream;
    ctx.fillRect(cx - 10, 170, 10, 112);
    ctx.fillStyle = p.towerCreamMid;
    ctx.fillRect(cx, 170, 5, 112);
    ctx.fillStyle = p.towerCreamShade;
    ctx.fillRect(cx + 5, 170, 5, 112);
    ctx.fillStyle = '#fff8e3';
    ctx.fillRect(cx - 9, 170, 2, 112);
    ctx.fillStyle = '#b59f7d';
    ctx.fillRect(cx - 4, 170, 1, 112);
    ctx.fillRect(cx + 1, 170, 1, 112);
    ctx.fillRect(cx + 5, 170, 1, 112);
    ctx.fillStyle = 'rgba(92, 76, 58, 0.25)';
    for (let sy = 182; sy < 276; sy += 12) ctx.fillRect(cx - 10, sy, 20, 1);

    // Dual Elliptical Steel Mid-Shaft Rings (slimmer rx = 18 / 16)
    const drawEllipticalRing = (ry, rx) => {
      ctx.strokeStyle = '#334045';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - rx + 2, ry + 5); ctx.lineTo(cx - 10, ry + 13);
      ctx.moveTo(cx + rx - 2, ry + 5); ctx.lineTo(cx + 10, ry + 13);
      ctx.stroke();

      ctx.fillStyle = p.outline;
      du.fillPixelEllipse(ctx, cx, ry + 4, rx + 2, 6);
      ctx.fillRect(cx - rx - 2, ry, (rx + 2) * 2, 5);
      du.fillPixelEllipse(ctx, cx, ry, rx + 2, 5);
      ctx.fillStyle = '#526266';
      du.fillPixelEllipse(ctx, cx, ry + 3, rx, 5);
      ctx.fillStyle = '#a3b3b8';
      du.fillPixelEllipse(ctx, cx, ry, rx, 4);
      ctx.fillStyle = '#dce8e8';
      du.fillPixelEllipse(ctx, cx - 2, ry - 1, Math.floor(rx * 0.55), 2);
      for (let sx = cx - rx + 3; sx < cx + rx - 3; sx += 5) {
        ctx.fillStyle = (sx % 10 === 0) ? '#ffe294' : '#c8e3e3';
        ctx.fillRect(sx, ry + 2, 2, 2);
      }
    };
    drawEllipticalRing(244, 18);
    drawEllipticalRing(218, 16);

    // 4. Sleek 3-Tier Circular Upper Observatory Pod (slimmer rx = 25 instead of 32, y: 136..178)
    ctx.fillStyle = p.outline;
    du.fillPoly(ctx, [[cx - 13, 178], [cx - 24, 160], [cx + 24, 160], [cx + 13, 178]]);
    ctx.fillStyle = '#8b999c';
    du.fillPoly(ctx, [[cx - 11, 176], [cx - 22, 160], [cx + 22, 160], [cx + 11, 176]]);
    ctx.strokeStyle = '#3b4a4f';
    ctx.lineWidth = 1;
    for (let tx = -16; tx <= 16; tx += 8) {
      ctx.beginPath();
      ctx.moveTo(cx + tx, 161);
      ctx.lineTo(cx + Math.round(tx * 0.55), 175);
      ctx.stroke();
    }

    ctx.fillStyle = p.outline;
    du.fillPixelEllipse(ctx, cx, 160, 25, 8);
    ctx.fillRect(cx - 25, 134, 50, 26);
    du.fillPixelEllipse(ctx, cx, 134, 25, 7);

    ctx.fillStyle = '#253c45';
    ctx.fillRect(cx - 23, 136, 46, 24);
    du.fillPixelEllipse(ctx, cx, 159, 23, 6);
    for (let wx = cx - 21; wx <= cx + 19; wx += 4) {
      ctx.fillStyle = '#ffe296'; ctx.fillRect(wx, 138, 2, 5);
      ctx.fillStyle = '#fff8de'; ctx.fillRect(wx, 138, 1, 2);
      ctx.fillStyle = '#92c4c7'; ctx.fillRect(wx, 146, 2, 5);
      ctx.fillStyle = '#f5c77e'; ctx.fillRect(wx, 154, 2, 4);
    }
    ctx.fillStyle = '#d4cab6';
    ctx.fillRect(cx - 23, 144, 46, 2);
    ctx.fillRect(cx - 23, 152, 46, 2);
    ctx.fillStyle = '#ded4c1';
    du.fillPixelEllipse(ctx, cx, 134, 23, 6);
    ctx.fillStyle = '#738285';
    du.fillPixelEllipse(ctx, cx, 130, 16, 4);
    // Rooftop broadcast microwave dishes
    ctx.fillStyle = '#f5ebd6';
    ctx.fillRect(cx - 15, 126, 4, 4);
    ctx.fillRect(cx + 11, 126, 4, 4);
    ctx.fillStyle = '#38464d';
    ctx.fillRect(cx - 14, 127, 2, 2);
    ctx.fillRect(cx + 12, 127, 2, 2);

    // 5. Tall Red-and-White Lattice Broadcast Spire Antenna (y: 50..130, total height = 348px!)
    ctx.fillStyle = p.outline;
    ctx.fillRect(cx - 4, 84, 8, 46);
    ctx.fillRect(cx - 2, 52, 4, 36);
    for (let sy = 56; sy < 126; sy += 9) {
      ctx.fillStyle = (Math.floor((sy - 56) / 9) % 2 === 0) ? '#cc4d3d' : '#f7edd9';
      const sw = sy < 84 ? 2 : 4;
      ctx.fillRect(cx - Math.floor(sw / 2), sy, sw, 6);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(cx - Math.floor(sw / 2), sy, 1, 6);
    }
    ctx.fillStyle = '#dfd2bc';
    ctx.fillRect(cx - 7, 96, 14, 2);
    ctx.fillRect(cx - 5, 76, 10, 2);
    ctx.fillStyle = '#ff6b57';
    ctx.fillRect(cx - 1, 50, 2, 3); // top aviation beacon (matches map-config.js beacons[0])
  }

  function drawRiversideParksAndFestival(ctx) {
    // Continuous 1280px North-bank riverside park trees, picnic mats & waterfront streetlamps
    // (skipping only N Seoul Tower's concrete shaft x: 750..786 so the shaft stays cleanly in front!)
    const nbCols = ['#e37a64', '#f2cf72', '#70bfb8', '#e08ca6', '#9bc269'];
    for (let nx = 14; nx < 1272; nx += 24) {
      if (nx >= 746 && nx <= 786) continue;
      // Multi-tone miniature riverside tree
      ctx.fillStyle = '#1d3017';
      ctx.fillRect(nx, 229, 7, 6);
      ctx.fillStyle = '#47632e';
      ctx.fillRect(nx + 1, 228, 5, 4);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(nx + 1, 228, 3, 2);
      if ((nx / 24) % 2 === 0) {
        ctx.fillStyle = nbCols[(nx / 24) % nbCols.length];
        ctx.fillRect(nx + 10, 233, 6, 3);
      } else {
        ctx.fillStyle = '#2b2420';
        ctx.fillRect(nx + 12, 230, 1, 7);
        ctx.fillStyle = '#ffe599';
        ctx.fillRect(nx + 11, 229, 3, 2);
      }
    }

    // South-bank Hangang Park picnic tents, umbrellas & mats
    const tentCols = ['#d97860', '#e8c468', '#6cb0ad', '#d4829c', '#8eb56c'];
    for (let px = 18; px < 570; px += 44) {
      const idx = Math.floor(px / 44);
      // Picnic mat with tiny basket dot
      ctx.fillStyle = tentCols[idx % tentCols.length];
      ctx.fillRect(px, 356, 8, 3);
      ctx.fillStyle = '#f5e1be';
      ctx.fillRect(px + 2, 356, 2, 1);
      // Pop-up shade tent with sunlit ridge
      ctx.fillStyle = '#2b231d';
      ctx.fillRect(px + 10, 351, 10, 6);
      ctx.fillStyle = tentCols[(idx + 2) % tentCols.length];
      ctx.fillRect(px + 11, 352, 8, 4);
      ctx.fillStyle = '#fff4da';
      ctx.fillRect(px + 12, 352, 4, 1);
    }

    // Mini Hangang riverside basketball court with painted key & hoops
    ctx.fillStyle = '#3b5c54';
    ctx.fillRect(184, 351, 30, 9);
    ctx.fillStyle = '#d9ccb4';
    ctx.fillRect(184, 351, 30, 1);
    ctx.fillRect(184, 359, 30, 1);
    ctx.fillRect(198, 351, 1, 9);
    ctx.fillRect(186, 354, 4, 3);
    ctx.fillRect(208, 354, 4, 3);

    // Banpo Hangang Moonlight Festival & Bamdokkaebi Night Market
    ctx.fillStyle = '#b8a890';
    ctx.fillRect(326, 348, 236, 12);
    ctx.fillStyle = '#8f7d68';
    ctx.fillRect(326, 358, 236, 2);
    ctx.fillStyle = '#cfc0a8';
    for (let sx = 334; sx < 556; sx += 16) ctx.fillRect(sx, 349, 8, 1);

    // Detailed Food Trucks with striped serving hatches, wheels, headlights & menu boards
    const trucks = [
      { x: 332, col: '#d9735d', awning: '#fae2a8' },
      { x: 362, col: '#69a8a6', awning: '#f5e4c3' },
      { x: 392, col: '#e0a64f', awning: '#fff0cc' },
      { x: 422, col: '#8fa85b', awning: '#f5e4c3' }
    ];
    for (let i = 0; i < trucks.length; i++) {
      const tr = trucks[i];
      ctx.fillStyle = '#16110e';
      ctx.fillRect(tr.x, 343, 24, 13);
      ctx.fillStyle = tr.col;
      ctx.fillRect(tr.x + 1, 344, 17, 10);
      ctx.fillStyle = '#dfd0b8';
      ctx.fillRect(tr.x + 18, 346, 5, 8); // cab
      ctx.fillStyle = '#7ba8ab';
      ctx.fillRect(tr.x + 19, 347, 3, 3); // windshield
      ctx.fillStyle = '#ffe08f';
      ctx.fillRect(tr.x + 22, 351, 1, 2); // headlight
      ctx.fillStyle = '#fae09e';
      ctx.fillRect(tr.x + 3, 347, 12, 5); // warm kitchen hatch
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(tr.x + 5, 347, 2, 1);
      ctx.fillRect(tr.x + 11, 347, 2, 1);
      // Striped hatch awning
      for (let ax = 0; ax < 14; ax += 4) {
        ctx.fillStyle = ((ax >> 2) & 1) === 0 ? tr.awning : tr.col;
        ctx.fillRect(tr.x + 2 + ax, 345, 3, 2);
      }
      // Wheels
      ctx.fillStyle = '#241c18';
      ctx.fillRect(tr.x + 3, 354, 4, 2);
      ctx.fillRect(tr.x + 17, 354, 4, 2);
    }

    // Waterfront festival concert stage with truss roof, speakers & stage spotlights
    ctx.fillStyle = '#16110e';
    ctx.fillRect(464, 339, 50, 18);
    ctx.fillStyle = '#2b3e47';
    ctx.fillRect(466, 341, 46, 13);
    ctx.fillStyle = '#5c4b3c';
    ctx.fillRect(466, 352, 46, 4);
    ctx.fillStyle = '#1b2429';
    ctx.fillRect(467, 343, 4, 10);
    ctx.fillRect(507, 343, 4, 10);
    ctx.fillStyle = '#ffe08f';
    ctx.fillRect(471, 342, 36, 2);
    ctx.fillStyle = '#fff8de';
    for (let sx = 474; sx < 504; sx += 7) ctx.fillRect(sx, 342, 2, 1);
    ctx.fillStyle = '#f29e74';
    ctx.fillRect(479, 345, 20, 6);
    ctx.fillStyle = '#fae09e';
    ctx.fillRect(483, 347, 12, 3);

    // Colorful festival pennant garland
    const flagCols = ['#e67863', '#f5cf6e', '#74bfb8', '#e38ca8', '#9bc269'];
    ctx.fillStyle = '#29211b';
    ctx.fillRect(326, 338, 236, 1);
    for (let fx = 330; fx < 558; fx += 8) {
      ctx.fillStyle = flagCols[(fx / 8) % flagCols.length];
      ctx.fillRect(fx, 339, 4, 3);
    }

    // Miniature festival crowd silhouettes along waterfront & walkways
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

    // Layered South-bank riverside trees
    for (let tx = 8; tx < 610; tx += 26) {
      ctx.fillStyle = '#182b16';
      ctx.fillRect(tx, 349, 7, 6);
      ctx.fillStyle = '#3a5429';
      ctx.fillRect(tx + 1, 348, 5, 5);
      ctx.fillStyle = '#8da352';
      ctx.fillRect(tx + 1, 348, 3, 2);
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

      // 1. Multi-band sunset sky + Bayer dithering + elliptical sunset glow + 4-tone cumulus clouds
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

      // 2. Three-layer Bukhansan mountain horizon (filled cleanly down to y=316 so zero black gaps ever appear!)
      terrain.drawMountainLayers(ctx, [
        { x0: 0,   x1: 1280, baseY: 192, amp: 28, col: p.farMountain, freq: 0.0085, bottomY: 316 },
        { x0: 140, x1: 1280, baseY: 204, amp: 16, col: p.warmHill,    freq: 0.0120, bottomY: 316 },
        { x0: 0,   x1: 1280, baseY: 216, amp: 14, col: p.midMountain, freq: 0.0105, bottomY: 316 }
      ]);

      // 3. Continuous 1280px Han River water bands, wave ripples, North-bank highway & promenade embankment
      sky.drawWaterBody(ctx, [
        { x: 0, y: 238, w: W,   h: 12, col: p.riverDeep },
        { x: 0, y: 250, w: W,   h: 22, col: p.riverDark },
        { x: 0, y: 272, w: 850, h: 40, col: p.riverMid },
        { x: 0, y: 312, w: 770, h: 44, col: p.riverLight }
      ], {
        count: 340, x0: 0, width: W - 16, y0: 244, height: 106,
        sparkleMinX: 210, sparkleMaxX: 375,
        sparkleCol: p.riverSparkle, darkCol: '#426e73', lightCol: '#a8dbd6'
      });

      // Soft northern downtown urban ground band connecting Seoul Station & DDP seamlessly (below river bank y >= 266)
      ctx.fillStyle = '#6c7366';
      ctx.fillRect(820, 266, 460, 50);
      ctx.fillStyle = '#53693b';
      ctx.fillRect(820, 272, 460, 44);

      sky.drawWaterfrontEmbankment(ctx, 0, 226, W, [
        { h: 2, col: '#4e504c', dashCol: '#d4c6ab', dashStep: 18, dashW: 6 },
        { h: 1, col: '#8a8578' },
        { h: 2, col: '#4e504c' },
        { h: 5, col: '#556e3f' },
        { h: 4, col: '#c4b59d' },
        { h: 3, col: '#7d786c' }
      ]);

      // Detailed Bamseom green river islet with layered foliage & shoreline
      ctx.fillStyle = '#385c61'; ctx.fillRect(66, 301, 72, 4);
      ctx.fillStyle = '#c4b39b'; ctx.fillRect(68, 298, 68, 3);
      ctx.fillStyle = '#243c1e'; ctx.fillRect(68, 289, 68, 10);
      ctx.fillStyle = '#47632e'; ctx.fillRect(74, 285, 56, 10);
      ctx.fillStyle = '#688542'; ctx.fillRect(82, 282, 40, 7);
      ctx.fillStyle = '#8da352'; ctx.fillRect(88, 281, 22, 3);

      // 4. South-bank urban ground, Olympic-daero & Itaewon/Haebangchon hillside terrain
      ctx.fillStyle = '#8c8a7d'; ctx.fillRect(0, 352, 680, 126);
      ctx.fillStyle = '#5c7344'; ctx.fillRect(0, 352, 650, 10);
      ctx.fillStyle = '#5c5b55'; ctx.fillRect(0, 360, 620, 8);
      ctx.fillStyle = '#8a8578'; ctx.fillRect(0, 363, 610, 1);
      ctx.fillStyle = '#737468'; ctx.fillRect(0, 368, 630, 110);
      ctx.fillStyle = '#6c685d'; ctx.fillRect(0, 368, 360, 74);
      ctx.fillStyle = '#5c584e'; ctx.fillRect(0, 424, 310, 88);

      // Itaewon-ro main evening avenue with curb & crosswalk markings
      ctx.fillStyle = '#8a7a68';
      ctx.fillRect(0, 411, 336, 14);
      ctx.fillStyle = '#474642';
      ctx.fillRect(0, 412, 336, 12);
      ctx.fillStyle = '#545450';
      ctx.fillRect(0, 414, 336, 8);
      ctx.fillStyle = '#e0c68b';
      for (let dx = 6; dx < 326; dx += 18) ctx.fillRect(dx, 417, 8, 1);

      // 5. Namsan Mountain forest base silhouette (peaking behind relocated N Seoul Tower, open behind Seoul Station!)
      ctx.fillStyle = p.forestDeep;
      du.fillPoly(ctx, [
        [0, 442], [310, 452], [590, 326], [748, 258], [852, 294],
        [1062, 286], [1118, 412], [1096, 720], [0, H]
      ]);
      ctx.fillStyle = '#4a612d';
      du.fillPoly(ctx, [[150, 720], [290, 492], [540, 368], [740, 590], [580, 720]]);
      ctx.fillStyle = '#627a39';
      du.fillPoly(ctx, [[340, 620], [512, 456], [628, 580], [486, 720]]);

      // Expanded Myeong-dong valley urban base (strictly east of West Avenue) & lush Namsan eastern pine slope hugging West Avenue
      ctx.fillStyle = '#69655c';
      du.fillPoly(ctx, [[1016, 326], [1280, 260], [1280, 720], [964, 720], [984, 548], [1016, 392]]);
      ctx.fillStyle = '#2d4521';
      du.fillPoly(ctx, [[916, 334], [1014, 334], [1012, 392], [982, 548], [964, 720], [876, 720], [906, 480]]);
      ctx.fillStyle = '#47612d';
      du.fillPoly(ctx, [[932, 356], [1004, 356], [1000, 398], [974, 548], [954, 670], [898, 650], [918, 480]]);
      // Crisp stone retaining border separating Namsan east pine slope from Seoul Station-Myeongdong West Avenue
      ctx.fillStyle = p.outline;
      du.fillPoly(ctx, [[1006, 344], [1014, 344], [978, 548], [962, 686], [954, 686], [970, 548]]);
      ctx.fillStyle = '#8f7d69';
      du.fillPoly(ctx, [[1008, 346], [1012, 346], [976, 548], [960, 684], [956, 684], [972, 548]]);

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
      du.drawStrokePath(ctx, [[16, 668], [96, 668], [160, 678]], 18, p.dirtShadow);
      du.drawStrokePath(ctx, [[16, 668], [96, 668], [160, 678]], 10, p.dirtMain);
      ctx.lineCap = prevCap;
      ctx.lineJoin = prevJoin;

      // Haebangchon neighborhood hillside pad (expanded south-east inside newly curved Sowol-ro)
      ctx.fillStyle = '#5c564c';
      du.fillPoly(ctx, [[0, 424], [292, 424], [286, 514], [264, 586], [234, 636], [134, 646], [0, 598]]);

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
      const sky = k.SkyWaterKit;
      const arch = k.ArchKit;
      const terrain = k.TerrainKit;
      const foliage = k.FoliageKit;

      // 1. North-bank skyline, Lotte World Tower, Golden 63 Building & Parc1
      drawNorthBankLandmarks(ctx, arch, sky);

      // 2. Three Han River Bridges (West girder, Central Banpo Truss, East girder clipped north of Namsan)
      const bridgePalette = {
        deckCol: p.bridge, shadowCol: p.bridgeShadow,
        highlightCol: '#ebe2d3', trussCol: '#5c5750', pierLightCol: '#b5a996'
      };
      arch.drawBridge(ctx, Object.assign({ x1: 148, y1: 238, x2: 94,  y2: 356, w: 8,  piers: 7, style: 'girder' }, bridgePalette));
      arch.drawBridge(ctx, Object.assign({ x1: 356, y1: 238, x2: 296, y2: 356, w: 12, piers: 7, style: 'truss'  }, bridgePalette));
      du.clipPoly(ctx, NORTH_OF_NAMSAN_CLIP, function () {
        arch.drawBridge(ctx, Object.assign({ x1: 636, y1: 238, x2: 742, y2: 336, w: 9, piers: 7, style: 'girder' }, bridgePalette));
      });

      // 3. Sebitseom Floating Island Complex & Han River Cruise Ferry
      drawSebitseomComplex(ctx, p, du, sky);

      // 4. Itaewon Boutique Street & Seoul Central Mosque
      drawItaewonAndMosque(ctx, p, du, arch);

      // 5. Haebangchon Villas, Shinheung Market & Grand Hyatt Seoul
      drawHaebangchonAndHyatt(ctx, p, mu, du, arch, terrain);

      // 6. Myeong-dong Cathedral, Commercial Streets, Stalls & Subway Canopy
      drawMyeongdongStructures(ctx, p, du, arch, terrain, foliage);

      // 7. Namsan Park (Brook, Wooden Bridge, Trails, Badminton Court, Benches, Meadow & Park Trees)
      drawNamsanPark(ctx, p, mu, du, arch, foliage);

      // 8. Granite Cliffs (synced to compact SE plaza edge)
      terrain.drawGraniteCliff(ctx, 842, 514, 72, 32, p);
      terrain.drawGraniteCliff(ctx, 686, 600, 96, 34, p);

      // 9. Back Forest Canopy (RegionMask guarantees ZERO trees on Han River water, Sowol-ro, or Seoul Station!)
      const backForestOpts = { densityScale: 0.96, minRadius: 11, maxRadius: 21, palette: p, blockedTags: ['water', 'road', 'building'] };
      foliage.scatterCluster(ctx, 456, 358, 138, 48, 24, backForestOpts, mask);
      foliage.scatterCluster(ctx, 565, 322, 135, 56, 26, backForestOpts, mask);
      foliage.scatterCluster(ctx, 682, 262, 128, 48, 24, backForestOpts, mask);
      foliage.scatterCluster(ctx, 814, 280, 32,  34, 6,  backForestOpts, mask);

      // Subtle distant downtown skyline behind Seoul Station (strictly below north-bank embankment y >= 246!)
      arch.drawDistantSkyline(ctx, {
        x0: 840, x1: 1020, baseY: 274, step: 11, minH: 10, maxH: 22, seed: 742,
        palettes: SEOUL_SKYLINE_PALETTES,
        windowCol: '#f2d99b', coolWinCol: '#9ec2c0'
      });

      // 9b. Historic & Modern Seoul Station Complex (in the newly opened northern space!)
      drawSeoulStation(ctx, p, du, arch);

      // Re-stroke connected Namsan Road & extended Sowol-ro cleanly (seamless T-junction at [334, 421])
      terrain.drawRoadPath(ctx, BUS_LOOP_PTS, {
        outline: p.outline, outlineWidth: 32,
        curbWidth: 28, curbCol: '#918270',
        asphaltWidth: 22, asphaltCol: '#434542',
        innerWidth: 18, innerCol: '#525450',
        centerDashCol: '#dfb863', dashLen: 6, gapLen: 5
      });
      terrain.drawRoadPath(ctx, SOWOL_ROAD_PTS, {
        outline: p.outline, outlineWidth: 24,
        curbWidth: 20, curbCol: '#8a7a68',
        asphaltWidth: 16, asphaltCol: '#4c4d4a',
        innerWidth: 12, innerCol: '#5c5d59',
        centerDashCol: '#e0c68b', dashLen: 5, gapLen: 5
      });
      // Seamless T-junction asphalt apron where Namsan Road merges into Sowol-ro ([334, 421])
      ctx.fillStyle = '#4c4d4a';
      du.fillPoly(ctx, [[318, 424], [348, 410], [356, 434], [336, 442]]);
      ctx.fillStyle = '#525450';
      du.fillPoly(ctx, [[322, 424], [346, 413], [352, 432], [338, 438]]);
      // Crisp pedestrian zebra crosswalk across Namsan Road linking hiking trail to Namsan Library
      ctx.fillStyle = '#ebe2d1';
      for (let cy = 456; cy <= 468; cy += 4) {
        ctx.fillRect(351, cy, 15, 2);
      }
      drawNamsanLibrary(ctx, p, du, arch);

      // 9c. Curated Diverse-Shape Trees Filling Empty Namsan Grassy Pockets (behind Retaining Wall & Bus Stop!)
      const drawMixedTree = (tr, idx) => {
        if (tr.kind === 'conifer') {
          foliage.drawConifer(ctx, tr.x, tr.y, tr.r, 600 + idx * 13, p);
        } else if (tr.kind === 'pine') {
          foliage.drawPine(ctx, tr.x, tr.y, tr.r, 700 + idx * 17, p);
        } else if (tr.kind === 'cypress') {
          foliage.drawCypress(ctx, tr.x, tr.y, tr.r, 800 + idx * 19, p, tr.variant);
        } else if (tr.kind === 'maple') {
          foliage.drawMapleTree(ctx, tr.x, tr.y, tr.r, 850 + idx * 11, p, tr.variant || 'mapleRed');
        } else if (tr.kind === 'ginkgo') {
          foliage.drawGinkgoTree(ctx, tr.x, tr.y, tr.r, 880 + idx * 13, p, tr.variant || 'ginkgoYellow');
        } else {
          foliage.drawBroadleaf(ctx, tr.x, tr.y, tr.r, 900 + idx * 23, p, tr.variant || tr.kind);
        }
      };

      // Back/Mid-slope trees drawn behind Retaining Wall & Bus Stop Shelter (Y-sorted!)
      const namsanMeadowBackTrees = [
        // Upper slope west of N Seoul Tower & behind 24H / CAFE / BAKE / Library
        { x: 654, y: 288, r: 11, kind: 'conifer' },
        { x: 676, y: 304, r: 10, kind: 'mapleRed' },
        { x: 596, y: 312, r: 11, kind: 'pine' },
        { x: 864, y: 312, r: 10, kind: 'pine' },
        { x: 534, y: 344, r: 10, kind: 'ginkgoYellow' },
        { x: 452, y: 394, r: 11, kind: 'pine' },
        { x: 468, y: 414, r: 10, kind: 'mapleRed' },
        { x: 472, y: 436, r: 9,  kind: 'cypress' },
        // Empty lawn right below Namsan Library & behind Bus Stop Shelter (x: 382..516, y: 468..536)
        { x: 400, y: 474, r: 10, kind: 'pine' },
        { x: 422, y: 486, r: 9,  kind: 'ginkgoYellow' },
        { x: 388, y: 496, r: 11, kind: 'conifer' },
        { x: 408, y: 506, r: 10, kind: 'green' },
        { x: 432, y: 516, r: 10, kind: 'mapleRed' },
        { x: 384, y: 524, r: 10, kind: 'olive' },
        { x: 456, y: 524, r: 9,  kind: 'pine' },
        { x: 482, y: 528, r: 10, kind: 'cypress' },
        { x: 508, y: 534, r: 9,  kind: 'ginkgoYellow' }
      ];
      for (let i = 0; i < namsanMeadowBackTrees.length; i++) {
        drawMixedTree(namsanMeadowBackTrees[i], i);
      }

      // 10. Summit Plaza Retaining Walls, Stone Steps Terrace, Bus-Stop Walkway & Parapet Stairs
      drawBusStopPlatformAndCrosswalk(ctx, p, du, arch);
      drawSummitRetainingWalls(ctx, p, du);
      drawStoneStepsTerrace(ctx, p, du, terrain);
      drawBusStopToStairsWalkway(ctx, p, du);
      // West Stairs: seamlessly links Plaza Opening (664, 562) directly down to Bus Stop Walkway Landing (608, 636)!
      terrain.drawParapetStairs(ctx, 664, 562, 608, 636, 36, 11, p);
      terrain.drawParapetStairs(ctx, 852, 594, 916, 718, 42, 18, p);

      ctx.fillStyle = p.plazaTileA;
      du.fillPoly(ctx, PLAZA_POLY);

      // 11. Full Iconic N Seoul Tower
      drawFullNSeoulTower(ctx, p, du);

      // 12. Lush Foreground Pine & Richly Varied Autumn Foliage Forests (7 distinct silhouettes, organic clusters!)
      const fgForestOpts = { densityScale: 0.96, minRadius: 11, maxRadius: 21, palette: p, blockedTags: ['water', 'road', 'building', 'plaza'] };
      foliage.scatterCluster(ctx, 0,   658, 224, 62,  26, fgForestOpts, mask);
      foliage.scatterCluster(ctx, 4,   612, 64,  48,  8,  fgForestOpts, mask);
      foliage.scatterCluster(ctx, 760, 640, 86,  76,  14, fgForestOpts, mask);

      // Vibrant Namsan Autumn Foliage Grove (x: 558..770, y: 638..716)
      // Organic mix of 7 distinct tree shapes: spreading Maple, tall flame Ginkgo, graceful Weeping,
      // gnarled Korean Red Pine, stepped Conifer, slender Autumn Cypress/Poplar & Broadleaf + fallen leaves!
      const leafCols = ['#e8bd46', '#de5b43', '#ffe484', '#b53b2d'];
      for (let li = 0; li < 32; li++) {
        const lx = 558 + ((li * 37) % 204);
        const ly = 646 + ((li * 23) % 68);
        ctx.fillStyle = leafCols[li & 3];
        ctx.fillRect(lx, ly, 2, 1);
      }
      // Subtle mossy hillside boulders tucked among tree trunks
      const rocks = [[604, 666], [686, 656], [646, 692], [728, 686]];
      for (let ri = 0; ri < rocks.length; ri++) {
        const rx = rocks[ri][0], ry = rocks[ri][1];
        ctx.fillStyle = p.outline; ctx.fillRect(rx, ry, 7, 5);
        ctx.fillStyle = '#857a6b'; ctx.fillRect(rx + 1, ry + 1, 5, 3);
        ctx.fillStyle = '#b8aa96'; ctx.fillRect(rx + 1, ry + 1, 3, 1);
      }
      // Y-sorted natural organic autumn forest (no rigid rows, rich silhouette variety!)
      const autumnGrove = [
        { x: 646, y: 642, r: 12, kind: 'ginkgo',    variant: 'ginkgoYellow' },
        { x: 684, y: 640, r: 13, kind: 'maple',     variant: 'mapleRed' },
        { x: 722, y: 642, r: 13, kind: 'pine' },
        { x: 574, y: 656, r: 13, kind: 'maple',     variant: 'mapleRed' },
        { x: 618, y: 658, r: 13, kind: 'broadleaf', variant: 'ginkgoYellow' },
        { x: 662, y: 656, r: 12, kind: 'cypress',   variant: 'green' },
        { x: 704, y: 656, r: 13, kind: 'ginkgo',    variant: 'ginkgoYellow' },
        { x: 748, y: 654, r: 14, kind: 'maple',     variant: 'mapleRed' },
        { x: 560, y: 676, r: 12, kind: 'conifer' },
        { x: 594, y: 676, r: 14, kind: 'ginkgo',    variant: 'mapleRed' },
        { x: 636, y: 678, r: 14, kind: 'maple',     variant: 'ginkgoYellow' },
        { x: 676, y: 674, r: 14, kind: 'broadleaf', variant: 'mapleRed' },
        { x: 718, y: 676, r: 13, kind: 'pine' },
        { x: 756, y: 676, r: 13, kind: 'cypress',   variant: 'ginkgoYellow' },
        { x: 576, y: 696, r: 13, kind: 'cypress',   variant: 'ginkgoYellow' },
        { x: 614, y: 698, r: 14, kind: 'pine' },
        { x: 656, y: 696, r: 15, kind: 'maple',     variant: 'mapleRed' },
        { x: 696, y: 698, r: 14, kind: 'ginkgo',    variant: 'ginkgoYellow' },
        { x: 736, y: 696, r: 14, kind: 'conifer' },
        { x: 560, y: 712, r: 12, kind: 'broadleaf', variant: 'mapleRed' },
        { x: 596, y: 714, r: 14, kind: 'maple',     variant: 'ginkgoYellow' },
        { x: 636, y: 714, r: 13, kind: 'conifer' },
        { x: 676, y: 714, r: 14, kind: 'ginkgo',    variant: 'ginkgoYellow' },
        { x: 716, y: 714, r: 14, kind: 'maple',     variant: 'mapleRed' },
        { x: 754, y: 712, r: 13, kind: 'broadleaf', variant: 'olive' }
      ];
      for (let i = 0; i < autumnGrove.length; i++) {
        drawMixedTree(autumnGrove[i], 100 + i);
      }

      const eastForestOpts = { densityScale: 0.96, minRadius: 10, maxRadius: 17, palette: p, blockedTags: ['water', 'plaza', 'building', 'road'] };
      foliage.scatterCluster(ctx, 948, 348, 44, 72, 12, eastForestOpts, mask);
      foliage.scatterCluster(ctx, 916, 488, 52, 102, 16, eastForestOpts, mask);
      foliage.scatterCluster(ctx, 906, 592, 46, 118, 14, eastForestOpts, mask);

      // Additional curated diverse-shape trees in front meadow pockets (below SW Retaining Wall & East Palgakjeong ridge)
      const namsanMeadowFrontTrees = [
        // East slope between Palgakjeong / Beacon Mounds & West Myeong-dong Avenue
        { x: 966, y: 368, r: 9,  kind: 'cypress' },
        { x: 982, y: 394, r: 10, kind: 'ginkgoYellow' },
        { x: 970, y: 424, r: 10, kind: 'mapleRed' },
        { x: 956, y: 458, r: 10, kind: 'pine' },
        { x: 938, y: 514, r: 10, kind: 'cypress' },
        // Green grassy wedge between SW Retaining Wall base & Bus-Stop Walkway (x: 524..626, y: 540..592)
        { x: 532, y: 542, r: 9,  kind: 'conifer' },
        { x: 554, y: 552, r: 9,  kind: 'mapleRed' },
        { x: 578, y: 564, r: 10, kind: 'pine' },
        { x: 602, y: 576, r: 9,  kind: 'olive' },
        { x: 622, y: 586, r: 8,  kind: 'ginkgoYellow' }
      ];
      for (let i = 0; i < namsanMeadowFrontTrees.length; i++) {
        drawMixedTree(namsanMeadowFrontTrees[i], 40 + i);
      }
    });

    // ========================================================================
    // PASS 3: Plaza Paving, Railings, Fixtures, Park Details & Ground Texture
    // ========================================================================
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask, config, k) {
      const p = config.palette;
      const terrain = k.TerrainKit;
      const arch = k.ArchKit;
      const foliage = k.FoliageKit;

      // 1. Clipped Granite Plaza Paving, Isometric Grid, Palgakjeong Compass Medallion & Courtyard Border
      terrain.drawPavedPlaza(ctx, PLAZA_VISIBLE_POLY, {
        baseCol: p.plazaTileA,
        tileB: p.plazaTileB,
        tileC: p.plazaTileC,
        stepX: 20,
        stepY: 14,
        style: 'isometric',
        gridCol: p.plazaGrid,
        gridStep: 18,
        onClipped: function (g) {
          // Inlaid Octagonal Granite Medallion & Compass Rays under compact NE Palgakjeong Pavilion
          g.strokeStyle = p.plazaAccent;
          g.lineWidth = 3;
          g.beginPath();
          g.ellipse(908, 412, 56, 30, 0, 0, Math.PI * 2);
          g.stroke();
          g.strokeStyle = '#e8dcc4';
          g.lineWidth = 1;
          g.beginPath();
          g.ellipse(908, 412, 48, 25, 0, 0, Math.PI * 2);
          g.stroke();
          g.strokeStyle = p.plazaAccent;
          g.lineWidth = 1;
          g.beginPath();
          g.ellipse(908, 412, 34, 18, 0, 0, Math.PI * 2);
          g.stroke();
          // Subtle compass stone radial inlays
          g.strokeStyle = 'rgba(143, 124, 102, 0.55)';
          const rays = [0, 0.785, 1.57, 2.356];
          for (let r = 0; r < rays.length; r++) {
            const ang = rays[r];
            g.beginPath();
            g.moveTo(908 - Math.cos(ang) * 52, 412 - Math.sin(ang) * 28);
            g.lineTo(908 + Math.cos(ang) * 52, 412 + Math.sin(ang) * 28);
            g.stroke();
          }

          // Relocated N Seoul Tower front courtyard stone framing border
          g.strokeStyle = p.plazaAccent;
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(680, 368);
          g.lineTo(768, 408);
          g.lineTo(856, 368);
          g.stroke();
          g.strokeStyle = '#e6d8c0';
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(682, 371);
          g.lineTo(768, 411);
          g.lineTo(854, 371);
          g.stroke();
        }
      });

      // 2. Complete Perimeter Plaza Safety Railings (synced strictly to compact red-line plaza!)
      const railBase = { outline: p.outline, railing: p.railing, railingDark: p.railingDark };
      // North-West edge up to relocated N Seoul Tower podium (with Love Locks)
      terrain.drawRailing(ctx, 428, 464, 632, 352, Object.assign({ withOrnaments: true  }, railBase));
      terrain.drawRailing(ctx, 632, 352, 688, 326, Object.assign({ withOrnaments: false }, railBase));
      // Compact North-East & South-East perimeter wrapping tightly around Palgakjeong & overlooking Expanded Myeong-dong
      terrain.drawRailing(ctx, 848, 336, 972, 384, Object.assign({ withOrnaments: false }, railBase));
      terrain.drawRailing(ctx, 972, 384, 916, 444, Object.assign({ withOrnaments: false }, railBase));
      terrain.drawRailing(ctx, 916, 444, 836, 492, Object.assign({ withOrnaments: false }, railBase));
      // South-West edge (opens cleanly at [644,554]..[684,571] so Plaza connects seamlessly into Bus Stop Stairs!)
      terrain.drawRailing(ctx, 428, 464, 644, 554, Object.assign({ withOrnaments: true  }, railBase));
      terrain.drawRailing(ctx, 684, 571, 702, 578, Object.assign({ withOrnaments: false }, railBase));
      // Seamless granite threshold apron merging Plaza tiles directly onto the first step of the stairs!
      const du = k.DrawUtils;
      ctx.fillStyle = p.plazaTileA;
      du.fillPoly(ctx, [[646, 554], [682, 569], [678, 576], [642, 561]]);
      du.drawLineThick(ctx, 646, 557, 680, 571, 2, '#e6d8c0');
      // Stone entrance gate pillars & warm lanterns framing the open stair gateway from Namsan Plaza
      const gatePosts = [[644, 554], [684, 571]];
      for (let i = 0; i < gatePosts.length; i++) {
        const gx = gatePosts[i][0], gy = gatePosts[i][1];
        ctx.fillStyle = p.outline;
        ctx.fillRect(gx - 3, gy - 12, 7, 13);
        ctx.fillStyle = '#c4b39b';
        ctx.fillRect(gx - 2, gy - 11, 5, 11);
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(gx - 2, gy - 11, 5, 2);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(gx - 1, gy - 9, 3, 3);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(gx, gy - 9, 1, 2);
      }
      // Short SE corner railing stopping cleanly before amphitheater stone steps
      terrain.drawRailing(ctx, 702, 578, 742, 552, Object.assign({ withOrnaments: false }, railBase));

      // 3. Isometric Slatted Wooden Plaza Benches (synced to shortened NW terrace)
      arch.drawBench(ctx, 496, 432, p.outline);
      arch.drawBench(ctx, 576, 392, p.outline);
      arch.drawBench(ctx, 646, 386, p.outline);

      // 4. Dual Cable Car Steel Cables (subtle opacity keeps Myeong-dong facades crisp)
      const cars = config.cableCars || [];
      for (let i = 0; i < cars.length; i++) {
        ctx.globalAlpha = 0.62;
        ctx.strokeStyle = p.outline;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cars[i].ax, cars[i].ay);
        ctx.lineTo(cars[i].bx, cars[i].by);
        ctx.stroke();
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = '#8fa0a2';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cars[i].ax, cars[i].ay - 1);
        ctx.lineTo(cars[i].bx, cars[i].by - 1);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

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

      // 7. Sowol-ro Ginkgo Roadside Trees (following newly curved Sowol-ro) & Haebangchon Alley Security Lamps
      const ginkgoPts = [[44, 616], [108, 644], [186, 648], [244, 614], [276, 550], [302, 484], [364, 396], [420, 368]];
      for (let i = 0; i < ginkgoPts.length; i++) {
        foliage.drawRoadsideTree(ctx, ginkgoPts[i][0], ginkgoPts[i][1], 7, {
          outline: p.outline,
          midCol: (i % 2 === 0) ? '#8fa349' : '#b8a04b',
          lightCol: '#dec86a',
          seed: i
        });
      }
      const alleyLamps = [[90, 451], [190, 451], [76, 474], [198, 474]];
      for (let i = 0; i < alleyLamps.length; i++) {
        const [lx, ly] = alleyLamps[i];
        ctx.fillStyle = '#241c18';
        ctx.fillRect(lx, ly - 7, 2, 8);
        ctx.fillStyle = '#ffe599';
        ctx.fillRect(lx - 1, ly - 8, 4, 2);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(lx, ly - 8, 2, 1);
      }
    });
  });
})(window);
