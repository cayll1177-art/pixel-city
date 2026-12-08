/* ==========================================================================
   World Pack: Busan — backdrop.js (High-Detail "3D Step-Up" & Occlusion Pass)
   1280x720 High-Detail 3-Pass SceneComposer Panorama (Sunlit Coastal Palette)
   Sky, Oryukdo Islands, Gwangan Bridge, Haeundae & Marine City / LCT,
   Blueline Viaduct, Dongbaekseom, Haeundae Crescent Beach, Yongdusan Park
   (Busan Tower & Palgakjeong), Gamcheon Culture Village, KTX Tracks & Rear
   Platform (Upper Canopy rendered by Worker 2 in renderAboveEntities so KTX
   train passes cleanly underneath!), Jagalchi Market, Piers & Lighthouses
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const PAL = {
    ink: '#3D3835',
    inkCool: '#2E3B46',
    inkSoft: '#5A5550',
    sky1: '#7DC8EF',
    sky2: '#8FD1F1',
    sky3: '#A3DCF4',
    sky4: '#B7E6F7',
    sky5: '#CBEFFA',
    cloudLit: '#FCFDF8',
    cloudMid: '#EEF6F9',
    cloudShade: '#A9CFE0',
    cloudDeep: '#8BB8CE',
    seaFar: '#4B95C1',
    seaMid: '#469EC0',
    seaTeal: '#44A5BC',
    seaHarbor: '#3E9AB2',
    seaDeep: '#358CA6',
    seaTrough: '#3B8EA8',
    seaShimmer: '#79C9D8',
    seaGlint: '#B9E8F0',
    seaShallow1: '#57B9B9',
    seaShallow2: '#6BC7C4',
    seaShallow3: '#7FD1CC',
    foam: '#E8F7F7',
    foamSoft: '#BCE8EA',
    sandWet: '#CCA97B',
    sandMid: '#E5CB9D',
    sandLit: '#F0DAA8',
    boardwalk: '#B8926A',
    boardwalkDark: '#8F6C49',
    rockLit: '#B8B3AA',
    rockMid: '#8C8A84',
    rockDark: '#5E5C57',
    grassDeep: '#263D24',
    grassDark: '#365C34',
    grassMid: '#4C7A43',
    grassLit: '#6A9B55',
    grassBright: '#8FC06A',
    hillStone: '#9B9080',
    hillShadow: '#736A5F',
    wallLit: '#867C6F',
    wallDark: '#696056',
    stairTread: '#B0A696',
    stairRiser: '#544C44',
    roadAsphalt: '#8E8680',
    roadDark: '#756E68',
    curb: '#CCC3B6',
    quayLit: '#D0C6B4',
    quayMid: '#C7BDA9',
    quayShade: '#B0A694',
    quayWall: '#76726C',
    quayWallDark: '#565554',
    pierLit: '#BA8D62',
    pierMid: '#9A714C',
    pierDark: '#6E4D32',
    gravel: '#7B7066',
    gravelDark: '#5E544C',
    railSteel: '#DCE4EC',
    railDark: '#48525C',
    tieWood: '#6E5B4E',
    tieDark: '#54463C',
    white: '#F0EFEA',
    cream: '#E6D8BE',
    creamShade: '#B8A98E',
    red: '#C95248',
    redDark: '#9C3B32',
    orange: '#E58A4C',
    orangeDark: '#BC662E',
    yellow: '#F0C558',
    yellowDark: '#C49632',
    blue: '#467CB6',
    blueLit: '#52A6C4',
    blueMid: '#398BA7',
    blueDark: '#254E66'
  };

  function makeRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function polyFillStroke(ctx, pts, fillCol, strokeCol, lineWidth) {
    if (!pts || pts.length < 3) return;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fillCol) {
      ctx.fillStyle = fillCol;
      ctx.fill();
    }
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = lineWidth || 1;
      ctx.stroke();
    }
  }

  function strokePolyline(ctx, pts, col, width) {
    if (!pts || pts.length < 2) return;
    ctx.strokeStyle = col;
    ctx.lineWidth = width || 1;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  function fillRectStroke(ctx, x, y, w, h, fillCol, strokeCol) {
    if (fillCol) {
      ctx.fillStyle = fillCol;
      ctx.fillRect(x, y, w, h);
    }
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    }
  }

  // 4-tone multi-layered pixel foliage builder (dark shadow base -> deep -> mid -> bright sunlit rim)
  function drawOrganicTree(ctx, du, cx, cy, r, style, seed, darkMode) {
    const rng = makeRng((seed || (cx * 73 + cy * 19)) >>> 0);
    // Ground contact shadow
    ctx.fillStyle = 'rgba(38, 34, 30, 0.32)';
    du.fillPixelEllipse(ctx, cx + 3, cy + Math.max(3, Math.round(r * 0.44)), Math.round(r * 0.88), Math.max(3, Math.round(r * 0.34)));

    // Textured bark trunk with lit left edge & shaded right edge
    const trunkH = Math.max(5, Math.round(r * 0.62));
    ctx.fillStyle = '#563D2C';
    ctx.fillRect(cx - 2, cy - 1, 4, trunkH);
    ctx.fillStyle = '#755640';
    ctx.fillRect(cx - 2, cy - 1, 1, trunkH - 1);
    ctx.fillStyle = '#362418';
    ctx.fillRect(cx + 1, cy - 1, 1, trunkH);

    const cDeep = darkMode ? '#223820' : '#2A4227';
    const cDark = darkMode ? '#30502D' : '#3A6235';
    const cMid  = darkMode ? '#436B3C' : '#538249';
    const cLit  = darkMode ? '#5E884B' : '#71A158';
    const cRim  = darkMode ? '#7EA65C' : '#95C46C';

    if (style === 'pine') {
      // Sculpted multi-tier Korean coastal pine needle clusters
      const tiers = [
        { ox: 0, oy: -r * 0.96, rx: r * 0.64, ry: r * 0.30 },
        { ox: -r * 0.48, oy: -r * 0.52, rx: r * 0.62, ry: r * 0.29 },
        { ox: r * 0.48, oy: -r * 0.46, rx: r * 0.60, ry: r * 0.28 },
        { ox: -r * 0.14, oy: -r * 0.20, rx: r * 0.78, ry: r * 0.33 }
      ];
      for (let i = 0; i < tiers.length; i++) {
        const t = tiers[i];
        const tx = Math.round(cx + t.ox);
        const ty = Math.round(cy + t.oy);
        const rx = Math.max(3, Math.round(t.rx));
        const ry = Math.max(2, Math.round(t.ry));
        // Shadow base
        ctx.fillStyle = cDeep;
        du.fillPixelEllipse(ctx, tx + 1, ty + 2, rx + 1, ry + 1);
        // Deep needle pad
        ctx.fillStyle = cDark;
        du.fillPixelEllipse(ctx, tx, ty, rx, ry);
        // Mid sunlit upper pad
        ctx.fillStyle = cMid;
        du.fillPixelEllipse(ctx, tx - 1, ty - 2, Math.max(2, Math.round(rx * 0.80)), Math.max(2, Math.round(ry * 0.72)));
        // Crisp sunlit needle cluster tufts & rim highlights
        ctx.fillStyle = cLit;
        for (let k = 0; k < 5; k++) {
          const lx = tx - Math.floor(rx * 0.65) + Math.floor(rng() * rx * 1.1);
          const ly = ty - Math.floor(ry * 0.8) + Math.floor(rng() * ry * 0.65);
          ctx.fillRect(lx, ly, 3, 2);
        }
        ctx.fillStyle = cRim;
        for (let k = 0; k < 3; k++) {
          const lx = tx - Math.floor(rx * 0.55) + Math.floor(rng() * rx * 0.8);
          const ly = ty - Math.floor(ry * 0.85) + Math.floor(rng() * Math.max(2, ry * 0.4));
          ctx.fillRect(lx, ly, 2, 1);
        }
      }
    } else {
      // Multi-lobe irregular leaf-cluster crown (zero smooth blobs)
      const lobes = [
        [0, -r * 0.58, r * 0.64],
        [-r * 0.52, -r * 0.32, r * 0.56],
        [r * 0.52, -r * 0.28, r * 0.54],
        [-r * 0.26, -r * 0.86, r * 0.50],
        [r * 0.28, -r * 0.76, r * 0.48],
        [-r * 0.10, -r * 0.18, r * 0.52],
        [r * 0.34, -r * 0.48, r * 0.44]
      ];
      ctx.fillStyle = cDeep;
      for (let i = 0; i < lobes.length; i++) {
        du.fillPixelDisc(ctx, Math.round(cx + lobes[i][0] + 1), Math.round(cy + lobes[i][1] + 1), Math.max(2, Math.round(lobes[i][2]) + 1));
      }
      ctx.fillStyle = cDark;
      for (let i = 0; i < lobes.length; i++) {
        du.fillPixelDisc(ctx, Math.round(cx + lobes[i][0]), Math.round(cy + lobes[i][1]), Math.max(2, Math.round(lobes[i][2])));
      }
      ctx.fillStyle = cMid;
      for (let i = 0; i < lobes.length; i++) {
        du.fillPixelDisc(ctx, Math.round(cx + lobes[i][0] - 1), Math.round(cy + lobes[i][1] - 2), Math.max(2, Math.round(lobes[i][2] * 0.74)));
      }
      ctx.fillStyle = cLit;
      for (let i = 0; i < lobes.length; i++) {
        if (i !== 2 && i !== 5) {
          du.fillPixelDisc(ctx, Math.round(cx + lobes[i][0] - 2), Math.round(cy + lobes[i][1] - 3), Math.max(1, Math.round(lobes[i][2] * 0.44)));
        }
      }
      // Sunlit leaf-cluster rim speckles
      ctx.fillStyle = cRim;
      for (let k = 0; k < Math.max(7, Math.round(r * 0.75)); k++) {
        const lx = Math.round(cx - r * 0.68 + rng() * r * 1.15);
        const ly = Math.round(cy - r * 1.10 + rng() * r * 0.65);
        ctx.fillRect(lx, ly, 2, 2);
      }
    }
  }

  function drawShrubCluster(ctx, du, cx, cy, rx, ry, seed) {
    const rng = makeRng(seed || (cx * 41 + cy * 17));
    ctx.fillStyle = '#243A22';
    du.fillPixelEllipse(ctx, cx + 1, cy + 2, rx + 1, ry + 1);
    ctx.fillStyle = '#33542E';
    du.fillPixelEllipse(ctx, cx, cy, rx, ry);
    ctx.fillStyle = '#4B753F';
    du.fillPixelEllipse(ctx, cx - 2, cy - 2, Math.max(2, Math.round(rx * 0.76)), Math.max(2, Math.round(ry * 0.72)));
    ctx.fillStyle = '#6D9B55';
    for (let i = 0; i < 6; i++) {
      const bx = cx - Math.floor(rx * 0.6) + Math.floor(rng() * rx * 1.1);
      const by = cy - Math.floor(ry * 0.75) + Math.floor(rng() * ry * 0.65);
      ctx.fillRect(bx, by, 3, 2);
    }
    ctx.fillStyle = '#8EC06A';
    ctx.fillRect(cx - Math.floor(rx * 0.35), cy - Math.floor(ry * 0.55), 3, 1);
  }

  // ==========================================================================
  // PASS 1 — SKY, CLOUDS, OCEAN, ORYUKDO, HAEUNDAE BEACH, HILLS, ROADS & TRACKS
  // ==========================================================================

  function drawSkyAndClouds(ctx, du) {
    const bands = [
      { y: 0, h: 28, col: PAL.sky1 },
      { y: 28, h: 28, col: PAL.sky2 },
      { y: 56, h: 30, col: PAL.sky3 },
      { y: 86, h: 30, col: PAL.sky4 },
      { y: 116, h: 32, col: PAL.sky5 }
    ];
    for (let i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i].col;
      ctx.fillRect(0, bands[i].y, 1280, bands[i].h);
    }
    du.drawDitherSeam(ctx, 0, 24, 1280, 8, PAL.sky2, 0.55);
    du.drawDitherSeam(ctx, 0, 52, 1280, 8, PAL.sky3, 0.55);
    du.drawDitherSeam(ctx, 0, 82, 1280, 8, PAL.sky4, 0.55);
    du.drawDitherSeam(ctx, 0, 112, 1280, 8, PAL.sky5, 0.55);

    function drawCloudBank(puffs, baseY) {
      ctx.fillStyle = PAL.cloudDeep;
      for (let i = 0; i < puffs.length; i++) {
        const c = puffs[i];
        du.fillPixelEllipse(ctx, c[0] + 2, c[1] + 5, c[2], Math.max(5, Math.round(c[3] * 0.85)));
      }
      ctx.fillStyle = PAL.cloudShade;
      for (let i = 0; i < puffs.length; i++) {
        const c = puffs[i];
        du.fillPixelEllipse(ctx, c[0] + 1, c[1] + 3, c[2] - 1, Math.max(5, Math.round(c[3] * 0.85)));
      }
      if (baseY) {
        let minX = 1280, maxX = 0;
        for (let i = 0; i < puffs.length; i++) {
          minX = Math.min(minX, puffs[i][0] - puffs[i][2]);
          maxX = Math.max(maxX, puffs[i][0] + puffs[i][2]);
        }
        ctx.fillStyle = PAL.cloudMid;
        ctx.fillRect(Math.max(0, minX + 10), baseY - 12, Math.min(1280, maxX - minX - 20), 16);
      }
      ctx.fillStyle = PAL.cloudMid;
      for (let i = 0; i < puffs.length; i++) {
        const c = puffs[i];
        du.fillPixelEllipse(ctx, c[0], c[1] + 1, c[2] - 2, Math.max(5, Math.round(c[3] * 0.84)));
      }
      ctx.fillStyle = PAL.cloudLit;
      for (let i = 0; i < puffs.length; i++) {
        const c = puffs[i];
        du.fillPixelEllipse(ctx, c[0] - 2, c[1] - 2, Math.max(6, c[2] - 4), Math.max(4, Math.round(c[3] * 0.76)));
      }
    }

    drawCloudBank([[88, 32, 26, 8], [108, 35, 22, 6], [70, 36, 18, 5]]);
    drawCloudBank([
      [14, 96, 44, 34], [58, 108, 42, 26], [106, 114, 38, 22],
      [152, 88, 42, 32], [198, 66, 44, 38], [228, 92, 38, 28],
      [268, 108, 34, 24], [308, 126, 36, 16], [352, 134, 34, 10],
      [130, 124, 52, 18], [220, 124, 56, 18]
    ], 138);
    drawCloudBank([
      [786, 62, 26, 9], [816, 54, 30, 15], [848, 56, 28, 13], [872, 63, 22, 8]
    ]);
    drawCloudBank([
      [882, 118, 34, 16], [924, 102, 38, 24], [974, 72, 46, 30],
      [1018, 86, 40, 26], [1062, 106, 42, 24], [1165, 98, 46, 26],
      [1224, 82, 48, 30], [1268, 68, 38, 26], [948, 126, 64, 16]
    ], 138);
  }

  function drawOcean(ctx, du) {
    const bands = [
      { y: 140, h: 36, col: PAL.seaFar },
      { y: 176, h: 52, col: PAL.seaMid },
      { y: 228, h: 170, col: PAL.seaTeal },
      { y: 398, h: 135, col: PAL.seaHarbor },
      { y: 533, h: 187, col: PAL.seaDeep }
    ];
    for (let i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i].col;
      ctx.fillRect(0, bands[i].y, 1280, bands[i].h);
    }

    ctx.fillStyle = '#73BDD8';
    ctx.fillRect(0, 140, 1280, 2);

    du.drawDitherSeam(ctx, 0, 172, 1280, 10, PAL.seaMid, 0.56);
    du.drawDitherSeam(ctx, 0, 222, 1280, 12, PAL.seaTeal, 0.58);
    du.drawDitherSeam(ctx, 560, 392, 720, 12, PAL.seaHarbor, 0.58);
    du.drawDitherSeam(ctx, 620, 526, 660, 12, PAL.seaDeep, 0.58);

    ctx.fillStyle = '#4EB0C4';
    du.fillPoly(ctx, [
      [510, 224], [835, 206], [960, 250], [955, 360], [740, 380], [560, 320]
    ]);

    const shoreCtrl = [
      [892, 220], [932, 232], [972, 250], [1006, 274], [1030, 304],
      [1046, 338], [1044, 370], [1026, 394], [1000, 404]
    ];
    function drawScallopedBand(offsetX, col, waveAmp, tailDrop) {
      const pts = [];
      for (let i = 0; i < shoreCtrl.length; i++) {
        const wob = Math.sin(i * 1.9) * waveAmp;
        const extraY = (i >= 6) ? (i - 5) * (tailDrop || 0) : 0;
        pts.push([shoreCtrl[i][0] - offsetX + wob, shoreCtrl[i][1] + (i === 0 ? 0 : 2) + extraY]);
      }
      const last = pts[pts.length - 1];
      pts.push([last[0] + 44, last[1] + 8], [1068, 412], [1120, 406], [1160, 320], [1090, 230], [960, 214]);
      ctx.fillStyle = col;
      du.fillPoly(ctx, pts);
    }
    // Feathered curved teal transitions into deeper harbor water
    drawScallopedBand(178, '#48A8B8', 8, 6);
    drawScallopedBand(148, '#55B8C0', 7, 4);
    drawScallopedBand(116, PAL.seaShallow1, 7, 2);
    drawScallopedBand(70, PAL.seaShallow2, 6, 1);
    drawScallopedBand(30, PAL.seaShallow3, 5, 0);

    const fRng = makeRng(6621);
    for (let i = 0; i < 64; i++) {
      const fx = Math.floor(858 + fRng() * 158);
      const fy = Math.floor(354 + fRng() * 74);
      const fw = Math.floor(8 + fRng() * 20);
      const roll = fRng();
      ctx.fillStyle = roll < 0.35 ? '#48A8B8' : (roll < 0.72 ? '#55B8C0' : PAL.foamSoft);
      ctx.fillRect(fx, fy, fw, 1);
    }

    const rngW = makeRng(4419);
    for (let ring = 0; ring < 3; ring++) {
      const off = 20 + ring * 26;
      ctx.strokeStyle = ring === 0 ? PAL.foam : PAL.foamSoft;
      ctx.lineWidth = ring === 0 ? 1.5 : 1;
      for (let i = 0; i < shoreCtrl.length - 1; i++) {
        const p1 = shoreCtrl[i];
        const p2 = shoreCtrl[i + 1];
        if ((i + ring) % 2 === 0 || ring === 0) {
          ctx.beginPath();
          ctx.moveTo(p1[0] - off, p1[1] + 2);
          ctx.quadraticCurveTo(
            (p1[0] + p2[0]) / 2 - off - 4,
            (p1[1] + p2[1]) / 2 + 2,
            p2[0] - off,
            p2[1] + 2
          );
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < 440; i++) {
      const rx = Math.floor(rngW() * 1245) + 8;
      const ry = Math.floor(144 + rngW() * 475);
      if (rx < 420 && ry > 270) continue;
      if (rx > 1055 && ry > 220 && ry < 415) continue;
      const rw = Math.floor(6 + rngW() * 20);
      const roll = rngW();
      if (roll < 0.25) {
        ctx.fillStyle = PAL.seaGlint;
        ctx.fillRect(rx, ry, Math.max(3, Math.floor(rw * 0.55)), 1);
      } else if (roll < 0.65) {
        ctx.fillStyle = PAL.seaShimmer;
        ctx.fillRect(rx, ry, rw, 1);
      } else {
        ctx.fillStyle = PAL.seaTrough;
        ctx.fillRect(rx, ry, rw, 1);
      }
    }
  }

  function drawDistantHillsAndOryukdo(ctx, du) {
    polyFillStroke(ctx, [
      [718, 152], [748, 128], [776, 120], [808, 128], [844, 138],
      [885, 130], [926, 124], [965, 132], [965, 166], [718, 166]
    ], '#70A0AB', '#52828E', 1);
    ctx.fillStyle = '#87B5BE';
    du.fillPoly(ctx, [[752, 130], [776, 122], [798, 130], [778, 142]]);

    polyFillStroke(ctx, [
      [960, 146], [1020, 118], [1095, 116], [1170, 124],
      [1235, 110], [1280, 106], [1280, 190], [960, 190]
    ], '#6C9C87', '#4D7A67', 1);

    // Oryukdo Islands with craggy cliff facets & pine needle tops
    polyFillStroke(ctx, [[56, 155], [63, 148], [71, 155]], '#8C7F6D', PAL.inkCool, 1);
    ctx.fillStyle = PAL.foam;
    ctx.fillRect(54, 155, 19, 1);

    polyFillStroke(ctx, [
      [86, 159], [92, 145], [106, 136], [126, 130], [148, 134], [164, 146], [170, 159]
    ], '#8C7F6D', PAL.inkCool, 1);
    polyFillStroke(ctx, [[94, 158], [104, 146], [118, 149], [114, 158]], '#B8AA96', '#695E51', 1);
    polyFillStroke(ctx, [[132, 158], [140, 144], [156, 148], [164, 158]], '#695E51', PAL.inkCool, 1);
    ctx.fillStyle = '#C4B6A2';
    ctx.fillRect(122, 147, 10, 10);

    const leftPineTufts = [
      [106, 142, 13, 8, '#3A6636'], [122, 132, 16, 10, '#4B7A43'],
      [138, 134, 15, 9, '#5B8A4E'], [152, 142, 12, 7, '#3A6636'],
      [126, 128, 12, 7, '#79A85B'], [114, 136, 10, 6, '#6B9954']
    ];
    for (let i = 0; i < leftPineTufts.length; i++) {
      const t = leftPineTufts[i];
      ctx.fillStyle = PAL.inkCool;
      du.fillPixelEllipse(ctx, t[0], t[1], t[2] + 1, t[3] + 1);
      ctx.fillStyle = t[4];
      du.fillPixelEllipse(ctx, t[0], t[1], t[2], t[3]);
    }

    polyFillStroke(ctx, [
      [178, 160], [186, 144], [204, 132], [218, 130], [232, 142], [244, 160]
    ], '#8C7F6D', PAL.inkCool, 1);
    polyFillStroke(ctx, [[188, 159], [198, 146], [214, 148], [210, 159]], '#B8AA96', '#695E51', 1);
    polyFillStroke(ctx, [[218, 159], [224, 144], [238, 150], [242, 159]], '#695E51', PAL.inkCool, 1);

    const rightPineTufts = [
      [196, 142, 11, 7, '#3A6636'], [210, 134, 14, 9, '#4B7A43'],
      [222, 138, 12, 8, '#5B8A4E'], [208, 130, 10, 6, '#79A85B']
    ];
    for (let i = 0; i < rightPineTufts.length; i++) {
      const t = rightPineTufts[i];
      ctx.fillStyle = PAL.inkCool;
      du.fillPixelEllipse(ctx, t[0], t[1], t[2] + 1, t[3] + 1);
      ctx.fillStyle = t[4];
      du.fillPixelEllipse(ctx, t[0], t[1], t[2], t[3]);
    }

    polyFillStroke(ctx, [[249, 159], [254, 152], [261, 159]], '#8C7F6D', PAL.inkCool, 1);
    ctx.fillStyle = PAL.foam;
    ctx.fillRect(82, 159, 92, 2);
    ctx.fillRect(175, 160, 72, 2);
    ctx.fillStyle = PAL.foamSoft;
    ctx.fillRect(88, 161, 80, 1);
    ctx.fillRect(180, 162, 62, 1);
  }

  function drawDongbaekseomAndHaeundaeBeach(ctx, du) {
    // 1. Lush Rounded Dongbaekseom Wooded Headland
    polyFillStroke(ctx, [
      [788, 216], [808, 206], [854, 202], [908, 204], [944, 212],
      [938, 224], [894, 227], [846, 226], [802, 222]
    ], '#8C7B68', PAL.inkCool, 1);
    ctx.fillStyle = '#665849';
    du.fillPoly(ctx, [[802, 218], [848, 214], [902, 216], [934, 222], [892, 226], [846, 225]]);
    ctx.fillStyle = PAL.foam;
    ctx.fillRect(786, 220, 32, 2);
    ctx.fillRect(834, 225, 58, 2);
    ctx.fillRect(898, 224, 38, 2);

    polyFillStroke(ctx, [
      [796, 214], [812, 194], [842, 178], [876, 174], [912, 180], [938, 198], [940, 214]
    ], '#365C34', PAL.inkCool, 1);
    const dongTrees = [
      [814, 208, 13, 'pine'], [834, 198, 16, 'broad'], [858, 190, 17, 'pine'],
      [884, 188, 18, 'broad'], [908, 194, 16, 'pine'], [928, 204, 13, 'broad'],
      [848, 208, 14, 'broad'], [876, 206, 15, 'pine'], [902, 208, 13, 'broad']
    ];
    for (let i = 0; i < dongTrees.length; i++) {
      drawOrganicTree(ctx, du, dongTrees[i][0], dongTrees[i][1], dongTrees[i][2], dongTrees[i][3], 500 + i, true);
    }
    polyFillStroke(ctx, [[876, 186], [886, 179], [896, 186]], '#C8A658', PAL.ink, 1);
    fillRectStroke(ctx, 880, 186, 12, 6, '#EFE4CA', PAL.ink);

    // 2. Solid Urban Grounding Plane behind Haeundae Beach & Blueline Viaduct
    polyFillStroke(ctx, [
      [935, 178], [1280, 178], [1280, 470], [1142, 434], [1166, 360], [1130, 260], [990, 214]
    ], '#8C9B8E', PAL.inkSoft, 1);
    ctx.fillStyle = '#AFA89C';
    du.fillPoly(ctx, [
      [950, 195], [1280, 200], [1280, 446], [1152, 418], [1188, 340], [1145, 252], [1005, 214]
    ]);

    // 3. Haeundae Crescent Beach
    const surfPts = [
      [892, 222], [932, 232], [974, 250], [1006, 274], [1030, 304],
      [1046, 338], [1044, 370], [1026, 394], [1000, 404]
    ];
    strokePolyline(ctx, surfPts, PAL.foamSoft, 7);
    strokePolyline(ctx, surfPts, PAL.foam, 3.5);
    ctx.fillStyle = PAL.foam;
    for (let i = 0; i < surfPts.length - 1; i++) {
      const mx = Math.round((surfPts[i][0] + surfPts[i + 1][0]) / 2) - 3;
      const my = Math.round((surfPts[i][1] + surfPts[i + 1][1]) / 2);
      du.fillPixelEllipse(ctx, mx, my, 5, 2);
    }

    const beachOuter = [
      [898, 220], [940, 230], [982, 248], [1014, 272], [1038, 302],
      [1054, 338], [1054, 370], [1036, 396], [1014, 405],
      [1156, 422], [1206, 398], [1204, 332], [1166, 274], [1085, 232], [992, 214], [918, 214]
    ];
    polyFillStroke(ctx, beachOuter, PAL.sandWet, '#B39574', 1);

    const beachDry = [
      [910, 220], [952, 230], [994, 250], [1026, 276], [1050, 308],
      [1064, 342], [1062, 374], [1044, 396], [1030, 402],
      [1152, 418], [1192, 394], [1190, 334], [1154, 278], [1078, 236], [990, 216]
    ];
    ctx.fillStyle = PAL.sandMid;
    du.fillPoly(ctx, beachDry);

    const beachLit = [
      [940, 225], [995, 248], [1040, 282], [1072, 326], [1074, 372],
      [1054, 396], [1144, 412], [1178, 388], [1176, 336], [1140, 282], [1068, 242], [995, 222]
    ];
    ctx.fillStyle = PAL.sandLit;
    du.fillPoly(ctx, beachLit);

    const sRng = makeRng(8812);
    for (let i = 0; i < 160; i++) {
      const sx = 975 + Math.floor(sRng() * 202);
      const sy = 232 + Math.floor(sRng() * 172);
      if (sx > 1062 || (sy < 300 && sx > 960)) {
        ctx.fillStyle = (sRng() > 0.5) ? '#D4B585' : '#FAF0CE';
        ctx.fillRect(sx, sy, 2, 1);
      }
    }

    // 4. Wooden Boardwalk Promenade with plank seams & vertical railing posts
    const boardwalkPoly = [
      [1055, 226], [1118, 248], [1166, 280], [1196, 328], [1202, 386], [1156, 424],
      [1140, 418], [1184, 382], [1180, 332], [1152, 288], [1108, 256], [1046, 234]
    ];
    polyFillStroke(ctx, boardwalkPoly, PAL.boardwalk, PAL.ink, 1);
    ctx.strokeStyle = PAL.boardwalkDark;
    ctx.lineWidth = 1;
    for (let t = 0; t <= 30; t++) {
      const u = t / 30;
      const bx = 1054 + u * 138 - Math.pow(u, 3) * 28;
      const by = 230 + u * 184;
      ctx.beginPath();
      ctx.moveTo(bx - 6, by + 3);
      ctx.lineTo(bx + 7, by - 3);
      ctx.stroke();
      // Railing post along outer boardwalk edge
      if (t % 3 === 0) {
        ctx.fillStyle = PAL.ink;
        ctx.fillRect(Math.round(bx + 6), Math.round(by - 8), 2, 6);
      }
    }

    // 5. Coastal Park & Lower-Right Promenade Deck
    polyFillStroke(ctx, [
      [1168, 274], [1280, 315], [1280, 446], [1142, 418], [1188, 382], [1194, 326]
    ], '#5F844E', PAL.inkSoft, 1);
    polyFillStroke(ctx, [
      [1176, 286], [1214, 332], [1218, 392], [1280, 412], [1280, 444], [1142, 416], [1188, 382], [1194, 326]
    ], '#C2B8A8', '#857D70', 1);

    polyFillStroke(ctx, [
      [1138, 412], [1280, 444], [1280, 466], [1138, 430]
    ], PAL.quayLit, PAL.ink, 1);
    polyFillStroke(ctx, [
      [1138, 430], [1280, 466], [1280, 478], [1138, 442]
    ], PAL.quayWall, PAL.ink, 1);
    strokePolyline(ctx, [[1142, 410], [1280, 442]], PAL.boardwalkDark, 2);
    for (let rx = 1148; rx < 1278; rx += 12) {
      const ry = 411 + ((rx - 1142) / 138) * 31;
      ctx.fillStyle = PAL.ink;
      ctx.fillRect(rx, Math.round(ry), 2, 7);
    }

    // 6. Multi-Tone Textured Stacked-Boulder Breakwater Jetty
    polyFillStroke(ctx, [
      [968, 400], [998, 392], [1064, 398], [1146, 414], [1166, 428],
      [1146, 444], [1062, 434], [982, 416], [966, 408]
    ], PAL.rockDark, PAL.inkCool, 1);

    const rRng = makeRng(3301);
    for (let i = 0; i < 84; i++) {
      const t = i / 83;
      const bx = Math.round(974 + t * 178 + (rRng() - 0.5) * 14);
      const by = Math.round(402 + t * 24 + (rRng() - 0.5) * 18);
      const rw = Math.round(7 + rRng() * 9);
      const rh = Math.round(5 + rRng() * 6);
      const col = (rRng() > 0.58) ? PAL.rockLit : ((rRng() > 0.28) ? PAL.rockMid : PAL.rockDark);
      polyFillStroke(ctx, [
        [bx - rw / 2, by], [bx - rw / 4, by - rh / 2],
        [bx + rw / 3, by - rh / 2 + 1], [bx + rw / 2, by + 1],
        [bx + rw / 4, by + rh / 2], [bx - rw / 3, by + rh / 2]
      ], col, PAL.ink, 1);
      // Sunlit top facet & deep crevice underside
      ctx.fillStyle = '#D4CFC5';
      ctx.fillRect(bx - Math.floor(rw / 4), by - Math.floor(rh / 2) + 1, Math.max(2, Math.floor(rw / 2)), 1);
      ctx.fillStyle = '#474542';
      ctx.fillRect(bx - Math.floor(rw / 4), by + Math.floor(rh / 2) - 1, Math.max(2, Math.floor(rw / 2)), 1);
    }
    strokePolyline(ctx, [
      [963, 410], [994, 420], [1048, 433], [1110, 443], [1162, 447]
    ], PAL.foam, 2);
  }

  function drawGreenHills(ctx, du) {
    polyFillStroke(ctx, [
      [0, 184], [46, 198], [94, 214], [142, 236], [192, 260], [244, 290],
      [244, 336], [0, 336]
    ], PAL.grassDark, PAL.inkCool, 1);

    const hillClusters = [
      [18, 212, 18, 'broad'], [48, 224, 19, 'broad'], [82, 236, 18, 'pine'],
      [116, 250, 18, 'broad'], [152, 266, 17, 'broad'], [188, 282, 16, 'pine'],
      [220, 298, 15, 'broad'], [20, 248, 20, 'broad'], [60, 262, 19, 'broad'],
      [102, 276, 18, 'broad'], [142, 290, 17, 'pine'], [18, 284, 18, 'pine'],
      [62, 294, 17, 'broad']
    ];
    for (let i = 0; i < hillClusters.length; i++) {
      const c = hillClusters[i];
      drawOrganicTree(ctx, du, c[0], c[1], c[2], c[3], 100 + i * 17, true);
    }

    // Yongdusan Park Hill
    polyFillStroke(ctx, [
      [408, 378], [442, 342], [496, 324], [568, 324], [634, 344], [696, 392],
      [682, 424], [575, 434], [460, 422], [412, 398]
    ], PAL.grassMid, PAL.inkSoft, 1);

    ctx.fillStyle = PAL.grassLit;
    du.fillPoly(ctx, [
      [446, 368], [496, 346], [576, 346], [620, 364], [596, 386], [472, 388]
    ]);

    polyFillStroke(ctx, [
      [464, 368], [520, 358], [588, 358], [608, 372], [566, 382], [480, 380]
    ], '#D8D0C2', '#8A8378', 1);

    // Stone masonry retaining wall below summit terrace
    polyFillStroke(ctx, [
      [466, 380], [568, 382], [608, 372], [608, 382], [568, 392], [466, 390]
    ], PAL.wallLit, PAL.ink, 1);
    ctx.strokeStyle = '#5F574E';
    for (let mx = 478; mx < 602; mx += 14) {
      ctx.beginPath();
      ctx.moveTo(mx, 380);
      ctx.lineTo(mx, 391);
      ctx.stroke();
    }

    // Stone staircase with handrails descending Yongdusan left
    polyFillStroke(ctx, [
      [452, 368], [468, 374], [448, 398], [432, 392]
    ], PAL.stairTread, PAL.ink, 1);
    ctx.strokeStyle = PAL.stairRiser;
    for (let s = 1; s <= 6; s++) {
      const t = s / 7;
      const sx1 = 452 - t * 20;
      const sy1 = 368 + t * 24;
      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.lineTo(sx1 + 15, sy1 + 6);
      ctx.stroke();
    }
    strokePolyline(ctx, [[452, 366], [432, 390]], '#544C44', 1.5);
    strokePolyline(ctx, [[468, 372], [448, 396]], '#544C44', 1.5);
  }

  function drawRoadsQuayAndRailway(ctx, du) {
    // 0. Sealed SW Terrain Base
    ctx.fillStyle = PAL.hillStone;
    du.fillPoly(ctx, [
      [0, 295], [244, 295], [385, 365], [460, 405], [555, 460],
      [560, 720], [0, 720]
    ]);

    // 1. Jagalchi Waterfront Concrete Quay & Promenade
    const quayDeck = [
      [512, 488], [566, 444], [648, 412], [750, 398], [838, 426],
      [776, 456], [662, 514], [798, 586], [928, 636], [1072, 566],
      [1175, 526], [1280, 560], [1280, 720], [430, 720], [456, 560]
    ];
    polyFillStroke(ctx, quayDeck, PAL.quayLit, PAL.ink, 1);

    ctx.fillStyle = PAL.quayMid;
    du.fillPoly(ctx, [
      [605, 526], [798, 594], [928, 646], [1074, 574], [1180, 536],
      [1280, 570], [1280, 720], [650, 720], [550, 620]
    ]);

    polyFillStroke(ctx, [
      [838, 426], [838, 439], [776, 469], [662, 528], [662, 514], [776, 456]
    ], PAL.quayWall, PAL.ink, 1);
    ctx.fillStyle = '#296C82';
    du.fillPoly(ctx, [[838, 439], [776, 469], [662, 528], [662, 535], [780, 476], [842, 445]]);

    polyFillStroke(ctx, [
      [662, 514], [798, 586], [928, 636], [928, 649], [798, 599], [662, 528]
    ], PAL.quayWallDark, PAL.ink, 1);

    polyFillStroke(ctx, [
      [928, 636], [1072, 566], [1175, 526], [1175, 540], [1072, 580], [928, 649]
    ], PAL.quayWall, PAL.ink, 1);

    strokePolyline(ctx, [[750, 398], [838, 426], [776, 456], [662, 514]], '#E4DCCB', 2.2);
    strokePolyline(ctx, [[662, 514], [798, 586], [928, 636], [1072, 566], [1175, 526]], '#E0D8C4', 2.2);

    ctx.strokeStyle = '#AA9F8C';
    ctx.lineWidth = 1;
    for (let x = 640; x < 1230; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 608);
      ctx.lineTo(x + 68, 720);
      ctx.stroke();
    }
    for (let y = 620; y < 718; y += 22) {
      ctx.beginPath();
      ctx.moveTo(640, y);
      ctx.lineTo(1240, y - 42);
      ctx.stroke();
    }
    const bollards = [[764, 452], [796, 438], [824, 426], [702, 534], [752, 560], [822, 594], [1064, 566], [1118, 544]];
    for (let i = 0; i < bollards.length; i++) {
      fillRectStroke(ctx, bollards[i][0] - 2, bollards[i][1] - 5, 5, 6, '#48525C', PAL.ink);
      ctx.fillStyle = '#7C8792';
      ctx.fillRect(bollards[i][0] - 3, bollards[i][1] - 6, 7, 2);
    }

    // 2. Curved Coastal Asphalt Road
    const roadPts = [
      [414, 398], [462, 426], [516, 464], [534, 512], [530, 560],
      [564, 608], [648, 658], [728, 704], [755, 720]
    ];
    strokePolyline(ctx, roadPts, PAL.ink, 46);
    strokePolyline(ctx, roadPts, PAL.curb, 44);
    strokePolyline(ctx, roadPts, PAL.inkSoft, 38);
    strokePolyline(ctx, roadPts, PAL.roadAsphalt, 36);
    du.drawDashedPath(ctx, roadPts, '#EAE3D8', 2, 8, 8);
    strokePolyline(ctx, [[542, 562], [608, 616], [696, 676], [752, 720]], PAL.roadAsphalt, 24);

    ctx.fillStyle = '#F2EEE6';
    for (let i = 0; i < 5; i++) {
      const cx = 548 + i * 7;
      const cy = 602 + i * 4;
      du.fillPoly(ctx, [[cx, cy], [cx + 12, cy - 8], [cx + 16, cy - 5], [cx + 4, cy + 3]]);
    }
    for (let i = 0; i < 5; i++) {
      const cx = 674 + i * 8;
      const cy = 688 + i * 5;
      du.fillPoly(ctx, [[cx, cy], [cx + 14, cy - 9], [cx + 18, cy - 6], [cx + 4, cy + 3]]);
    }

    // 3. KTX Railway Embankment, Rear Retaining Wall, Warm Ballast, Ties & Steel Rails
    polyFillStroke(ctx, [
      [0, 530], [436, 720], [348, 720], [0, 568]
    ], PAL.grassMid, PAL.ink, 1);

    // Concrete rear retaining wall with recessed expansion joints & coping cap
    polyFillStroke(ctx, [
      [0, 548], [398, 720], [364, 720], [0, 564]
    ], '#C8C2B6', PAL.ink, 1);
    polyFillStroke(ctx, [
      [0, 558], [378, 720], [364, 720], [0, 564]
    ], '#928B81', PAL.inkSoft, 1);
    ctx.strokeStyle = '#6E6860';
    ctx.lineWidth = 1;
    for (let j = 1; j <= 16; j++) {
      const t = j / 17;
      const jx = t * 380;
      const jy = 550 + t * 164;
      ctx.beginPath();
      ctx.moveTo(jx, jy);
      ctx.lineTo(jx - 3, jy + 12);
      ctx.stroke();
    }

    // Textured gravel ballast bed
    polyFillStroke(ctx, [
      [0, 564], [372, 720], [184, 720], [0, 640]
    ], PAL.gravel, PAL.ink, 1);
    ctx.fillStyle = PAL.gravelDark;
    du.fillPoly(ctx, [[0, 594], [290, 720], [236, 720], [0, 616]]);

    polyFillStroke(ctx, [
      [0, 636], [192, 720], [0, 720]
    ], PAL.grassMid, PAL.ink, 1);
    ctx.fillStyle = PAL.grassDeep;
    du.fillPoly(ctx, [[0, 658], [136, 720], [0, 720]]);

    const tRng = makeRng(9091);
    for (let i = 0; i < 220; i++) {
      const u = tRng();
      const v = tRng();
      const gx = Math.floor(u * 345);
      const gy = Math.floor(568 + u * 145 + v * 58);
      if (gy < 719) {
        ctx.fillStyle = (tRng() > 0.5) ? '#9E9286' : '#4A413A';
        ctx.fillRect(gx, gy, 2, 1);
      }
    }

    // Individual wooden sleepers + double steel rails with crisp top highlights
    function drawTrack(x0, y0, x1, y1) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const steps = 48;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const tx = x0 + dx * t;
        const ty = y0 + dy * t;
        strokePolyline(ctx, [[tx - 8, ty + 7], [tx + 8, ty - 7]], PAL.tieDark, 3.4);
        strokePolyline(ctx, [[tx - 7, ty + 6], [tx + 7, ty - 6]], PAL.tieWood, 1.8);
        // Subtle sunlit wood grain highlight on tie
        ctx.fillStyle = '#8B7666';
        ctx.fillRect(Math.round(tx - 2), Math.round(ty), 2, 1);
      }
      strokePolyline(ctx, [[x0 - 4, y0 + 3], [x1 - 4, y1 + 3]], PAL.railDark, 2.8);
      strokePolyline(ctx, [[x0 - 4, y0 + 2], [x1 - 4, y1 + 2]], PAL.railSteel, 1.3);
      strokePolyline(ctx, [[x0 + 5, y0 - 4], [x1 + 5, y1 - 4]], PAL.railDark, 2.8);
      strokePolyline(ctx, [[x0 + 5, y0 - 5], [x1 + 5, y1 - 5]], PAL.railSteel, 1.3);
    }

    drawTrack(0, 582, 314, 720);
    drawTrack(0, 616, 236, 720);

    // Concrete platform floor & yellow safety edge inside KTX station (train runs over tracks, Worker 2 draws upper canopy above train!)
    polyFillStroke(ctx, [
      [0, 648], [120, 702], [88, 720], [0, 682]
    ], '#CCC6BC', PAL.ink, 1);
    strokePolyline(ctx, [[0, 652], [114, 703]], '#E4C054', 2);

    // Far-side overhead KTX catenary poles & power wires (behind the train)
    const masts = [[158, 608], [248, 648], [338, 688]];
    for (let i = 0; i < masts.length; i++) {
      const mx = masts[i][0];
      const my = masts[i][1];
      fillRectStroke(ctx, mx, my - 36, 3, 38, '#7A8690', PAL.inkCool);
      strokePolyline(ctx, [[mx + 1, my - 32], [mx - 18, my - 22]], '#525E68', 1.5);
    }
    strokePolyline(ctx, [[116, 560], [146, 584], [234, 624], [324, 664], [396, 696]], '#4A5560', 1);
  }

  // ==========================================================================
  // PASS 2 — HAEUNDAE SKYLINE & VIADUCT, GWANGAN BRIDGE, YONGDUSAN,
  // GAMCHEON VILLAGE, KTX REAR COLUMNS & FG TREES, SHOPS, PIERS & LIGHTHOUSES
  // ==========================================================================

  // Upgraded glass curtain-wall skyscraper with stepped 3D crown, penthouse & diagonal glass sheen
  function drawGlassCurtainTower(ctx, x, y, w, h, baseCol, litCol, shadeCol, capCol, splitRatio, hasCrown) {
    const split = Math.round(w * (splitRatio || 0.56));
    ctx.fillStyle = baseCol;
    ctx.fillRect(x, y, split, h);
    ctx.fillStyle = shadeCol;
    ctx.fillRect(x + split, y, w - split, h);

    // Vertical curtain-wall highlight & shadow ribs
    for (let fx = x + 2; fx < x + split - 1; fx += 4) {
      ctx.fillStyle = litCol;
      ctx.fillRect(fx, y + 3, 2, h - 4);
    }
    for (let fx = x + split + 2; fx < x + w - 1; fx += 4) {
      ctx.fillStyle = baseCol;
      ctx.fillRect(fx, y + 3, 1, h - 4);
    }

    // Horizontal spandrel floor bands
    ctx.fillStyle = 'rgba(26, 40, 56, 0.34)';
    for (let fy = y + 8; fy < y + h - 4; fy += 8) {
      ctx.fillRect(x + 1, fy, w - 2, 1);
    }

    // Crisp diagonal reflective glass sheen streaks across facade
    polyFillStroke(ctx, [[x + 2, y + 18], [x + split - 1, y + 8], [x + split - 1, y + 20], [x + 2, y + 30]], 'rgba(206, 234, 248, 0.28)', null, 0);
    polyFillStroke(ctx, [[x + 2, y + 54], [x + split - 1, y + 44], [x + split - 1, y + 52], [x + 2, y + 62]], 'rgba(206, 234, 248, 0.28)', null, 0);
    polyFillStroke(ctx, [[x + 2, y + 92], [x + split - 1, y + 84], [x + split - 1, y + 90], [x + 2, y + 98]], 'rgba(206, 234, 248, 0.28)', null, 0);

    // Rooftop crown parapet & mechanical penthouse
    ctx.fillStyle = capCol || litCol;
    ctx.fillRect(x, y, w, 3);
    if (hasCrown) {
      const cw = Math.max(8, Math.round(w * 0.62));
      const cx = x + Math.round((w - cw) / 2);
      fillRectStroke(ctx, cx, y - 5, cw, 5, litCol, PAL.inkCool);
      ctx.fillStyle = shadeCol;
      ctx.fillRect(cx + Math.round(cw * 0.56), y - 4, Math.floor(cw * 0.44) - 1, 3);
    }

    ctx.strokeStyle = PAL.inkCool;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.beginPath();
    ctx.moveTo(x + split + 0.5, y);
    ctx.lineTo(x + split + 0.5, y + h);
    ctx.stroke();
  }

  function drawCoastalMidRise(ctx, x, y, w, h, litCol, shadeCol, roofCol, winCol, splitRatio, hasPenthouse) {
    const split = Math.round(w * (splitRatio || 0.58));
    ctx.fillStyle = litCol;
    ctx.fillRect(x, y, split, h);
    ctx.fillStyle = shadeCol;
    ctx.fillRect(x + split, y, w - split, h);
    if (roofCol) {
      ctx.fillStyle = roofCol;
      ctx.fillRect(x, y, w, 3);
    }
    if (hasPenthouse && w >= 18) {
      fillRectStroke(ctx, x + 4, y - 4, Math.min(12, w - 8), 4, roofCol || litCol, '#4B5B66');
    }
    const wLit = winCol || '#566B7A';
    const wDark = '#3E505E';
    for (let wy = y + 6; wy < y + h - 5; wy += 6) {
      ctx.fillStyle = wLit;
      for (let wx = x + 3; wx < x + split - 2; wx += 5) {
        ctx.fillRect(wx, wy, 3, 2);
      }
      ctx.fillStyle = wDark;
      for (let wx = x + split + 2; wx < x + w - 2; wx += 5) {
        ctx.fillRect(wx, wy, 3, 2);
      }
    }
    ctx.strokeStyle = '#4B5B66';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    ctx.beginPath();
    ctx.moveTo(x + split + 0.5, y);
    ctx.lineTo(x + split + 0.5, y + h);
    ctx.stroke();
  }

  function drawHaeundaeSkylineAndViaduct(ctx, du) {
    // 1. Distant pale coastal skyline behind Dongbaekseom
    const distTowers = [
      [836, 138, 10, 28], [848, 134, 12, 32], [863, 136, 11, 30],
      [877, 130, 14, 36], [894, 135, 11, 31], [908, 132, 13, 34],
      [924, 136, 12, 30], [938, 134, 12, 32]
    ];
    for (let i = 0; i < distTowers.length; i++) {
      const t = distTowers[i];
      ctx.fillStyle = '#BDD2DC';
      ctx.fillRect(t[0], t[1], t[2], t[3]);
      ctx.fillStyle = '#92AEBC';
      ctx.fillRect(t[0] + Math.floor(t[2] * 0.6), t[1], Math.ceil(t[2] * 0.4), t[3]);
      ctx.strokeStyle = '#6D8898';
      ctx.lineWidth = 1;
      ctx.strokeRect(t[0] + 0.5, t[1] + 0.5, t[2] - 1, t[3] - 1);
    }

    // 2. LCT Triple Glass Towers & Marine City High-Rises with stepped 3D crowns
    drawGlassCurtainTower(ctx, 1046, 68, 22, 152, '#506E8D', '#7896B2', '#38506B', '#A6C4DC', 0.56, true);
    drawGlassCurtainTower(ctx, 1067, 72, 18, 148, '#547392', '#7C9BB7', '#3B5470', '#9EBCD4', 0.55, false);
    drawGlassCurtainTower(ctx, 1093, 46, 26, 174, '#506E8D', '#7E9EB9', '#38506B', '#B0CEE4', 0.58, true);
    drawGlassCurtainTower(ctx, 1118, 54, 18, 166, '#486684', '#7090AC', '#324962', '#94B4CC', 0.55, true);

    drawGlassCurtainTower(ctx, 1152, 100, 16, 124, '#567694', '#7FA0BC', '#3C5670', '#A4C2D8', 0.56, true);
    drawGlassCurtainTower(ctx, 1174, 96, 24, 130, '#5B7C9A', '#86A8C4', '#405B76', '#AAC8DE', 0.58, true);

    drawCoastalMidRise(ctx, 1204, 132, 22, 110, '#A8B8C2', '#6E8392', '#C2D0D8', '#566B7A', 0.58, true);
    drawCoastalMidRise(ctx, 1228, 124, 24, 120, '#BEB9AE', '#8A8882', '#D4D0C6', '#5F666C', 0.58, true);
    drawCoastalMidRise(ctx, 1254, 138, 26, 112, '#A2B4C0', '#6B808E', '#B8C8D2', '#526675', 0.55, false);

    // 3. Mid-row Marine City Towers with penthouses
    drawCoastalMidRise(ctx, 954, 114, 18, 102, '#BCC6CA', '#83929B', '#D4DCE0', '#5E707D', 0.58, true);
    drawCoastalMidRise(ctx, 974, 118, 18, 98, '#B4C0C6', '#7C8C96', '#CCD6DC', '#5A6D7A', 0.58, false);
    drawCoastalMidRise(ctx, 994, 116, 18, 100, '#ACB9C2', '#748692', '#C4D0D8', '#566977', 0.58, true);
    drawCoastalMidRise(ctx, 1018, 146, 24, 72, '#C8C0B2', '#948E82', '#DCD5C8', '#68655E', 0.58, false);
    drawCoastalMidRise(ctx, 1044, 134, 18, 84, '#C6BCAA', '#918778', '#DAD1C0', '#666158', 0.58, false);
    drawCoastalMidRise(ctx, 1064, 126, 20, 94, '#CEB596', '#9D8366', '#E0CAA8', '#6D5844', 0.58, true);
    drawCoastalMidRise(ctx, 1084, 130, 20, 90, '#C4AB8C', '#93795C', '#D8C0A0', '#66523E', 0.58, false);
    drawCoastalMidRise(ctx, 1106, 128, 20, 92, '#BEBDB6', '#888B88', '#D2D2CC', '#5E666C', 0.58, true);

    // 4. Beachfront Hotel with Terracotta Roof
    fillRectStroke(ctx, 940, 187, 70, 28, '#DCDCD4', PAL.ink);
    ctx.fillStyle = '#AEB6BA';
    ctx.fillRect(994, 188, 15, 26);
    polyFillStroke(ctx, [
      [938, 187], [946, 179], [1004, 179], [1012, 187]
    ], '#B26652', PAL.ink, 1);
    ctx.fillStyle = '#CC806A';
    du.fillPoly(ctx, [[941, 186], [947, 180], [992, 180], [990, 186]]);
    ctx.fillStyle = '#627482';
    for (let hy = 191; hy <= 207; hy += 5) {
      ctx.fillRect(944, hy, 46, 2);
      ctx.fillRect(996, hy, 10, 2);
    }

    // 5. Lower-right coastal mid-rise buildings
    drawCoastalMidRise(ctx, 1110, 158, 40, 74, '#A8B8C2', '#6E8392', '#C2CFD6', '#566B7A', 0.62, true);
    drawCoastalMidRise(ctx, 1152, 170, 48, 86, '#B0BFC8', '#748896', '#C8D4DC', '#566B7A', 0.65, true);
    drawCoastalMidRise(ctx, 1196, 206, 42, 82, '#C8B498', '#968065', '#DAC8AE', '#6B5844', 0.60, false);
    drawCoastalMidRise(ctx, 1222, 166, 34, 84, '#CFC4AE', '#9C907A', '#E0D6C2', '#6C6456', 0.60, true);
    drawCoastalMidRise(ctx, 1240, 198, 40, 108, '#A6B6C0', '#6C808E', '#C0CDD6', '#526675', 0.62, true);
    drawCoastalMidRise(ctx, 1256, 248, 24, 78, '#C89278', '#98664E', '#DCA68C', '#684536', 0.65, false);

    const coastalTrees = [
      [1048, 214, 10, 'broad'], [1082, 222, 11, 'broad'], [1116, 234, 11, 'pine'],
      [1152, 250, 12, 'broad'], [1186, 272, 13, 'broad'], [1216, 300, 13, 'pine'],
      [1246, 332, 14, 'broad'], [1268, 366, 14, 'broad'], [1258, 404, 13, 'pine'],
      [1274, 424, 12, 'broad'], [1234, 382, 11, 'broad']
    ];
    for (let i = 0; i < coastalTrees.length; i++) {
      const ct = coastalTrees[i];
      drawOrganicTree(ctx, du, ct[0], ct[1], ct[2], ct[3], 610 + i * 11, true);
    }

    // 6. Blueline Park Elevated Concrete Viaduct
    const viaductPts = [
      [1008, 208], [1054, 214], [1102, 226], [1148, 244],
      [1190, 268], [1226, 298], [1258, 336], [1280, 368]
    ];
    for (let i = 1; i < viaductPts.length; i++) {
      const px = viaductPts[i][0];
      const py = viaductPts[i][1];
      const pierH = 26 + i * 3;
      fillRectStroke(ctx, px - 5, py + 4, 10, pierH, '#929CA2', PAL.inkCool);
      ctx.fillStyle = '#6B747B';
      ctx.fillRect(px + 1, py + 5, 4, pierH - 2);
      fillRectStroke(ctx, px - 9, py + 2, 18, 5, '#B2BAC0', PAL.inkCool);
    }
    strokePolyline(ctx, viaductPts, PAL.inkCool, 18);
    strokePolyline(ctx, viaductPts, '#828C94', 16);
    strokePolyline(ctx, viaductPts, '#C8D0D6', 12);
    strokePolyline(ctx, viaductPts, '#525D65', 5);
    strokePolyline(ctx, viaductPts, '#96A0A8', 1.5);
  }

  function drawGwanganBridge(ctx, du) {
    function deckY(x) {
      if (x <= 722) {
        return 244 - ((x - 116) / (722 - 116)) * 74;
      }
      return 170 - ((x - 722) / (974 - 722)) * 12;
    }

    function drawSlenderArchedPier(px, w, waterY, isRightSpan) {
      const topY = Math.round(deckY(px)) + (isRightSpan ? 7 : 12);
      const h = Math.max(8, waterY - topY);
      ctx.fillStyle = '#327B96';
      ctx.fillRect(px - Math.round(w * 0.55), waterY + 3, Math.round(w * 1.1), 3);
      ctx.fillStyle = PAL.seaShimmer;
      ctx.fillRect(px - Math.round(w * 0.45), waterY + 7, Math.round(w * 0.9), 1);

      const colW = Math.max(2, Math.round(w * 0.28));
      const halfSpan = Math.round(w * 0.44);
      fillRectStroke(ctx, px - halfSpan, topY, colW, h, '#B4C4D0', PAL.inkCool);
      fillRectStroke(ctx, px + halfSpan - colW, topY, colW, h, '#7E93A6', PAL.inkCool);
      fillRectStroke(ctx, px - halfSpan - 1, topY, halfSpan * 2 + 2, Math.max(3, Math.round(h * 0.24)), '#C4D2DC', PAL.inkCool);
      fillRectStroke(ctx, px - halfSpan - 2, waterY - 2, halfSpan * 2 + 4, 4, '#A8BAC8', PAL.inkCool);
      ctx.fillStyle = PAL.foam;
      ctx.fillRect(px - halfSpan - 3, waterY + 2, halfSpan * 2 + 6, 1);
    }

    drawSlenderArchedPier(218, 22, 276, false);
    drawSlenderArchedPier(290, 20, 264, false);

    const rightPiers = [
      [758, 12, 200], [794, 11, 197], [828, 10, 194],
      [860, 9, 191],  [892, 8, 189],  [924, 7, 187], [954, 6, 185]
    ];
    for (let i = 0; i < rightPiers.length; i++) {
      drawSlenderArchedPier(rightPiers[i][0], rightPiers[i][1], rightPiers[i][2], true);
    }

    function drawAnchorage(cx, baseW, topW, topY, waterY) {
      ctx.fillStyle = '#307A96';
      ctx.fillRect(cx - baseW / 2 - 4, waterY + 4, baseW + 8, 5);
      polyFillStroke(ctx, [
        [cx - topW / 2, topY], [cx + topW / 2, topY],
        [cx + baseW / 2, waterY], [cx - baseW / 2, waterY]
      ], '#DCE4EA', PAL.inkCool, 1);
      polyFillStroke(ctx, [
        [cx + topW * 0.12, topY], [cx + topW / 2, topY],
        [cx + baseW / 2, waterY], [cx + baseW * 0.14, waterY]
      ], '#9EB0C0', PAL.inkCool, 1);
      polyFillStroke(ctx, [
        [cx - baseW / 2 - 6, waterY - 6], [cx + baseW / 2 + 6, waterY - 6],
        [cx + baseW / 2 + 10, waterY + 4], [cx - baseW / 2 - 10, waterY + 4]
      ], '#C4D0D8', PAL.inkCool, 1);
      ctx.strokeStyle = '#7E90A0';
      ctx.lineWidth = 1;
      for (let by = topY + 10; by < waterY - 8; by += 10) {
        const t = (by - topY) / (waterY - topY);
        const hw = (topW + (baseW - topW) * t) / 2;
        ctx.beginPath();
        ctx.moveTo(cx - hw + 2, by);
        ctx.lineTo(cx + hw - 2, by);
        ctx.stroke();
      }
      ctx.fillStyle = PAL.foam;
      ctx.fillRect(cx - baseW / 2 - 11, waterY + 4, baseW + 22, 2);
    }

    drawAnchorage(376, 56, 30, 206, 258);
    drawAnchorage(720, 40, 20, 168, 204);

    // Double-Deck Steel Truss Roadway with crisp dark separation gap between upper & lower decks
    const trussPts = [];
    const midDeckPts = [];
    const topDeckPts = [];
    for (let x = 116; x <= 974; x += 22) {
      const y = deckY(x);
      const trussH = x < 376 ? 15 : (x < 722 ? 13 : 8);
      topDeckPts.push([x, y]);
      midDeckPts.push([x, y + Math.round(trussH * 0.45)]);
      trussPts.push([x, y + trussH]);
    }
    const deckPoly = topDeckPts.concat(trussPts.slice().reverse());
    polyFillStroke(ctx, deckPoly, '#CCD7E0', PAL.inkCool, 1);

    // Crisp dark separation gap dividing upper & lower double decks
    strokePolyline(ctx, midDeckPts, '#2C3B48', 2.2);

    // Upper asphalt roadway + bright white parapet chord
    strokePolyline(ctx, topDeckPts, PAL.inkCool, 7);
    strokePolyline(ctx, topDeckPts, '#8A97A2', 5);
    strokePolyline(ctx, topDeckPts.map(pt => [pt[0], pt[1] - 2]), '#F2F7FA', 1.5);

    // Sharp X-braced diagonal steel truss + vertical web posts
    ctx.strokeStyle = '#425566';
    ctx.lineWidth = 1.25;
    for (let x = 120; x < 964; x += 9) {
      const y1 = deckY(x) + 2;
      const y2 = deckY(x + 9) + 2;
      const h1 = x < 376 ? 13 : (x < 722 ? 11 : 6);
      ctx.beginPath();
      ctx.moveTo(x, y1);
      ctx.lineTo(x + 9, y2 + h1);
      ctx.moveTo(x + 9, y2);
      ctx.lineTo(x, y1 + h1);
      ctx.moveTo(x, y1);
      ctx.lineTo(x, y1 + h1);
      ctx.stroke();
    }

    // Two 3D H-Frame Suspension Towers with depth side faces & shadow bands under cross-beams
    function drawSuspensionTower(cx, topY, waterY, legSpan) {
      ctx.fillStyle = '#2F7994';
      ctx.fillRect(cx - legSpan - 12, waterY + 4, (legSpan + 12) * 2, 5);
      polyFillStroke(ctx, [
        [cx - legSpan - 12, waterY - 5], [cx + legSpan + 12, waterY - 5],
        [cx + legSpan + 16, waterY + 4], [cx - legSpan - 16, waterY + 4]
      ], '#C8D2DA', PAL.inkCool, 1);
      ctx.fillStyle = PAL.foam;
      ctx.fillRect(cx - legSpan - 16, waterY + 4, (legSpan + 16) * 2, 2);

      const lx = cx - legSpan;
      const rx = cx + legSpan - 6;
      const h = waterY - 5 - topY;

      // Left leg: sunlit front + 3D shaded right depth face
      fillRectStroke(ctx, lx, topY, 8, h, '#F2F6FA', PAL.inkCool);
      ctx.fillStyle = '#9EB0C0';
      ctx.fillRect(lx + 4, topY + 1, 3, h - 2);
      ctx.fillStyle = '#7C8F9F';
      ctx.fillRect(lx + 6, topY + 1, 1, h - 2);

      // Right leg: sunlit front + 3D shaded right depth face
      fillRectStroke(ctx, rx, topY, 8, h, '#F2F6FA', PAL.inkCool);
      ctx.fillStyle = '#9EB0C0';
      ctx.fillRect(rx + 4, topY + 1, 3, h - 2);
      ctx.fillStyle = '#7C8F9F';
      ctx.fillRect(rx + 6, topY + 1, 1, h - 2);

      // 3 Horizontal H-frame cross-beams with dark shadow bands beneath each beam
      const beamRatios = [0.16, 0.42, 0.72];
      for (let i = 0; i < beamRatios.length; i++) {
        const by = Math.round(topY + h * beamRatios[i]);
        const spanW = rx - lx - 7;
        fillRectStroke(ctx, lx + 7, by, spanW, 5, '#E4ECF2', PAL.inkCool);
        // Dark shadow band directly underneath cross-beam
        ctx.fillStyle = '#627688';
        ctx.fillRect(lx + 7, by + 5, spanW, 2);
      }
      // Beveled top cable saddles
      fillRectStroke(ctx, lx - 1, topY - 4, 10, 4, '#FFFFFF', PAL.inkCool);
      fillRectStroke(ctx, rx - 1, topY - 4, 10, 4, '#FFFFFF', PAL.inkCool);
    }

    drawSuspensionTower(464, 130, 244, 12);
    drawSuspensionTower(646, 120, 210, 11);

    // Sweeping Catenary Suspension Cables & Denser Vertical Suspender Cables
    function drawCableSpan(x0, y0, x1, y1, sag, drawSuspenders) {
      const pts = [];
      const steps = 34;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = x0 + (x1 - x0) * t;
        const linY = y0 + (y1 - y0) * t;
        const y = linY + 4 * sag * t * (1 - t);
        pts.push([x, y]);
      }
      if (drawSuspenders) {
        ctx.strokeStyle = '#B8CAD8';
        ctx.lineWidth = 1;
        for (let i = 1; i < steps; i++) {
          const px = pts[i][0];
          const py = pts[i][1];
          const dy = deckY(px);
          if (dy > py + 2) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(px, dy);
            ctx.stroke();
          }
        }
      }
      strokePolyline(ctx, pts, PAL.inkCool, 2.8);
      strokePolyline(ctx, pts, '#F4F8FB', 1.4);
    }

    drawCableSpan(366, 206, 454, 130, 16, false);
    drawCableSpan(454, 130, 637, 120, 48, false);
    drawCableSpan(637, 120, 712, 168, 12, false);
    drawCableSpan(378, 208, 474, 130, 18, true);
    drawCableSpan(474, 130, 655, 120, 52, true);
    drawCableSpan(655, 120, 722, 168, 14, true);
  }

  function drawYongdusanPark(ctx, du) {
    const backTrees = [
      [428, 344, 13, 'pine'], [454, 336, 13, 'pine'], [534, 334, 12, 'pine'],
      [594, 336, 14, 'pine'], [624, 344, 15, 'pine'], [652, 360, 14, 'broad']
    ];
    for (let i = 0; i < backTrees.length; i++) {
      drawOrganicTree(ctx, du, backTrees[i][0], backTrees[i][1], backTrees[i][2], backTrees[i][3], 700 + i, true);
    }

    // 1. High-Detail Octagonal Pavilion (Palgakjeong) with stone steps, railings, upturned ridges & dancheong
    const px = 496;
    // Two-tier stone octagonal plinth + front entry steps
    polyFillStroke(ctx, [
      [px - 34, 355], [px + 34, 355], [px + 38, 366], [px - 38, 366]
    ], '#D4CCB9', PAL.ink, 1);
    ctx.fillStyle = '#A69C8D';
    ctx.fillRect(px - 34, 361, 68, 5);
    // Front stone stairs
    fillRectStroke(ctx, px - 8, 358, 16, 9, '#DFD8C8', PAL.ink);
    strokePolyline(ctx, [[px - 7, 361], [px + 7, 361]], PAL.stairRiser, 1);
    strokePolyline(ctx, [[px - 7, 364], [px + 7, 364]], PAL.stairRiser, 1);

    // Dark recessed interior
    ctx.fillStyle = '#382420';
    ctx.fillRect(px - 24, 338, 48, 14);

    // Crimson octagonal wooden pillars
    const pillarXs = [px - 28, px - 15, px - 2, px + 11, px + 24];
    for (let i = 0; i < pillarXs.length; i++) {
      fillRectStroke(ctx, pillarXs[i], 337, 4, 20, '#B5483D', PAL.ink);
      ctx.fillStyle = '#DF7264';
      ctx.fillRect(pillarXs[i] + 1, 338, 1, 18);
    }
    // Wooden deck balustrade railing with vertical balusters
    fillRectStroke(ctx, px - 30, 348, 60, 6, '#C25245', PAL.ink);
    ctx.fillStyle = '#6E2A22';
    for (let bx = px - 26; bx <= px + 26; bx += 5) {
      ctx.fillRect(bx, 350, 2, 3);
    }

    // Vivid red/green/gold dancheong bracket stripes under lower eaves
    ctx.fillStyle = '#3E7B5A';
    ctx.fillRect(px - 30, 335, 60, 4);
    ctx.fillStyle = '#C94B3E';
    ctx.fillRect(px - 28, 337, 56, 2);
    ctx.fillStyle = '#ECC862';
    for (let dx = px - 26; dx <= px + 24; dx += 6) {
      ctx.fillRect(dx, 336, 2, 2);
    }

    // Lower curved dark-slate tiled roof tier with upturned eaves & tile ribs
    polyFillStroke(ctx, [
      [px - 44, 331], [px - 37, 334], [px - 24, 321], [px + 24, 321], [px + 37, 334], [px + 44, 331],
      [px + 33, 339], [px - 33, 339]
    ], '#4D5C6A', PAL.inkCool, 1);
    ctx.strokeStyle = '#7A8C9E';
    ctx.lineWidth = 1;
    for (let rx = -28; rx <= 28; rx += 7) {
      ctx.beginPath();
      ctx.moveTo(px + rx * 0.72, 322);
      ctx.lineTo(px + rx, 337);
      ctx.stroke();
    }

    // Upper dancheong trim stripe
    ctx.fillStyle = '#3E7B5A';
    ctx.fillRect(px - 22, 321, 44, 3);
    ctx.fillStyle = '#ECC862';
    for (let dx = px - 18; dx <= px + 16; dx += 6) {
      ctx.fillRect(dx, 322, 2, 1);
    }

    // Upper curved octagonal roof tier with upturned eaves & crisp hip ridges
    polyFillStroke(ctx, [
      [px - 34, 318], [px - 27, 321], [px - 12, 305], [px, 295], [px + 12, 305], [px + 27, 321], [px + 34, 318],
      [px + 22, 325], [px - 22, 325]
    ], '#586878', PAL.inkCool, 1);
    ctx.strokeStyle = '#92A5B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, 296); ctx.lineTo(px - 31, 319);
    ctx.moveTo(px, 296); ctx.lineTo(px - 11, 324);
    ctx.moveTo(px, 296); ctx.lineTo(px + 11, 324);
    ctx.moveTo(px, 296); ctx.lineTo(px + 31, 319);
    ctx.stroke();
    // Metallic finial ornament
    fillRectStroke(ctx, px - 2, 289, 4, 7, '#DCE4EA', PAL.inkCool);
    ctx.fillStyle = '#E8C464';
    ctx.fillRect(px - 1, 287, 2, 2);

    // 2. High-Detail Busan Tower with recessed shaft flutes, observation mullions & spire beacon
    const tx = 560;
    polyFillStroke(ctx, [
      [tx - 17, 354], [tx + 17, 354], [tx + 19, 366], [tx - 19, 366]
    ], '#E2E5E0', PAL.ink, 1);
    fillRectStroke(ctx, tx - 13, 344, 26, 12, '#ECEEE9', PAL.ink);
    ctx.fillStyle = '#B8C0BE';
    ctx.fillRect(tx + 2, 345, 10, 10);
    // Shadowed base entrance arches
    ctx.fillStyle = '#3C4B56';
    ctx.fillRect(tx - 8, 356, 4, 9);
    ctx.fillRect(tx - 2, 355, 5, 10);
    ctx.fillRect(tx + 5, 356, 4, 9);

    // Octagonal shaft with recessed vertical flutes & crisp sunlit left edge
    fillRectStroke(ctx, tx - 5, 270, 11, 75, '#EFF2EE', PAL.inkCool);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(tx - 4, 271, 2, 73);
    ctx.fillStyle = '#CFD7DC';
    ctx.fillRect(tx - 1, 271, 2, 73);
    ctx.fillStyle = '#B2BEC6';
    ctx.fillRect(tx + 2, 271, 3, 73);

    // Flared octagonal observation deck with crisp dark window mullions
    polyFillStroke(ctx, [
      [tx - 10, 273], [tx - 15, 266], [tx - 15, 259], [tx - 8, 255],
      [tx + 8, 255], [tx + 15, 259], [tx + 15, 266], [tx + 10, 273]
    ], '#EAEFEA', PAL.inkCool, 1);
    ctx.fillStyle = '#3E576B';
    ctx.fillRect(tx - 13, 260, 26, 5);
    ctx.fillStyle = '#9BC4DC';
    ctx.fillRect(tx - 11, 261, 4, 3);
    ctx.fillRect(tx - 5, 261, 4, 3);
    ctx.fillRect(tx + 1, 261, 4, 3);
    // Vertical observation window mullions
    ctx.fillStyle = '#253542';
    for (let mx = tx - 7; mx <= tx + 8; mx += 6) {
      ctx.fillRect(mx, 260, 1, 5);
    }
    ctx.fillStyle = PAL.red;
    ctx.fillRect(tx - 14, 266, 28, 2);

    // Stepped crown collar & antenna spire with red aviation tip
    polyFillStroke(ctx, [
      [tx - 8, 255], [tx - 4, 249], [tx + 4, 249], [tx + 8, 255]
    ], '#E5EAE8', PAL.inkCool, 1);
    strokePolyline(ctx, [[tx, 249], [tx, 241]], PAL.inkCool, 2);
    strokePolyline(ctx, [[tx, 249], [tx, 242]], '#FFFFFF', 1);
    ctx.fillStyle = '#E85242';
    ctx.fillRect(tx - 1, 240, 2, 2);

    const frontTrees = [
      [426, 376, 13, 'pine'], [466, 390, 14, 'pine'], [492, 396, 13, 'broad'],
      [518, 390, 13, 'pine'], [548, 394, 15, 'pine'], [582, 390, 14, 'pine'],
      [614, 384, 14, 'broad'], [646, 386, 15, 'pine'], [676, 398, 13, 'broad'],
      [694, 408, 10, 'broad']
    ];
    for (let i = 0; i < frontTrees.length; i++) {
      drawOrganicTree(ctx, du, frontTrees[i][0], frontTrees[i][1], frontTrees[i][2], frontTrees[i][3], 740 + i, true);
    }
  }

  // High-detail 3D Gamcheon house: ridge beams & tile ribs, 2px eave shadow, framed mullioned windows,
  // door canopies & steps, elevated water tanks on stands, AC units & hanging rooftop greenery
  function drawGamcheonHouse(ctx, cfg) {
    const x = cfg.x;
    const y = cfg.y;
    const w = cfg.w;
    const d = cfg.d;
    const h = cfg.h;
    const wallL = cfg.wallL;
    const wallR = cfg.wallR;
    const roofCol = cfg.roofCol;
    const roofDark = cfg.roofDark || roofCol;
    const style = cfg.style || 'flat';

    const dxL = w;
    const dyL = Math.round(w * 0.42);
    const dxR = d;
    const dyR = -Math.round(d * 0.36);

    const p0 = [x, y];
    const p1 = [x + dxL, y + dyL];
    const p2 = [x + dxL + dxR, y + dyL + dyR];
    const p3 = [x + dxR, y + dyR];

    const b0 = [p0[0], p0[1] + h];
    const b1 = [p1[0], p1[1] + h];
    const b2 = [p2[0], p2[1] + h];

    // Deep warm cast drop-shadow onto stone hillside
    ctx.fillStyle = PAL.hillShadow;
    ctx.beginPath();
    ctx.moveTo(b0[0] + 2, b0[1]);
    ctx.lineTo(b1[0] + 5, b1[1] + 5);
    ctx.lineTo(b2[0] + 7, b2[1] + 4);
    ctx.lineTo(b2[0] + 1, b2[1] - 2);
    ctx.closePath();
    ctx.fill();

    // Left sunlit wall & 25-30% darker shaded right wall
    polyFillStroke(ctx, [p0, p1, b1, b0], wallL, PAL.ink, 1);
    polyFillStroke(ctx, [p1, p2, b2, b1], wallR, PAL.ink, 1);

    // 2px crisp cast eave shadow directly beneath roofline on both upper walls
    ctx.fillStyle = 'rgba(38, 32, 28, 0.28)';
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p1[0], p1[1] + 3); ctx.lineTo(p0[0], p0[1] + 3);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
    ctx.lineTo(p2[0], p2[1] + 3); ctx.lineTo(p1[0], p1[1] + 3);
    ctx.closePath(); ctx.fill();

    // Stone masonry plinth foundation
    polyFillStroke(ctx, [
      [b0[0], b0[1] - 4], [b1[0], b1[1] - 4], b1, b0
    ], '#7D7468', PAL.inkSoft, 0.7);
    polyFillStroke(ctx, [
      [b1[0], b1[1] - 4], [b2[0], b2[1] - 4], b2, b1
    ], '#635B51', PAL.inkSoft, 0.7);

    // Recessed windows with crisp white frames, mullions & dark glass on left wall
    const colsL = Math.max(1, Math.floor(w / 13));
    const rows = h >= 32 ? 2 : 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < colsL; c++) {
        const u = (c + 0.5) / colsL;
        const wx = Math.round(p0[0] + dxL * u - 4);
        const wy = Math.round(p0[1] + dyL * u + 7 + r * 13);
        if (wy + 9 < b0[1] + dyL * u - 4) {
          // Clean cozy pixel-art window (no cross-mullion!)
          fillRectStroke(ctx, wx, wy, 7, 8, '#385064', PAL.ink);
          // Upper-left sky reflection inside glass
          ctx.fillStyle = '#7AA8C4';
          ctx.fillRect(wx + 1, wy + 1, 3, 2);
          ctx.fillStyle = '#A8D0E6';
          ctx.fillRect(wx + 1, wy + 1, 2, 1);
          // Subtle bottom windowsill
          ctx.fillStyle = '#E6E0D4';
          ctx.fillRect(wx - 1, wy + 8, 9, 1);
        }
      }
    }

    // Windows & door with mini canopy + stone step on right wall
    const colsR = Math.max(1, Math.floor(d / 13));
    for (let c = 0; c < colsR; c++) {
      const u = (c + 0.5) / colsR;
      const wx = Math.round(p1[0] + dxR * u - 3);
      const wy = Math.round(p1[1] + dyR * u + 7);
      if (c === 0 && h >= 22) {
        const dyDoor = wy + h - 20;
        // Doorway + wooden door
        fillRectStroke(ctx, wx, dyDoor, 7, 13, '#6E4934', PAL.ink);
        ctx.fillStyle = '#96684C';
        ctx.fillRect(wx + 1, dyDoor + 1, 2, 10);
        // Tiny projecting door awning canopy
        fillRectStroke(ctx, wx - 1, dyDoor - 2, 9, 3, roofCol, PAL.ink);
        // Stone threshold step
        fillRectStroke(ctx, wx - 1, dyDoor + 12, 9, 2, '#C8C0B2', PAL.inkSoft);
      } else if (wy + 8 < b1[1] + dyR * u - 4) {
        fillRectStroke(ctx, wx, wy, 6, 7, '#D8D2C6', PAL.ink);
        ctx.fillStyle = '#304352';
        ctx.fillRect(wx + 1, wy + 1, 4, 5);
        ctx.fillStyle = '#6B90A8';
        ctx.fillRect(wx + 1, wy + 1, 2, 2);
      }
    }

    // Roof styles with ridge beams, tile ribs, stands & hanging greenery
    if (style === 'gable') {
      const peakH = Math.round(Math.min(17, w * 0.34));
      const midFront = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - peakH];
      const midBack = [(p3[0] + p2[0]) / 2, (p3[1] + p2[1]) / 2 - peakH];
      const e0 = [p0[0] - 2, p0[1] + 1];
      const e1 = [p1[0] + 1, p1[1] + 2];
      const e2 = [p2[0] + 2, p2[1] + 1];
      const e3 = [p3[0] - 1, p3[1] - 1];
      polyFillStroke(ctx, [p0, p1, midFront], wallL, PAL.ink, 1);
      polyFillStroke(ctx, [e0, midFront, midBack, e3], roofCol, PAL.ink, 1);
      polyFillStroke(ctx, [e1, e2, midBack, midFront], roofDark, PAL.ink, 1);

      // Subtle roof tile rib lines along both slopes
      ctx.strokeStyle = 'rgba(42, 34, 30, 0.25)';
      ctx.lineWidth = 1;
      for (let t = 1; t <= 3; t++) {
        const u = t / 4;
        const rx = midFront[0] + (midBack[0] - midFront[0]) * u;
        const ry = midFront[1] + (midBack[1] - midFront[1]) * u;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(e1[0] + (e2[0] - e1[0]) * u, e1[1] + (e2[1] - e1[1]) * u);
        ctx.stroke();
      }
      // Crisp sunlit ridge beam
      strokePolyline(ctx, [midFront, midBack], '#F2EAE0', 1.6);
    } else {
      const e0 = [p0[0] - 1, p0[1]];
      const e1 = [p1[0], p1[1] + 1];
      const e2 = [p2[0] + 1, p2[1]];
      const e3 = [p3[0], p3[1] - 1];
      polyFillStroke(ctx, [e0, e1, e2, e3], roofCol, PAL.ink, 1);
      const inset = 0.17;
      const cx = (p0[0] + p2[0]) / 2;
      const cy = (p0[1] + p2[1]) / 2;
      const inner = [p0, p1, p2, p3].map(pt => [
        Math.round(pt[0] + (cx - pt[0]) * inset),
        Math.round(pt[1] + (cy - pt[1]) * inset)
      ]);
      polyFillStroke(ctx, inner, roofDark, PAL.inkSoft, 1);
      // Interior parapet cast shadow strip
      strokePolyline(ctx, [inner[0], inner[3], inner[2]], 'rgba(42, 36, 32, 0.35)', 1.5);

      if (cfg.garden) {
        ctx.fillStyle = '#3B6636';
        ctx.fillRect(Math.round(cx - 10), Math.round(cy - 4), 20, 8);
        ctx.fillStyle = '#5D924C';
        ctx.fillRect(Math.round(cx - 8), Math.round(cy - 5), 7, 5);
        ctx.fillRect(Math.round(cx + 1), Math.round(cy - 3), 7, 5);
        ctx.fillStyle = '#84B864';
        ctx.fillRect(Math.round(cx - 7), Math.round(cy - 5), 3, 2);
        ctx.fillStyle = '#E06E58';
        ctx.fillRect(Math.round(cx - 5), Math.round(cy - 4), 2, 2);
        ctx.fillRect(Math.round(cx + 4), Math.round(cy - 2), 2, 2);
        // Hanging green ivy vines spilling slightly over parapet rim
        ctx.fillStyle = '#4B7A43';
        ctx.fillRect(Math.round((p0[0] + p1[0]) / 2), Math.round((p0[1] + p1[1]) / 2), 3, 5);
        ctx.fillRect(Math.round((p0[0] + p1[0]) / 2) + 4, Math.round((p0[1] + p1[1]) / 2) + 2, 2, 4);
      } else if (cfg.tank) {
        // Elevated blue water tank on steel stand legs + AC unit with fan grille
        ctx.fillStyle = '#3C4650';
        ctx.fillRect(Math.round(cx - 6), Math.round(cy + 1), 2, 3);
        ctx.fillRect(Math.round(cx + 1), Math.round(cy + 1), 2, 3);
        fillRectStroke(ctx, Math.round(cx - 7), Math.round(cy - 8), 10, 9, '#447492', PAL.ink);
        ctx.fillStyle = '#74A9C7';
        ctx.fillRect(Math.round(cx - 6), Math.round(cy - 7), 3, 7);
        fillRectStroke(ctx, Math.round(cx + 5), Math.round(cy - 3), 7, 6, '#D4CEC2', PAL.ink);
        ctx.fillStyle = '#555E66';
        ctx.fillRect(Math.round(cx + 7), Math.round(cy - 1), 3, 3);
      } else if (cfg.railing) {
        // Balcony railing with vertical balusters
        strokePolyline(ctx, [p0, p1, p2], '#F2EFE6', 1.6);
        ctx.fillStyle = '#6E6860';
        for (let b = 1; b < 5; b++) {
          const u = b / 5;
          ctx.fillRect(Math.round(p0[0] + dxL * u), Math.round(p0[1] + dyL * u - 3), 1, 3);
        }
        fillRectStroke(ctx, Math.round(cx - 4), Math.round(cy - 4), 8, 5, '#C8C2B6', PAL.ink);
      } else if (w >= 30) {
        fillRectStroke(ctx, Math.round(cx - 5), Math.round(cy - 3), 9, 5, '#7A99AE', PAL.ink);
      }
    }
  }

  function drawGamcheonVillage(ctx, du) {
    const C = {
      pink:   { l: '#E8A8A8', r: '#BD7E80' },
      blue:   { l: '#8EBBD4', r: '#638EA8' },
      mint:   { l: '#90C4B0', r: '#609480' },
      yellow: { l: '#E8CB78', r: '#B89648' },
      peach:  { l: '#E6AE80', r: '#B57E56' },
      cream:  { l: '#E6D8BE', r: '#B8A98E' },
      slate:  { l: '#B8C2CC', r: '#8693A0' }
    };
    const R = {
      terra:  { l: '#C46C4A', d: '#92482E' },
      blue:   { l: '#5689B0', d: '#396486' },
      green:  { l: '#4B7D62', d: '#325A44' },
      red:    { l: '#BA5648', d: '#8A382E' },
      cream:  { l: '#DCD2C2', d: '#B5AA98' },
      slate:  { l: '#5B6B79', d: '#3E4B58' }
    };

    // Terraced stone retaining walls with masonry block lines & sunlit coping
    const terraces = [
      [0, 340, 290, 396],
      [0, 398, 360, 456],
      [0, 458, 420, 520],
      [20, 522, 430, 588],
      [140, 588, 435, 656]
    ];
    for (let i = 0; i < terraces.length; i++) {
      const tr = terraces[i];
      polyFillStroke(ctx, [
        [tr[0], tr[1] + 9], [tr[2], tr[3] + 9], [tr[2], tr[3] + 14], [tr[0], tr[1] + 14]
      ], '#635B51', null, 0);
      polyFillStroke(ctx, [
        [tr[0], tr[1]], [tr[2], tr[3]], [tr[2], tr[3] + 9], [tr[0], tr[1] + 9]
      ], PAL.wallDark, PAL.ink, 1);
      // Masonry vertical block seams along retaining wall
      ctx.strokeStyle = '#4E4740';
      ctx.lineWidth = 1;
      for (let m = 1; m < 16; m++) {
        const u = m / 16;
        const mx = tr[0] + (tr[2] - tr[0]) * u;
        const my = tr[1] + (tr[3] - tr[1]) * u;
        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx, my + 9);
        ctx.stroke();
      }
      strokePolyline(ctx, [[tr[0], tr[1]], [tr[2], tr[3]]], '#B8AD9C', 1.6);
    }

    function drawStairway(x0, y0, x1, y1, w) {
      const steps = 14;
      polyFillStroke(ctx, [
        [x0 - w / 2, y0], [x0 + w / 2, y0], [x1 + w / 2, y1], [x1 - w / 2, y1]
      ], PAL.stairTread, PAL.ink, 1);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const sx = x0 + (x1 - x0) * t;
        const sy = y0 + (y1 - y0) * t;
        strokePolyline(ctx, [[sx - w / 2 + 1, sy], [sx + w / 2 - 1, sy]], PAL.stairRiser, 1.5);
      }
      // Handrails with vertical rail posts
      strokePolyline(ctx, [[x0 - w / 2, y0 - 3], [x1 - w / 2, y1 - 3]], '#4E4740', 1.6);
      strokePolyline(ctx, [[x0 + w / 2, y0 - 3], [x1 + w / 2, y1 - 3]], '#4E4740', 1.6);
      for (let p = 0; p <= 4; p++) {
        const t = p / 4;
        const px = x0 + (x1 - x0) * t;
        const py = y0 + (y1 - y0) * t;
        ctx.fillStyle = '#3D3835';
        ctx.fillRect(Math.round(px - w / 2), Math.round(py - 3), 1, 4);
        ctx.fillRect(Math.round(px + w / 2), Math.round(py - 3), 1, 4);
      }
    }

    drawStairway(76, 362, 124, 496, 15);
    drawStairway(184, 418, 224, 524, 14);
    drawStairway(312, 460, 344, 560, 14);
    drawStairway(404, 512, 438, 636, 15);

    const backBushes = [
      [36, 364, 18, 8], [132, 376, 18, 8], [228, 366, 16, 8], [308, 396, 18, 8],
      [62, 432, 20, 9], [164, 444, 18, 8], [268, 464, 18, 8], [358, 488, 18, 8],
      [112, 502, 18, 8], [214, 536, 18, 9], [312, 566, 20, 9], [396, 588, 18, 9]
    ];
    for (let i = 0; i < backBushes.length; i++) {
      drawShrubCluster(ctx, du, backBushes[i][0], backBushes[i][1], backBushes[i][2], backBushes[i][3], 310 + i * 19);
    }

    const houses = [
      { x: 0,   y: 288, w: 30, d: 22, h: 24, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', tank: true },
      { x: 34,  y: 296, w: 28, d: 22, h: 22, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 64,  y: 298, w: 28, d: 24, h: 24, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat' },
      { x: 96,  y: 284, w: 26, d: 22, h: 26, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },
      { x: 126, y: 292, w: 28, d: 22, h: 24, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.terra.l, roofDark: R.terra.d, style: 'gable' },
      { x: 158, y: 290, w: 28, d: 22, h: 24, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat' },
      { x: 196, y: 298, w: 32, d: 24, h: 26, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', railing: true },
      { x: 240, y: 310, w: 30, d: 22, h: 24, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat' },
      { x: 278, y: 322, w: 28, d: 22, h: 24, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.red.l,   roofDark: R.red.d,   style: 'gable' },

      { x: 0,   y: 326, w: 34, d: 24, h: 28, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', railing: true },
      { x: 40,  y: 334, w: 32, d: 24, h: 26, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', garden: true },
      { x: 76,  y: 338, w: 34, d: 26, h: 26, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 114, y: 332, w: 30, d: 24, h: 26, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },
      { x: 146, y: 330, w: 34, d: 28, h: 28, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'flat' },
      { x: 158, y: 350, w: 36, d: 28, h: 28, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 200, y: 322, w: 32, d: 26, h: 28, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', tank: true },
      { x: 232, y: 344, w: 30, d: 24, h: 26, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.green.l, roofDark: R.green.d, style: 'gable' },
      { x: 262, y: 344, w: 34, d: 26, h: 26, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 312, y: 342, w: 34, d: 26, h: 26, wallL: C.slate.l,  wallR: C.slate.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },

      { x: 2,   y: 376, w: 38, d: 28, h: 30, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', railing: true },
      { x: 46,  y: 380, w: 36, d: 26, h: 28, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 92,  y: 380, w: 36, d: 26, h: 28, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'gable' },
      { x: 142, y: 386, w: 36, d: 28, h: 28, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },
      { x: 186, y: 394, w: 38, d: 30, h: 30, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 230, y: 374, w: 36, d: 28, h: 30, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'flat' },
      { x: 284, y: 372, w: 34, d: 24, h: 28, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 320, y: 368, w: 34, d: 26, h: 30, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', tank: true },
      { x: 368, y: 386, w: 36, d: 28, h: 32, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', railing: true },
      { x: 400, y: 396, w: 34, d: 26, h: 32, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat' },

      { x: 0,   y: 416, w: 34, d: 26, h: 30, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'gable' },
      { x: 108, y: 406, w: 40, d: 32, h: 32, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 24,  y: 444, w: 40, d: 30, h: 32, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 74,  y: 452, w: 38, d: 28, h: 30, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', tank: true },
      { x: 132, y: 460, w: 38, d: 28, h: 30, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 186, y: 448, w: 38, d: 28, h: 30, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 230, y: 432, w: 34, d: 26, h: 28, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat' },
      { x: 264, y: 422, w: 36, d: 28, h: 28, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.green.l, roofDark: R.green.d, style: 'gable' },
      { x: 306, y: 406, w: 34, d: 24, h: 26, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 362, y: 432, w: 38, d: 28, h: 32, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 340, y: 454, w: 40, d: 30, h: 36, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', railing: true },

      { x: 84,  y: 492, w: 38, d: 28, h: 30, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.green.l, roofDark: R.green.d, style: 'gable' },
      { x: 136, y: 504, w: 42, d: 30, h: 32, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'gable' },
      { x: 202, y: 490, w: 42, d: 34, h: 36, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 254, y: 478, w: 36, d: 26, h: 30, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },
      { x: 288, y: 486, w: 36, d: 26, h: 30, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat' },
      { x: 326, y: 514, w: 42, d: 32, h: 38, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 384, y: 496, w: 36, d: 28, h: 32, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.terra.l, roofDark: R.terra.d, style: 'flat', tank: true },
      { x: 258, y: 546, w: 46, d: 36, h: 42, wallL: C.peach.l,  wallR: C.peach.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },

      { x: 152, y: 554, w: 40, d: 28, h: 32, wallL: C.yellow.l, wallR: C.yellow.r, roofCol: R.terra.l, roofDark: R.terra.d, style: 'gable' },
      { x: 196, y: 578, w: 42, d: 30, h: 36, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', tank: true },
      { x: 244, y: 604, w: 42, d: 32, h: 34, wallL: C.blue.l,   wallR: C.blue.r,   roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' },
      { x: 318, y: 596, w: 44, d: 34, h: 38, wallL: C.pink.l,   wallR: C.pink.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 382, y: 644, w: 46, d: 36, h: 38, wallL: '#C4B395',  wallR: '#8A7C66',  roofCol: '#B85A44', roofDark: '#8A3E2D', style: 'gable' },
      { x: 428, y: 616, w: 40, d: 30, h: 36, wallL: C.mint.l,   wallR: C.mint.r,   roofCol: R.cream.l, roofDark: R.cream.d, style: 'flat', garden: true },
      { x: 436, y: 554, w: 36, d: 28, h: 30, wallL: C.cream.l,  wallR: C.cream.r,  roofCol: R.blue.l,  roofDark: R.blue.d,  style: 'gable' }
    ];

    houses.sort((a, b) => a.y - b.y);
    for (let i = 0; i < houses.length; i++) {
      drawGamcheonHouse(ctx, houses[i]);
    }

    const villageTrees = [
      [54, 492, 12], [94, 532, 13], [148, 566, 12], [238, 636, 13],
      [308, 646, 13], [356, 672, 14], [408, 698, 16], [446, 704, 17],
      [472, 690, 15], [508, 578, 13], [276, 514, 11], [182, 480, 11],
      [104, 434, 10], [296, 452, 10], [392, 544, 11], [460, 650, 12]
    ];
    for (let i = 0; i < villageTrees.length; i++) {
      drawOrganicTree(ctx, du, villageTrees[i][0], villageTrees[i][1], villageTrees[i][2], 'broad', 820 + i, true);
    }

    drawShrubCluster(ctx, du, 424, 712, 22, 10, 881);
    drawShrubCluster(ctx, du, 464, 714, 24, 11, 882);

    const poles = [[54, 260, 48], [166, 260, 44], [284, 290, 44], [372, 326, 46]];
    for (let i = 0; i < poles.length; i++) {
      const p = poles[i];
      ctx.fillStyle = '#4E4238';
      ctx.fillRect(p[0], p[1], 3, p[2]);
      ctx.fillRect(p[0] - 5, p[1] + 5, 13, 2);
      if (i > 0) {
        const prev = poles[i - 1];
        strokePolyline(ctx, [
          [prev[0] + 1, prev[1] + 6],
          [(prev[0] + p[0]) / 2, (prev[1] + p[1]) / 2 + 12],
          [p[0] + 1, p[1] + 6]
        ], '#3B434B', 1);
      }
    }
  }

  // KTX Rear Platform Columns & Foreground Embankment Foliage ONLY
  // (Upper arched glass/steel station canopy roof + front support columns are rendered by Worker 2
  // in renderAboveEntities so the KTX train passes cleanly UNDERNEATH the canopy roof!)
  function drawKtxRearColumnsAndForegroundTrees(ctx, du) {
    // Far-side rear support columns behind the tracks (standing on upper retaining wall)
    const rearCols = [
      { x: 112, y: 536, w: 5, h: 42 },
      { x: 64,  y: 522, w: 5, h: 44 },
      { x: 18,  y: 510, w: 6, h: 46 }
    ];
    for (let i = 0; i < rearCols.length; i++) {
      const col = rearCols[i];
      fillRectStroke(ctx, col.x - 1, col.y + col.h - 3, col.w + 2, 4, '#343E4A', PAL.inkCool);
      fillRectStroke(ctx, col.x, col.y, col.w, col.h - 2, '#485460', PAL.inkCool);
      ctx.fillStyle = '#6D7E8E';
      ctx.fillRect(col.x + 1, col.y + 1, 1, col.h - 4);
    }

    // Dense multi-layered foreground embankment trees & shrubs ([0..165, 640..720])
    const fgTrees = [
      [14, 678, 22, 'broad'], [46, 694, 24, 'broad'], [84, 706, 22, 'pine'],
      [118, 714, 20, 'broad'], [148, 718, 16, 'broad'], [8, 712, 22, 'pine']
    ];
    for (let i = 0; i < fgTrees.length; i++) {
      drawOrganicTree(ctx, du, fgTrees[i][0], fgTrees[i][1], fgTrees[i][2], fgTrees[i][3], 910 + i, true);
    }
  }

  function drawCommercialShopsAndModernBuilding(ctx, du) {
    // 1. Upper-roadside commercial shopfronts with Korean micro-signboards
    drawGamcheonHouse(ctx, {
      x: 546, y: 404, w: 34, d: 28, h: 42,
      wallL: '#DFD6C4', wallR: '#B0A694', roofCol: '#CFC6B4', roofDark: '#A89E8E', style: 'flat', tank: true
    });
    fillRectStroke(ctx, 576, 411, 23, 11, '#F2EFE6', PAL.ink);
    ctx.fillStyle = PAL.blue;
    ctx.fillRect(578, 414, 19, 3);
    ctx.fillStyle = '#4B5560';
    ctx.fillRect(579, 418, 12, 2);
    fillRectStroke(ctx, 578, 426, 20, 8, PAL.blue, PAL.ink);

    drawGamcheonHouse(ctx, {
      x: 506, y: 424, w: 32, d: 26, h: 36,
      wallL: '#D9C4AA', wallR: '#AA937A', roofCol: '#C8B49A', roofDark: '#A28E76', style: 'flat'
    });
    fillRectStroke(ctx, 536, 444, 18, 7, PAL.orange, PAL.ink);

    drawGamcheonHouse(ctx, {
      x: 600, y: 406, w: 26, d: 22, h: 32,
      wallL: '#E2D0AE', wallR: '#B29E7C', roofCol: '#CC6D4C', roofDark: '#9E4D32', style: 'flat'
    });

    drawGamcheonHouse(ctx, {
      x: 468, y: 444, w: 34, d: 26, h: 36,
      wallL: '#DDD6C8', wallR: '#AEA696', roofCol: '#CCC4B6', roofDark: '#A69E90', style: 'flat'
    });
    drawGamcheonHouse(ctx, {
      x: 442, y: 472, w: 38, d: 28, h: 38,
      wallL: '#E0D3BC', wallR: '#B2A288', roofCol: '#D0C2AA', roofDark: '#AA9C84', style: 'flat', railing: true
    });
    drawGamcheonHouse(ctx, {
      x: 426, y: 508, w: 36, d: 28, h: 34,
      wallL: '#D8C9B4', wallR: '#A89882', roofCol: '#C6B8A4', roofDark: '#9E907C', style: 'flat'
    });

    // 2. Bottom-Center Foreground Commercial Shops (SW corner shop + mint cafe)
    drawGamcheonHouse(ctx, {
      x: 566, y: 626, w: 62, d: 46, h: 52,
      wallL: '#88BEA9', wallR: '#5F927F', roofCol: '#A8D0C0', roofDark: '#72A692', style: 'flat', tank: true
    });
    for (let i = 0; i < 6; i++) {
      const ax = 626 + i * 7;
      const ay = 668 - i * 2.5;
      polyFillStroke(ctx, [
        [ax, ay], [ax + 7, ay - 2.5], [ax + 11, ay + 6], [ax + 4, ay + 8.5]
      ], (i % 2 === 0) ? PAL.yellow : '#F0ECE2', PAL.ink, 1);
    }

    // Darkened SW tan foreground shop with rooftop AC units, parapet shadow, Korean micro-signboard & awning
    drawGamcheonHouse(ctx, {
      x: 482, y: 622, w: 72, d: 56, h: 68,
      wallL: '#8A7C66', wallR: '#C4B395', roofCol: '#B6A588', roofDark: '#706452', style: 'flat'
    });
    // Rooftop staircase bulkhead & AC condensers with fan grilles
    fillRectStroke(ctx, 512, 619, 24, 17, '#A89A82', PAL.ink);
    ctx.fillStyle = '#706452';
    ctx.fillRect(528, 620, 7, 15);
    fillRectStroke(ctx, 542, 628, 15, 11, '#B8C0C4', PAL.ink);
    ctx.fillStyle = '#4B555E';
    ctx.fillRect(545, 631, 4, 5);
    ctx.fillRect(551, 631, 4, 5);

    // Korean micro-signboard on right facade
    polyFillStroke(ctx, [
      [562, 666], [608, 648], [608, 662], [562, 680]
    ], '#F2EEE4', PAL.ink, 1);
    strokePolyline(ctx, [[566, 670], [603, 655]], PAL.blue, 3.5);
    strokePolyline(ctx, [[568, 675], [596, 664]], PAL.red, 1.5);
    // Red-and-white striped awning with cast shadow
    ctx.fillStyle = 'rgba(38, 34, 30, 0.30)';
    du.fillPoly(ctx, [[562, 686], [610, 668], [614, 674], [566, 692]]);
    for (let i = 0; i < 6; i++) {
      const ax = 562 + i * 8;
      const ay = 682 - i * 3;
      polyFillStroke(ctx, [
        [ax, ay], [ax + 8, ay - 3], [ax + 12, ay + 6], [ax + 4, ay + 9]
      ], (i % 2 === 0) ? PAL.red : '#EFECE4', PAL.ink, 1);
    }

    // Foreground dark blue-gray Korean tiled roof peeking at bottom-center
    polyFillStroke(ctx, [
      [694, 720], [744, 672], [868, 720]
    ], '#4A6680', PAL.inkCool, 1);
    polyFillStroke(ctx, [
      [744, 672], [868, 720], [826, 720], [744, 684]
    ], '#334A60', PAL.inkCool, 1);
    ctx.strokeStyle = '#6A86A0';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(744 + i * 14, 674 + i * 5);
      ctx.lineTo(712 + i * 14, 720);
      ctx.stroke();
    }
    strokePolyline(ctx, [[742, 672], [868, 720]], '#8CA6BE', 2.5);

    // 3. SE Corner Building — sunlit harbor-facing left wall (#C8D3DA), shaded right wall (#7D92A0),
    // recessed multi-pane window frames, rooftop parapet shadow, AC unit & flush red awning
    ctx.fillStyle = 'rgba(46, 44, 40, 0.30)';
    du.fillPoly(ctx, [[1152, 634], [1170, 628], [1234, 672], [1210, 688]]);

    polyFillStroke(ctx, [
      [1170, 520], [1234, 558], [1234, 672], [1170, 628]
    ], '#C8D3DA', PAL.inkCool, 1);
    polyFillStroke(ctx, [
      [1234, 558], [1280, 536], [1280, 650], [1234, 672]
    ], '#7D92A0', PAL.inkCool, 1);

    for (let f = 1; f <= 2; f++) {
      const fy = 520 + f * 34;
      strokePolyline(ctx, [[1170, fy], [1234, fy + 38]], '#95A5B0', 1.2);
      strokePolyline(ctx, [[1234, fy + 38], [1280, fy + 16]], '#5E727F', 1.2);
    }

    // Rooftop parapet with interior cast shadow, roof garden & AC unit
    polyFillStroke(ctx, [
      [1170, 520], [1222, 496], [1280, 522], [1234, 558]
    ], '#D4DDE2', PAL.inkCool, 1);
    polyFillStroke(ctx, [
      [1184, 520], [1224, 502], [1274, 524], [1234, 548]
    ], '#466D3E', PAL.inkCool, 1);
    ctx.fillStyle = '#5E8A4C';
    du.fillPoly(ctx, [[1196, 520], [1224, 507], [1254, 520], [1230, 534]]);
    strokePolyline(ctx, [[1184, 520], [1224, 502], [1274, 524]], 'rgba(30, 40, 32, 0.45)', 2);
    polyFillStroke(ctx, [[1214, 518], [1226, 512], [1238, 518], [1226, 524]], '#7D9FB0', PAL.inkCool, 1);
    fillRectStroke(ctx, 1244, 516, 12, 8, '#B8C2C8', PAL.inkCool);

    // Recessed multi-pane window frames with mullions on upper two floors
    for (let floor = 0; floor < 2; floor++) {
      const fy = 532 + floor * 32;
      for (let w = 0; w < 3; w++) {
        const wx = 1177 + w * 18;
        const wy = fy + w * 10.5;
        // Recessed frame shadow
        polyFillStroke(ctx, [
          [wx - 1, wy - 1], [wx + 15, wy + 8], [wx + 15, wy + 23], [wx - 1, wy + 14]
        ], '#8A9AA6', PAL.inkCool, 0.8);
        polyFillStroke(ctx, [
          [wx, wy], [wx + 14, wy + 8], [wx + 14, wy + 22], [wx, wy + 14]
        ], '#465D6B', PAL.inkCool, 1);
        ctx.fillStyle = '#7395AA';
        du.fillPoly(ctx, [[wx + 2, wy + 2], [wx + 7, wy + 5], [wx + 7, wy + 15], [wx + 2, wy + 12]]);
        strokePolyline(ctx, [[wx + 7, wy + 4], [wx + 7, wy + 18]], '#2E414E', 1);
        strokePolyline(ctx, [[wx, wy + 7], [wx + 14, wy + 15]], '#2E414E', 0.8);
      }
      polyFillStroke(ctx, [
        [1242, fy + 36], [1276, fy + 19], [1276, fy + 33], [1242, fy + 50]
      ], '#3B515E', PAL.inkCool, 1);
      strokePolyline(ctx, [[1259, fy + 27], [1259, fy + 41]], '#243540', 1);
    }
    polyFillStroke(ctx, [
      [1242, 632], [1276, 615], [1276, 629], [1242, 646]
    ], '#3B515E', PAL.inkCool, 1);

    // Dark glass storefront entrance doors flush on ground floor
    polyFillStroke(ctx, [
      [1174, 606], [1222, 635], [1222, 662], [1174, 632]
    ], '#525D64', PAL.inkCool, 1);
    strokePolyline(ctx, [[1190, 616], [1190, 642]], '#7A8E9C', 1);
    strokePolyline(ctx, [[1206, 626], [1206, 652]], '#7A8E9C', 1);

    // Red storefront awning anchored FLUSH against left wall directly above doors
    ctx.fillStyle = 'rgba(36, 40, 44, 0.35)';
    du.fillPoly(ctx, [[1170, 605], [1224, 638], [1224, 643], [1170, 610]]);
    polyFillStroke(ctx, [
      [1170, 597], [1224, 630], [1217, 637], [1163, 604]
    ], '#C95248', PAL.ink, 1);
    polyFillStroke(ctx, [
      [1163, 604], [1217, 637], [1217, 641], [1163, 608]
    ], '#9C3B32', PAL.ink, 1);
    strokePolyline(ctx, [[1170, 597], [1224, 630]], '#E67A70', 1);

    // Warm stone entrance steps
    polyFillStroke(ctx, [
      [1138, 644], [1206, 686], [1190, 698], [1130, 658]
    ], '#A68768', PAL.ink, 1);

    // Dense 4-tone foreground trees & foliage canopy covering [1125..1280, 635..720]
    const seFoliage = [
      [1264, 648, 26, 'broad'], [1234, 666, 26, 'broad'], [1202, 684, 24, 'broad'],
      [1270, 692, 24, 'pine'],  [1238, 706, 24, 'broad'], [1176, 706, 22, 'broad'],
      [1146, 712, 18, 'broad'], [1210, 716, 22, 'pine']
    ];
    for (let i = 0; i < seFoliage.length; i++) {
      const f = seFoliage[i];
      drawOrganicTree(ctx, du, f[0], f[1], f[2], f[3], 950 + i * 7, true);
    }
  }

  function drawPiersAndLighthouses(ctx, du) {
    // Helper for mooring bollards & coiled ropes on pier decks
    function drawPierFixture(fx, fy, withRope) {
      if (withRope) {
        ctx.fillStyle = '#8A6E46';
        du.fillPixelEllipse(ctx, fx + 7, fy + 2, 5, 3);
        ctx.fillStyle = '#C8A878';
        du.fillPixelEllipse(ctx, fx + 7, fy + 1, 4, 2);
        ctx.fillStyle = '#6E4D32';
        ctx.fillRect(fx + 6, fy + 1, 2, 1);
      }
      fillRectStroke(ctx, fx - 2, fy - 4, 4, 5, '#46505A', PAL.ink);
      ctx.fillStyle = '#7E8A96';
      ctx.fillRect(fx - 3, fy - 5, 6, 2);
    }

    // 1. Upper Wooden Harbor Pier with underside cross-beams, plank seams, bollards & coiled ropes
    ctx.fillStyle = '#26697F';
    du.fillPoly(ctx, [[742, 474], [844, 496], [826, 510], [728, 486]]);
    const uPilings = [[754, 476], [782, 484], [810, 492], [836, 498], [822, 506]];
    for (let i = 0; i < uPilings.length; i++) {
      fillRectStroke(ctx, uPilings[i][0], uPilings[i][1], 5, 13, PAL.pierDark, PAL.ink);
    }
    // Horizontal structural cross-beam linking pilings
    strokePolyline(ctx, [[754, 481], [836, 502]], '#4E3522', 2.5);

    polyFillStroke(ctx, [
      [744, 464], [766, 456], [844, 484], [822, 494]
    ], PAL.pierLit, PAL.ink, 1);
    polyFillStroke(ctx, [
      [744, 464], [822, 494], [822, 500], [744, 470]
    ], PAL.pierDark, PAL.ink, 1);
    polyFillStroke(ctx, [
      [822, 494], [844, 484], [844, 490], [822, 500]
    ], PAL.pierMid, PAL.ink, 1);
    ctx.strokeStyle = PAL.pierDark;
    ctx.lineWidth = 1;
    for (let i = 1; i <= 11; i++) {
      const t = i / 12;
      const x1 = 744 + t * 78;
      const y1 = 464 + t * 30;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + 22, y1 - 10);
      ctx.stroke();
    }
    drawPierFixture(772, 470, true);
    drawPierFixture(818, 486, false);

    // 2. Lower Wooden Harbor Pier with cross-beams, plank seams, bollards & coiled ropes
    ctx.fillStyle = '#24647A';
    du.fillPoly(ctx, [[896, 616], [1002, 566], [1036, 582], [932, 636]]);
    const lPilings = [[914, 624], [944, 610], [974, 594], [1004, 580], [1028, 576]];
    for (let i = 0; i < lPilings.length; i++) {
      fillRectStroke(ctx, lPilings[i][0], lPilings[i][1], 6, 15, PAL.pierDark, PAL.ink);
    }
    strokePolyline(ctx, [[916, 629], [1028, 582]], '#4E3522', 2.5);

    polyFillStroke(ctx, [
      [896, 608], [998, 558], [1034, 574], [934, 626]
    ], PAL.pierLit, PAL.ink, 1);
    polyFillStroke(ctx, [
      [934, 626], [1034, 574], [1034, 581], [934, 633]
    ], PAL.pierDark, PAL.ink, 1);
    ctx.strokeStyle = PAL.pierDark;
    for (let i = 1; i <= 13; i++) {
      const t = i / 14;
      const x1 = 896 + t * 102;
      const y1 = 608 - t * 50;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + 36, y1 + 16);
      ctx.stroke();
    }
    drawPierFixture(930, 612, true);
    drawPierFixture(986, 578, true);
    drawPierFixture(1018, 574, false);

    // 3. Two Grounded Red-and-White Lighthouses
    function drawLighthouse(cx, baseY, h, baseW) {
      const topW = Math.max(5, Math.round(baseW * 0.56));
      const topY = baseY - h;
      ctx.fillStyle = 'rgba(54, 48, 42, 0.25)';
      du.fillPixelEllipse(ctx, cx + 4, baseY + 1, Math.round(baseW * 0.85), 4);
      fillRectStroke(ctx, cx - baseW / 2 - 3, baseY - 5, baseW + 6, 7, '#CFC8BC', PAL.ink);
      const bands = 4;
      for (let i = 0; i < bands; i++) {
        const t0 = i / bands;
        const t1 = (i + 1) / bands;
        const y0 = baseY - 5 - t0 * (h - 14);
        const y1 = baseY - 5 - t1 * (h - 14);
        const w0 = (baseW + (topW - baseW) * t0) / 2;
        const w1 = (baseW + (topW - baseW) * t1) / 2;
        const col = (i % 2 === 0) ? PAL.white : PAL.red;
        polyFillStroke(ctx, [
          [cx - w0, y0], [cx + w0, y0], [cx + w1, y1], [cx - w1, y1]
        ], col, PAL.ink, 1);
      }
      const galY = topY + 9;
      fillRectStroke(ctx, cx - topW / 2 - 3, galY, topW + 6, 3, PAL.red, PAL.ink);
      fillRectStroke(ctx, cx - topW / 2 + 1, galY - 6, topW - 2, 6, '#E6F5FA', PAL.ink);
      ctx.fillStyle = '#FFF5B8';
      ctx.fillRect(cx - 2, galY - 5, 4, 4);
      polyFillStroke(ctx, [
        [cx - topW / 2 - 1, galY - 6], [cx, galY - 12], [cx + topW / 2 + 1, galY - 6]
      ], PAL.red, PAL.ink, 1);
    }

    drawLighthouse(774, 420, 52, 16);
    drawLighthouse(1000, 400, 26, 10);
  }

  // ==========================================================================
  // PASS 3 — JAGALCHI TENTS, STREET FOOD, BEACH DETAILS, BUNTING, LAMPS & FLOWERS
  // ==========================================================================

  function drawMarketTent(ctx, x, y, w, d, h, topLit, topDark, isBlueSeafood, peakH) {
    const dxL = w;
    const dyL = Math.round(w * 0.42);
    const dxR = d;
    const dyR = -Math.round(d * 0.36);

    const c0 = [x, y];
    const c1 = [x + dxL, y + dyL];
    const c2 = [x + dxL + dxR, y + dyL + dyR];
    const c3 = [x + dxR, y + dyR];
    const apex = [Math.round((c0[0] + c2[0]) / 2), Math.round((c0[1] + c2[1]) / 2) - (peakH || 15)];

    ctx.fillStyle = 'rgba(48, 42, 36, 0.28)';
    ctx.beginPath();
    ctx.moveTo(c0[0] - 2, c0[1] + h);
    ctx.lineTo(c1[0] + 4, c1[1] + h + 4);
    ctx.lineTo(c2[0] + 6, c2[1] + h + 2);
    ctx.lineTo(c3[0], c3[1] + h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isBlueSeafood ? '#254E66' : '#2B333C';
    ctx.fillRect(c0[0] + 4, c0[1] + 5, Math.max(8, dxL + dxR - 10), h - 4);
    strokePolyline(ctx, [c0, [c0[0], c0[1] + h]], PAL.ink, 1.5);
    strokePolyline(ctx, [c1, [c1[0], c1[1] + h]], PAL.ink, 1.5);
    strokePolyline(ctx, [c2, [c2[0], c2[1] + h]], PAL.ink, 1.5);

    // Display counter
    polyFillStroke(ctx, [
      [c0[0] + 3, c0[1] + h - 9], [c1[0] - 2, c1[1] + h - 9],
      [c1[0] - 2, c1[1] + h], [c0[0] + 3, c0[1] + h]
    ], isBlueSeafood ? '#B08C68' : '#C09466', PAL.ink, 1);

    if (isBlueSeafood) {
      // Crushed ice bed, fish trays, red bucket & stacked blue crates
      polyFillStroke(ctx, [
        [c0[0] + 5, c0[1] + h - 13], [c1[0] - 3, c1[1] + h - 13],
        [c1[0] + 6, c1[1] + h - 17], [c0[0] + 14, c0[1] + h - 17]
      ], '#CBE6EE', PAL.inkSoft, 1);
      for (let f = 0; f < 5; f++) {
        ctx.fillStyle = (f % 2 === 0) ? '#4C8299' : '#E07A5F';
        ctx.fillRect(c0[0] + 8 + f * 6, c0[1] + h - 15 + Math.round(f * 2.2), 4, 2);
      }
      // Red plastic seafood bucket + blue crates
      fillRectStroke(ctx, c0[0] + 2, c0[1] + h - 5, 11, 7, '#3A7CA5', PAL.ink);
      fillRectStroke(ctx, c0[0] + 14, c0[1] + h, 10, 6, '#4C92BD', PAL.ink);
      fillRectStroke(ctx, c0[0] + 26, c0[1] + h + 3, 6, 6, '#C94A3C', PAL.ink);
      // Hanging white price placard under canopy
      fillRectStroke(ctx, Math.round((c0[0] + c1[0]) / 2) - 4, Math.round((c0[1] + c1[1]) / 2) + 2, 10, 5, '#F5F4EE', PAL.ink);
    } else {
      ctx.fillStyle = '#E8C47A';
      ctx.fillRect(c0[0] + 8, c0[1] + h - 12, 12, 4);
      ctx.fillStyle = '#E07A5F';
      ctx.fillRect(c0[0] + 16, c0[1] + h - 10, 8, 4);
    }

    // Tall pitched 4-facet canopy roof
    polyFillStroke(ctx, [c0, c3, apex], topLit, PAL.ink, 1);
    polyFillStroke(ctx, [c3, c2, apex], topDark, PAL.ink, 1);
    polyFillStroke(ctx, [c0, c1, apex], topLit, PAL.ink, 1);
    polyFillStroke(ctx, [c1, c2, apex], topDark, PAL.ink, 1);

    // Sunlit tent fabric ridge highlights
    strokePolyline(ctx, [c0, apex, c2], isBlueSeafood ? '#86D0E6' : 'rgba(255,255,255,0.45)', 1.1);

    // Scalloped canopy valance skirt
    ctx.fillStyle = topDark;
    for (let s = 0; s < 5; s++) {
      const u = (s + 0.5) / 5;
      const sx = Math.round(c0[0] + dxL * u);
      const sy = Math.round(c0[1] + dyL * u);
      ctx.fillRect(sx - 3, sy, 6, 3);
    }
    strokePolyline(ctx, [c0, c1, c2], PAL.ink, 1);
  }

  function drawJagalchiMarketAndStalls(ctx) {
    drawMarketTent(ctx, 688, 424, 34, 28, 22, '#EA6C4E', '#C24D33', false, 16);
    drawMarketTent(ctx, 646, 442, 32, 26, 22, '#F4CA58', '#D0A232', false, 16);
    drawMarketTent(ctx, 612, 456, 32, 26, 22, '#5590CC', '#376BA3', false, 16);
    drawMarketTent(ctx, 578, 468, 34, 26, 22, '#ED9250', '#C46C30', false, 16);

    const blueStalls = [
      [592, 518], [634, 536], [676, 554], [718, 572]
    ];
    for (let i = 0; i < blueStalls.length; i++) {
      drawMarketTent(ctx, blueStalls[i][0], blueStalls[i][1], 42, 32, 30, '#52A6C4', '#398BA7', true, 25);
    }
    fillRectStroke(ctx, 616, 590, 14, 9, '#3A7CA5', PAL.ink);
    fillRectStroke(ctx, 626, 594, 14, 9, '#5293BC', PAL.ink);
    fillRectStroke(ctx, 620, 584, 12, 8, '#6AAAD2', PAL.ink);

    // Detailed Street-Food Carts with pots, griddles, condiment bottles & shaded red stools
    function drawStreetFoodCart(cx, cy) {
      ctx.fillStyle = 'rgba(46, 40, 36, 0.28)';
      ctx.fillRect(cx - 2, cy + 20, 62, 12);

      polyFillStroke(ctx, [
        [cx, cy + 2], [cx + 44, cy + 18], [cx + 44, cy + 32], [cx, cy + 16]
      ], '#5B534B', PAL.ink, 1);
      polyFillStroke(ctx, [
        [cx + 44, cy + 18], [cx + 58, cy + 10], [cx + 58, cy + 24], [cx + 44, cy + 32]
      ], '#443E38', PAL.ink, 1);
      strokePolyline(ctx, [[cx + 2, cy + 10], [cx + 42, cy + 24]], '#7A7066', 1);

      polyFillStroke(ctx, [
        [cx, cy], [cx + 44, cy + 16], [cx + 58, cy + 8], [cx + 14, cy - 8]
      ], '#C8D2D8', PAL.ink, 1);

      // Pots, spicy red griddle & eomuk broth
      fillRectStroke(ctx, cx + 10, cy - 6, 12, 8, '#D8E2E8', PAL.inkCool);
      ctx.fillStyle = '#D9563B';
      ctx.fillRect(cx + 12, cy - 4, 8, 4);
      fillRectStroke(ctx, cx + 26, cy, 13, 8, '#C8D2D8', PAL.inkCool);
      ctx.fillStyle = '#E8B854';
      ctx.fillRect(cx + 28, cy + 2, 9, 4);
      fillRectStroke(ctx, cx + 41, cy + 3, 10, 7, '#B0BCC4', PAL.inkCool);

      // Tiny red & yellow condiment bottles on cart corner
      ctx.fillStyle = '#D9483B';
      ctx.fillRect(cx + 4, cy - 3, 2, 4);
      ctx.fillStyle = '#F2CA4E';
      ctx.fillRect(cx + 7, cy - 2, 2, 4);

      // Rising white steam puffs
      ctx.fillStyle = 'rgba(255, 255, 255, 0.80)';
      ctx.fillRect(cx + 15, cy - 11, 3, 2);
      ctx.fillRect(cx + 17, cy - 15, 2, 2);
      ctx.fillRect(cx + 32, cy - 5, 3, 2);
      ctx.fillRect(cx + 34, cy - 9, 2, 2);

      // Red plastic stools with cast ground shadows
      for (let s = 0; s < 3; s++) {
        const sx = cx + 4 + s * 15;
        const sy = cy + 22 + s * 5;
        ctx.fillStyle = 'rgba(40, 34, 30, 0.28)';
        ctx.fillRect(sx + 2, sy + 7, 8, 2);
        fillRectStroke(ctx, sx, sy, 8, 8, '#C44D3E', PAL.ink);
        ctx.fillStyle = '#E57464';
        ctx.fillRect(sx + 1, sy + 1, 6, 2);
      }
    }
    drawStreetFoodCart(792, 634);
    drawStreetFoodCart(854, 648);

    function drawStripedStall(sx, sy, stripeCol) {
      ctx.fillStyle = 'rgba(48, 42, 36, 0.26)';
      ctx.fillRect(sx + 2, sy + 36, 48, 8);
      fillRectStroke(ctx, sx + 4, sy + 20, 44, 18, '#7A5E46', PAL.ink);
      fillRectStroke(ctx, sx + 8, sy + 15, 36, 6, '#DCE4E8', PAL.ink);
      ctx.fillStyle = '#D9563B';
      ctx.fillRect(sx + 12, sy + 16, 10, 4);
      ctx.fillStyle = '#E8B854';
      ctx.fillRect(sx + 26, sy + 16, 12, 4);
      strokePolyline(ctx, [[sx + 4, sy + 8], [sx + 4, sy + 38]], PAL.ink, 1.5);
      strokePolyline(ctx, [[sx + 48, sy + 2], [sx + 48, sy + 32]], PAL.ink, 1.5);
      for (let i = 0; i < 6; i++) {
        const ax = sx + i * 8;
        const ay = sy + 6 - i * 1.2;
        polyFillStroke(ctx, [
          [ax, ay], [ax + 8, ay - 1.2], [ax + 12, ay + 10], [ax + 4, ay + 11.2]
        ], (i % 2 === 0) ? stripeCol : '#F4F0E6', PAL.ink, 1);
      }
      for (let s = 0; s < 3; s++) {
        fillRectStroke(ctx, sx + 10 + s * 14, sy + 40 - s * 2, 7, 7, '#C44D3E', PAL.ink);
      }
    }
    drawStripedStall(1006, 610, PAL.orange);
    drawStripedStall(1058, 594, PAL.red);

    fillRectStroke(ctx, 938, 662, 4, 24, '#8D6442', PAL.ink);
    polyFillStroke(ctx, [[928, 666], [946, 662], [950, 666], [946, 670], [928, 672]], '#D8B47C', PAL.ink, 1);
  }

  function drawHaeundaeBeachDetails(ctx, du) {
    // Multi-panel striped beach umbrellas + sun loungers + ground drop shadows
    const umbrellaColors = [
      ['#E55644', '#F8F6F0', '#B83C2E'],
      ['#F2CA4E', '#FFF6D4', '#CC9628'],
      ['#4688C8', '#F8F6F0', '#2E6298'],
      ['#EB7E9A', '#F8F6F0', '#C05470'],
      ['#54B082', '#F8F6F0', '#38845E'],
      ['#E8644C', '#F8E6CC', '#B84632']
    ];
    const umbrellas = [
      [962, 232], [992, 240], [1018, 250], [1048, 260], [1072, 268],
      [1014, 270], [1040, 278], [1068, 286], [1096, 294], [1124, 298],
      [1054, 298], [1082, 306], [1110, 314], [1138, 322], [1162, 328],
      [1078, 324], [1106, 334], [1134, 342], [1160, 348], [1092, 348],
      [1120, 356], [1148, 362], [1172, 368], [1072, 372], [1102, 378],
      [1132, 384], [1158, 388], [1086, 396]
    ];

    for (let i = 0; i < umbrellas.length; i++) {
      const ux = umbrellas[i][0];
      const uy = umbrellas[i][1];
      const cols = umbrellaColors[i % umbrellaColors.length];
      // Ground drop shadow
      ctx.fillStyle = '#BFA072';
      du.fillPixelEllipse(ctx, ux + 3, uy + 5, 7, 3);
      // Sun lounger / beach towel beside umbrella
      ctx.fillStyle = '#F2EFE6';
      ctx.fillRect(ux - 8, uy + 5, 9, 3);
      ctx.fillStyle = (i % 3 === 0) ? '#78B8E0' : ((i % 3 === 1) ? '#F094A8' : '#F2D472');
      ctx.fillRect(ux - 7, uy + 5, 7, 2);
      // Umbrella pole
      ctx.fillStyle = PAL.inkSoft;
      ctx.fillRect(ux, uy, 1, 6);
      // 3-panel striped canopy dome (left lit, center stripe, right shade)
      polyFillStroke(ctx, [
        [ux - 7, uy + 1], [ux - 4, uy - 4], [ux + 4, uy - 4], [ux + 7, uy + 1]
      ], cols[0], PAL.ink, 1);
      ctx.fillStyle = cols[2];
      ctx.fillRect(ux + 2, uy - 3, 4, 3);
      ctx.fillStyle = cols[1];
      ctx.fillRect(ux - 2, uy - 3, 4, 3);
    }

    const beachgoers = [
      [1045, 316, '#E05A47'], [1064, 348, '#4688C8'], [1082, 362, '#F2C54E'],
      [1116, 346, '#E87E9A'], [1088, 392, '#4A7EC4'], [1036, 266, '#52A87A'],
      [1102, 282, '#E06848'], [1142, 336, '#487CB6']
    ];
    for (let i = 0; i < beachgoers.length; i++) {
      const bg = beachgoers[i];
      ctx.fillStyle = '#C2A478';
      ctx.fillRect(bg[0] - 1, bg[1] + 5, 4, 1);
      ctx.fillStyle = '#F2CBA8';
      ctx.fillRect(bg[0], bg[1], 2, 2);
      ctx.fillStyle = bg[2];
      ctx.fillRect(bg[0], bg[1] + 2, 2, 3);
    }
    const swimmers = [
      [942, 266, '#E8684C'], [976, 294, '#F2CA4E'], [1012, 326, '#E87E9A'],
      [1018, 354, '#4A88C8'], [986, 344, '#54B082'], [960, 278, '#F2A04E']
    ];
    for (let i = 0; i < swimmers.length; i++) {
      const sw = swimmers[i];
      ctx.fillStyle = PAL.foam;
      ctx.fillRect(sw[0] - 4, sw[1] + 2, 9, 2);
      ctx.fillStyle = sw[2];
      ctx.fillRect(sw[0] - 3, sw[1] + 1, 7, 2);
      ctx.fillStyle = '#F2CBA8';
      ctx.fillRect(sw[0], sw[1] - 1, 2, 2);
    }

    polyFillStroke(ctx, [
      [1144, 302], [1164, 314], [1174, 306], [1154, 294]
    ], '#EFEAE0', PAL.ink, 1);
    fillRectStroke(ctx, 1146, 306, 16, 12, '#C4A88A', PAL.ink);

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(1218, 392, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#EFE8D6';
    ctx.fill();
    ctx.stroke();
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      const sx = 1218 + Math.cos(ang) * 12;
      const sy = 392 + Math.sin(ang) * 12;
      strokePolyline(ctx, [[1218, 392], [sx, sy]], '#9A7E64', 1);
      ctx.fillStyle = (a % 2 === 0) ? PAL.red : PAL.yellow;
      ctx.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, 3, 3);
    }
    strokePolyline(ctx, [[1210, 404], [1206, 415]], PAL.ink, 1.5);
    strokePolyline(ctx, [[1226, 404], [1230, 415]], PAL.ink, 1.5);
  }

  function drawBuntingLampsAndFlowerbeds(ctx, du) {
    function drawBunting(x0, y0, x1, y1, sag) {
      const flagColors = [PAL.red, PAL.yellow, PAL.blue, '#58B068', PAL.orange];
      const steps = 14;
      const ropePts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const rx = x0 + (x1 - x0) * t;
        const ry = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t);
        ropePts.push([rx, ry]);
      }
      strokePolyline(ctx, ropePts, PAL.inkSoft, 1);
      for (let i = 1; i < steps; i++) {
        const p1 = ropePts[i];
        const p2 = ropePts[i + 1];
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2 + 7;
        polyFillStroke(ctx, [p1, p2, [mx, my]], flagColors[i % flagColors.length], PAL.ink, 0.8);
      }
    }

    fillRectStroke(ctx, 692, 366, 3, 34, '#4B5560', PAL.ink);
    fillRectStroke(ctx, 818, 386, 3, 34, '#4B5560', PAL.ink);
    drawBunting(694, 372, 768, 376, 8);
    drawBunting(782, 382, 818, 392, 6);
    drawBunting(1002, 588, 1094, 566, 9);
    drawBunting(1096, 566, 1168, 558, 6);

    function drawLamp(lx, ly, h) {
      ctx.fillStyle = '#3C4752';
      ctx.fillRect(lx - 1, ly - h, 3, h);
      ctx.fillRect(lx - 3, ly - 3, 7, 3);
      strokePolyline(ctx, [[lx, ly - h], [lx + 8, ly - h - 4]], '#3C4752', 2);
      fillRectStroke(ctx, lx + 6, ly - h - 4, 5, 5, '#FFF4BA', PAL.ink);
    }
    drawLamp(690, 668, 50);
    drawLamp(995, 622, 40);
    drawLamp(1096, 594, 38);
    drawLamp(1168, 580, 32);

    // 4-tone layered organic overflowing flowerbeds
    function drawOrganicFlowerbed(cx, cy, rx, ry, seed) {
      const rng = makeRng(seed);
      for (let i = 0; i < 14; i++) {
        const ang = (i / 14) * Math.PI * 2;
        const sx = Math.round(cx + Math.cos(ang) * (rx + 2));
        const sy = Math.round(cy + Math.sin(ang) * (ry + 2));
        fillRectStroke(ctx, sx - 5, sy - 3, 10, 6, '#ADA292', PAL.inkSoft);
      }
      for (let i = 0; i < 28; i++) {
        const bx = Math.round(cx + (rng() - 0.5) * rx * 1.9);
        const by = Math.round(cy + (rng() - 0.5) * ry * 1.7);
        const brx = Math.round(7 + rng() * 9);
        const bry = Math.round(4 + rng() * 6);
        ctx.fillStyle = '#243C22';
        du.fillPixelEllipse(ctx, bx + 1, by + 2, brx + 1, bry + 1);
        ctx.fillStyle = (i % 3 === 0) ? '#345B30' : ((i % 3 === 1) ? '#4F8245' : '#6AA056');
        du.fillPixelEllipse(ctx, bx, by, brx, bry);
        ctx.fillStyle = '#8BC06A';
        ctx.fillRect(bx - 2, by - 2, 3, 1);
      }
      const petals = ['#E86F51', '#F4C95D', '#E78FB3', '#FFFFFF', '#F29448', '#D94E41'];
      for (let i = 0; i < 64; i++) {
        const fx = Math.round(cx + (rng() - 0.5) * rx * 1.9);
        const fy = Math.round(cy + (rng() - 0.5) * ry * 1.6);
        ctx.fillStyle = petals[i % petals.length];
        ctx.fillRect(fx, fy, 3, 2);
        ctx.fillRect(fx + 1, fy - 1, 2, 2);
      }
    }

    drawOrganicFlowerbed(886, 704, 54, 19, 9911);
    drawOrganicFlowerbed(1112, 698, 56, 22, 9927);
  }

  // ==========================================================================
  // REGISTER BUSAN 3-PASS BACKDROP WITH SCENE COMPOSER
  // ==========================================================================
  PixelCity.SceneComposer.defineBackdrop('busan', function (composer, cfg, kits) {
    const du = kits.DrawUtils;

    composer.pass(1, 'layout-and-masks', function (ctx, mask) {
      drawSkyAndClouds(ctx, du);
      drawOcean(ctx, du);
      drawDistantHillsAndOryukdo(ctx, du);
      drawDongbaekseomAndHaeundaeBeach(ctx, du);
      drawGreenHills(ctx, du);
      drawRoadsQuayAndRailway(ctx, du);

      if (mask && typeof mask.addPoly === 'function') {
        mask.addPoly('water', [
          [0, 140], [1280, 140], [1280, 485], [1072, 566],
          [928, 636], [662, 514], [838, 426], [750, 398],
          [696, 392], [568, 324], [408, 378], [238, 288], [0, 184]
        ]);
        mask.addPoly('plaza', [
          [540, 410], [838, 426], [776, 456], [662, 514],
          [798, 586], [928, 636], [1175, 526], [1280, 560],
          [1280, 720], [520, 720]
        ]);
      }
    });

    composer.pass(2, 'structures-and-foliage', function (ctx) {
      drawHaeundaeSkylineAndViaduct(ctx, du);
      drawGwanganBridge(ctx, du);
      drawYongdusanPark(ctx, du);
      drawGamcheonVillage(ctx, du);
      drawKtxRearColumnsAndForegroundTrees(ctx, du);
      drawCommercialShopsAndModernBuilding(ctx, du);
      drawPiersAndLighthouses(ctx, du);
    });

    composer.pass(3, 'micro-details-and-fixtures', function (ctx) {
      drawJagalchiMarketAndStalls(ctx);
      drawHaeundaeBeachDetails(ctx, du);
      drawBuntingLampsAndFlowerbeds(ctx, du);
    });
  });
})(window);
