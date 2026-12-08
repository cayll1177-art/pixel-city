(function () {
  'use strict';

  var root = typeof window !== 'undefined' ? window : globalThis;
  var PixelCity = (root.PixelCity = root.PixelCity || {});
  PixelCity.Worlds = PixelCity.Worlds || {};
  var world = (PixelCity.Worlds.napoli = PixelCity.Worlds.napoli || {});

  // ---------------------------------------------------------------------------
  // Exact Shared 1280x720 Closed-Loop Track Table (DEFAULT_RALLY_TRACK)
  // [x, y, surface, roadWidth, zoneName, paceNote, specialFlag]
  // ---------------------------------------------------------------------------
  var DEFAULT_RALLY_TRACK = [
    [ 530, 592, 'tarmac',      17, 'RACING SERVICE PARK',     'FLYING FINISH / 6 STRAIGHT',   'FINISH'],
    [ 605, 592, 'tarmac',      17, 'START PODIUM GATE',    '3-2-1 GO! FLAT PADDOCK 170',   'START'],
    [ 695, 592, 'tarmac',      17, 'SERVICE PADDOCK',      '6 RIGHT FAST KEEP CENTER',     ''],
    [ 780, 592, 'tarmac',      16, 'AUTOSTRADA RAMP',      '5 RIGHT ONTO SEA VIADUCT',     ''],
    [ 860, 618, 'tarmac',      16, 'AUTOSTRADA A3 WEST',   '6 LEFT FAST OVER VIADUCT',     ''],
    [ 970, 628, 'tarmac',      16, 'COASTAL VIADUCT',      'FLAT SEAFRONT STRAIGHT 210',   ''],
    [1052, 608, 'tarmac',      16, 'AUTOSTRADA A3 EAST',   '4 LEFT LONG APEX KERBS',       ''],
    [1106, 566, 'tarmac',      16, 'QUARRY JUNCTION',      '3 LEFT BRAKE FOR GRAVEL',      ''],
    [1128, 514, 'gravel',      15, 'CAVA ROSSA ENTRY',     '2 LEFT INTO RED QUARRY',       ''],
    [1122, 486, 'dirt',        15, 'CAVA ROSSA LOWER',     '3 LEFT RED CLAY BENCH',        ''],
    [1050, 472, 'dirt',        15, 'RED TUFF TERRACE',     '1 RIGHT HAIRPIN STONE BLOCKS', 'HAIRPIN'],
    [1032, 428, 'gravel',      15, 'QUARRY HAUL RAMP',     '2 RIGHT CLIMB DUSTY',          ''],
    [1190, 400, 'dirt',        15, 'EXCAVATOR BENCH',      '1 LEFT HAIRPIN DERRICK',       'HAIRPIN'],
    [1208, 350, 'gravel',      15, 'QUARRY UPPER RIM',     '3 LEFT INTO PINE FOREST',      ''],
    [1125, 312, 'gravel',      14, 'MONTE FAITO GATE',     '2 RIGHT STEEP FOREST CLIMB',   ''],
    [1186, 272, 'gravel',      14, 'PINE SWITCHBACK',      '3 LEFT UMBRELLA PINES',        ''],
    [1154, 246, 'mud',         14, 'MUDDY HOLLOW',         '4 LEFT DEEP MUD WATERSPLASH',  'PUDDLE'],
    [1148, 212, 'gravel',      14, 'HIGH PINE RIDGE',      '2 LEFT SUMMIT CLIMB',          ''],
    [1122, 168, 'gravel',      14, 'VESUVIO OVERLOOK',     '4 LEFT PANORAMA RIDGE',        ''],
    [1094, 154, 'mud',         14, 'ALPINE SPRING MUD',    '5 LEFT SLIPPERY PUDDLES',      'PUDDLE'],
    [1060, 148, 'gravel',      14, 'RAVINE APPROACH',      '4 LEFT LINE UP BRIDGE',        ''],
    [1005, 152, 'wood_bridge', 14, 'WATERFALL BRIDGE',     'CAUTION NARROW TIMBER BRIDGE', 'BRIDGE'],
    [ 945, 159, 'gravel',      14, 'CREST APPROACH',       'KEEP MIDDLE OVER CREST!',      ''],
    [ 918, 161, 'gravel',      14, 'MONTE FAITO JUMP',     'BIG CREST JUMP 60!',           'JUMP'],
    [ 880, 169, 'gravel',      14, 'JUMP LANDING ZONE',    '4 LEFT FAST INTO TUNNEL',      ''],
    [ 838, 176, 'tunnel',      14, 'MOUNTAIN ROCK TUNNEL', 'TUNNEL 80 LIGHTS ON',          'TUNNEL'],
    [ 795, 178, 'gravel',      14, 'ROMAN VIA ENTRY',      '4 RIGHT ONTO ROMAN STONES',    ''],
    [ 735, 166, 'cobble',      14, 'TEMPLE OF APOLLO',     '4 LEFT VIA APPIA BASALT',      ''],
    [ 688, 170, 'cobble',      14, 'ACQUEDOTTO ROMANO',    'UNDER AQUEDUCT ARCHES!',       'AQUEDUCT'],
    [ 628, 198, 'cobble',      14, 'ROMAN AMPHITHEATER',   '2 LEFT SHARP PAST COLUMNS',    ''],
    [ 682, 244, 'cobble',      14, 'PORTA ANTICA GATE',    '3 RIGHT ENTER CENTRO STORICO', ''],
    [ 724, 268, 'cobble',      14, 'VIA DEI TRIBUNALI',    '2 RIGHT NARROW ALLEY!',        ''],
    [ 668, 276, 'cobble',      14, 'TORRE DELL OROLOGIO',  '3 RIGHT INTO DUOMO PIAZZA',    ''],
    [ 592, 272, 'cobble',      14, 'PIAZZA DEL DUOMO',     '4 RIGHT FOUNTAIN & CAFES',     ''],
    [ 532, 278, 'cobble',      14, 'TRATTORIA QUARTER',    '3 RIGHT UNDER BALCONIES',      ''],
    [ 492, 292, 'cobble',      14, 'VICOLO BUCATO ALLEY',  '1 RIGHT HAIRPIN LAUNDRY',      'HAIRPIN'],
    [ 474, 278, 'cobble',      14, 'CAMPANILE SQUARE',     '2 LEFT COBBLESTONE GATE',      ''],
    [ 456, 254, 'cobble',      14, 'WEST CITADEL ARCH',    '4 RIGHT INTO VINEYARDS',       ''],
    [ 418, 210, 'dirt',        14, 'CYPRESS COUNTRY LANE', '3 RIGHT STONE WALLS',          ''],
    [ 478, 160, 'gravel',      14, 'CANTINA WINERY',       '1 LEFT HAIRPIN OAK BARRELS',   'HAIRPIN'],
    [ 380, 150, 'dirt',        14, 'VIGNETO & OLIVETO',    '5 LEFT FAST SUNFLOWERS',       ''],
    [ 300, 192, 'dirt',        14, 'WINDMILL HILLTOP',     '2 LEFT LEMON ORCHARD',         ''],
    [ 338, 242, 'gravel',      14, 'MASSERIA SHEEP FARM',  '1 RIGHT ACUTE PASTURE',        'HAIRPIN'],
    [ 278, 252, 'dirt',        14, 'LIMONI TERRACE',       '3 RIGHT TO COAST CORNICE',     ''],
    [ 242, 182, 'tarmac',      14, 'AMALFI HIGH CORNICE',  '2 LEFT ONTO CLIFF TARMAC',     ''],
    [ 168, 178, 'tarmac',      14, 'POSITANO BELVEDERE',   '1 LEFT HAIRPIN SHEER CLIFF!',  'HAIRPIN'],
    [ 155, 215, 'tarmac',      14, 'CLIFF PARAPET UNO',    '2 LEFT HUG STONE GUARDRAIL',   ''],
    [ 228, 240, 'tarmac',      14, 'PASTEL VILLA TERRACE', '1 RIGHT HAIRPIN SWITCHBACK!',  'HAIRPIN'],
    [ 228, 275, 'tarmac',      14, 'BOUGAINVILLEA DROP',   '2 RIGHT INTO CLIFF TUNNEL',    ''],
    [ 162, 298, 'tunnel',      14, 'GROTTA AMALFI TUNNEL', 'CLIFF TUNNEL TO ARCH BRIDGE',  'TUNNEL'],
    [ 140, 338, 'tarmac',      14, 'FIORDO STONE BRIDGE',  '3 LEFT OVER COVE BEACH',       'BRIDGE'],
    [ 218, 370, 'tarmac',      14, 'LIMONCELLO TERRACES',  '1 RIGHT HAIRPIN VILLAS!',      'HAIRPIN'],
    [ 222, 410, 'tarmac',      14, 'LOWER CLIFF CORNICE',  '2 RIGHT SEA SPRAY DROP',       ''],
    [ 145, 438, 'tarmac',      14, 'CAPO COSTIERO',        '3 LEFT ENTER NATIONAL PARK',   ''],
    [ 115, 495, 'gravel',      14, 'PARCO NAZIONALE',      '4 LEFT ABOVE SEA ARCH',        ''],
    [ 125, 570, 'gravel',      14, 'CALA TURCHESE CAPE',   '3 LEFT SWEEP PAST FARO',       ''],
    [ 175, 618, 'tarmac',      14, 'FARO HEADLAND',        '2 LEFT LIGHTHOUSE POINT',      ''],
    [ 238, 582, 'tarmac',      15, 'PORTO WEST MOLE',      '4 RIGHT INTO FISHING HARBOR',  ''],
    [ 298, 572, 'cobble',      15, 'PESCHERIA QUAYSIDE',   '2 LEFT FISH MARKET CHICANE',   ''],
    [ 332, 525, 'tarmac',      14, 'HARBOR WAREHOUSE N',   '2 RIGHT TIGHT DOCK ALLEY',     ''],
    [ 405, 525, 'tarmac',      14, 'HARBOR WAREHOUSE E',   '2 RIGHT CRANE QUAY EXIT',      ''],
    [ 440, 580, 'tarmac',      16, 'MARINA PROMENADE',     '5 LEFT FULL THROTTLE SPRINT',  ''],
    [ 492, 592, 'tarmac',      17, 'FINISH STRAIGHT',      'FLAT OUT TO CHECKERED ARCH!',  '']
  ];

  // ---------------------------------------------------------------------------
  // Constants & Fixed Hex Palettes (Strict Zero-GC in update/render)
  // ---------------------------------------------------------------------------
  var TWO_PI = Math.PI * 2;
  var ANGLE_STEPS = 64;
  var CAR_FRAME_SIZE = 56;
  var CAR_FRAME_HALF = 28;

  // Calibrated for the 4,520px 1280x720 spline circuit:
  // ~111 px/s average -> ~40.5s per lap (strictly 38..44s), reading 65..215 KMH!
  var KMH_PER_PX_SEC = 1.26;
  var MAX_LAPS_PER_HEAT = 2;
  var STAGGER_INTERVAL_SEC = 1.15;
  var FIRST_LAUNCH_DELAY_SEC = 0.4;
  var PODIUM_HOLD_DURATION_SEC = 5.2;

  // Integer surface IDs to eliminate string comparisons in hot physics loops
  var SURF_TARMAC = 0;
  var SURF_GRAVEL = 1;
  var SURF_DIRT = 2;
  var SURF_MUD = 3;
  var SURF_WOOD = 4;
  var SURF_TUNNEL = 5;
  var SURF_COBBLE = 6;

  // Surface base grip, suspension chatter amplitude, dirt accumulation rate
  var SURF_GRIP     = new Float32Array([1.00, 0.88, 0.85, 0.74, 0.91, 0.99, 0.93]);
  var SURF_CHATTER  = new Float32Array([0.08, 0.36, 0.40, 0.30, 0.48, 0.10, 0.52]);
  var SURF_DIRT_ACC = new Float32Array([0.002, 0.026, 0.038, 0.080, 0.004, 0.001, 0.005]);

  // Fixed color lookup palette for zero-GC skid marks & surface particles
  var FX_COLORS = [
    '#1c1d21', // 0: tarmac dark tire rubber
    '#2a2726', // 1: cobble tire scuff
    '#baa88c', // 2: pale Mediterranean gravel dust
    '#d9ccb6', // 3: high bright limestone dust plume
    '#944a2c', // 4: Cava Rossa red-clay dirt rut
    '#c46c45', // 5: red-terracotta dust cloud
    '#3d2817', // 6: deep dark mud rut
    '#6b492e', // 7: flying mud clod
    '#8ec8eb', // 8: water puddle splash sheet
    '#dff4ff', // 9: fine white water spray mist
    '#dedede', // 10: tarmac tire drift smoke
    '#ff771c', // 11: anti-lag exhaust flame / spark
    '#fff3b8', // 12: white-hot turbo backfire core
    '#d9382e', // 13: podium confetti red
    '#1f8a5b', // 14: podium confetti green
    '#f2c94c', // 15: podium confetti gold
    '#3b2a1a', // 16: timber bridge tire streak
    '#00e5ff', // 17: nitro booster cyan flame
    '#ffffff'  // 18: nitro booster white-hot core
  ];

  var MUD_SPECKLE_COLS = ['#5c3b22', '#7d5233', '#a67b51', '#c7a47b'];
  var MUD_DX = new Int8Array([-10, -6, -2,  2,  6, 10, -8,  0,  8, -12, -4,  4]);
  var MUD_DY = new Int8Array([  6,  8,  6,  8,  6,  6, -6, -8, -6,   2, -6,  6]);

  var WHEEL_LX = new Float32Array([ 8.8,  8.8, -8.8, -8.8]);
  var WHEEL_LY = new Float32Array([-7.6,  7.6, -7.6,  7.6]);

  // ---------------------------------------------------------------------------
  // 5 Distinct Racing Championship Teams & Specifications (#01 - #05)
  // ---------------------------------------------------------------------------
  var CAR_SPECS = [
    {
      numStr: '01',
      teamName: 'SCUDERIA ROSSA',
      shortTeam: 'ROSSA',
      archetype: 0, // boxy wide-arch hatch
      primaryCol: '#d9382e',
      primaryHi:  '#f2574e',
      primaryLo:  '#9e2119',
      accentCol:  '#f5efe4',
      accentLo:   '#cfc5b4',
      rimCol:     '#ebe5d8',
      topPxSpeed: 196.2,
      accelRate:  123.8,
      brakeRate:  194.4, // aggressive late braking
      cornerMult: 1.02,
      offroadMult: 1.00,
      driftGain:  1.7,  // wide drift angle
      backfireChance: 0.38,
      jumpStability: 0.88,
      preferredLane: -1.6
    },
    {
      numStr: '02',
      teamName: 'AZZURRO CORSE',
      shortTeam: 'AZZURRO',
      archetype: 1, // sculpted rally sedan
      primaryCol: '#2667b8',
      primaryHi:  '#4588db',
      primaryLo:  '#184580',
      accentCol:  '#f2c94c',
      accentLo:   '#c79e28',
      rimCol:     '#f2c94c', // gold rims
      topPxSpeed: 193.8,
      accelRate:  121.9,
      brakeRate:  178.8,
      cornerMult: 1.07, // elite cornering apex speed
      offroadMult: 1.01,
      driftGain:  1.2,
      backfireChance: 0.30,
      jumpStability: 0.92,
      preferredLane: 1.5
    },
    {
      numStr: '03',
      teamName: 'BIANCO MOTORSPORT',
      shortTeam: 'BIANCO',
      archetype: 2, // aero coupe
      primaryCol: '#f0ece1',
      primaryHi:  '#ffffff',
      primaryLo:  '#bfb8a8',
      accentCol:  '#26292e',
      accentLo:   '#15171a',
      rimCol:     '#cfd6e0', // silver turbine rims
      topPxSpeed: 195.1,
      accelRate:  121.2,
      brakeRate:  182.4,
      cornerMult: 1.045,
      offroadMult: 1.00,
      driftGain:  0.8,  // ultra-stable trajectory
      backfireChance: 0.25,
      jumpStability: 0.94,
      preferredLane: 0.0
    },
    {
      numStr: '04',
      teamName: 'VESUVIO RACING',
      shortTeam: 'VESUVIO',
      archetype: 3, // wedge coupe
      primaryCol: '#e86a24',
      primaryHi:  '#ff8b47',
      primaryLo:  '#ab4510',
      accentCol:  '#211e1c',
      accentLo:   '#12100f',
      rimCol:     '#474340',
      topPxSpeed: 199.4, // highest straight-line speed (~214.5 KMH)
      accelRate:  140.0, // highest turbo acceleration
      brakeRate:  174.0,
      cornerMult: 0.99,
      offroadMult: 0.99,
      driftGain:  1.5,
      backfireChance: 0.72, // frequent anti-lag backfire
      jumpStability: 0.86,
      preferredLane: -0.9
    },
    {
      numStr: '05',
      teamName: 'VERDE SICILIA',
      shortTeam: 'VERDE',
      archetype: 4, // off-road raid hatch + roof rack
      primaryCol: '#1f8a5b',
      primaryHi:  '#35ad78',
      primaryLo:  '#135c3b',
      accentCol:  '#efe6cf',
      accentLo:   '#c4b89b',
      rimCol:     '#e3d8bc',
      topPxSpeed: 193.4,
      accelRate:  125.0,
      brakeRate:  177.6,
      cornerMult: 1.03,
      offroadMult: 1.13, // off-road gravel/dirt/mud specialist
      driftGain:  1.1,
      backfireChance: 0.34,
      jumpStability: 1.00, // elite jump stability
      preferredLane: 1.1
    }
  ];

  // Gear speed thresholds in KMH (1..6)
  var GEAR_MAX_KMH = new Float32Array([0, 92, 128, 164, 200, 232, 295]);
  var GEAR_MIN_KMH = new Float32Array([0, 0,   72, 108, 144, 180, 214]);

  // ---------------------------------------------------------------------------
  // Zero-GC Pre-Allocated Pools (Skid Marks, Surface Particles, Timing Curve)
  // ---------------------------------------------------------------------------
  var MAX_SKIDS = 960;
  var skidHead = 0;
  var skidCount = 0;
  var skidX1 = new Float32Array(MAX_SKIDS);
  var skidY1 = new Float32Array(MAX_SKIDS);
  var skidX2 = new Float32Array(MAX_SKIDS);
  var skidY2 = new Float32Array(MAX_SKIDS);
  var skidAge = new Float32Array(MAX_SKIDS);
  var skidLife = new Float32Array(MAX_SKIDS);
  var skidCol = new Uint8Array(MAX_SKIDS);

  var MAX_PARTICLES = 480;
  var partHead = 0;
  var partActive = new Uint8Array(MAX_PARTICLES);
  var partLayer = new Uint8Array(MAX_PARTICLES); // 0 = behind, 1 = above
  var partCol = new Uint8Array(MAX_PARTICLES);
  var partSize = new Float32Array(MAX_PARTICLES);
  var partX = new Float32Array(MAX_PARTICLES);
  var partY = new Float32Array(MAX_PARTICLES);
  var partZ = new Float32Array(MAX_PARTICLES);
  var partVX = new Float32Array(MAX_PARTICLES);
  var partVY = new Float32Array(MAX_PARTICLES);
  var partVZ = new Float32Array(MAX_PARTICLES);
  var partAge = new Float32Array(MAX_PARTICLES);
  var partLife = new Float32Array(MAX_PARTICLES);

  // 200-bin virtual stage reference split table for live Racing staggered deltas
  var PROGRESS_BINS = 200;
  var bestBinTime = new Float32Array(PROGRESS_BINS + 1);
  var rankSortOrder = new Int32Array([0, 1, 2, 3, 4]);
  var rankMetric = new Float64Array(5);

  // Fast deterministic LCG PRNG (zero-GC)
  var rngState = 0x51f2a9c3;
  function fastRand() {
    rngState = (Math.imul(rngState, 1664525) + 1013904223) | 0;
    return ((rngState >>> 8) & 0xffffff) / 16777216;
  }

  function roundCentisec(val) {
    return Math.round(val * 100) / 100;
  }

  // ---------------------------------------------------------------------------
  // Offscreen Canvas Helper & Pre-Baked Sprite Storage
  // ---------------------------------------------------------------------------
  var cachedCarFrames = null; // Array[5][64] of offscreen canvases
  var cachedProps = {};

  function makeOffscreen(atlas, w, h) {
    if (atlas && typeof atlas.createOffscreen === 'function') {
      var res = atlas.createOffscreen(w, h);
      if (res && res.ctx) {
        res.ctx.imageSmoothingEnabled = false;
        return res;
      }
    }
    var canvas;
    if (typeof document !== 'undefined' && document.createElement) {
      canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
    } else {
      canvas = { width: w, height: h };
    }
    var ctx = canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) {
      ctx = createMockCtx2D();
      canvas._ctx = ctx;
    }
    ctx.imageSmoothingEnabled = false;
    return { canvas: canvas, ctx: ctx };
  }

  function createMockCtx2D() {
    return {
      imageSmoothingEnabled: false,
      globalAlpha: 1,
      fillStyle: '#000000',
      strokeStyle: '#000000',
      lineWidth: 1,
      save: function () {},
      restore: function () {},
      translate: function () {},
      rotate: function () {},
      scale: function () {},
      fillRect: function () {},
      clearRect: function () {},
      strokeRect: function () {},
      beginPath: function () {},
      closePath: function () {},
      moveTo: function () {},
      lineTo: function () {},
      arc: function () {},
      fill: function () {},
      stroke: function () {},
      drawImage: function () {}
    };
  }

  function storePropSprite(atlas, key, canvas) {
    cachedProps[key] = canvas;
    if (atlas) {
      atlas.props = atlas.props || {};
      atlas.worldSprites = atlas.worldSprites || {};
      atlas.props[key] = canvas;
      atlas.worldSprites[key] = canvas;
      atlas.worldSprites['napoli_' + key] = canvas;
    }
  }

  // ---------------------------------------------------------------------------
  // 2.5D Voxel-to-Pixel Car Frame Rasterizer (64 angles x 5 Racing Archetypes)
  // Produces crisp 16-bit ~15x9px oriented bodies with 1px #181310 pixel outline
  // ---------------------------------------------------------------------------
  var voxelGrid = new Array(CAR_FRAME_SIZE * CAR_FRAME_SIZE);

  function buildSingleCarFrame(atlas, spec, angleIdx) {
    var theta = (angleIdx / ANGLE_STEPS) * TWO_PI;
    var cosT = Math.cos(theta);
    var sinT = Math.sin(theta);
    var off = makeOffscreen(atlas, CAR_FRAME_SIZE, CAR_FRAME_SIZE);
    var ctx = off.ctx;
    var W = CAR_FRAME_SIZE;
    var H = CAR_FRAME_SIZE;
    var cx = 27.5;
    var cy = 29.5;
    var arch = spec.archetype;
    var caliperCol = arch === 1 ? '#f2c94c' : (arch === 3 ? '#ff5522' : '#e62e2e');

    var i, px, py, lz;
    for (i = 0; i < W * H; i++) {
      voxelGrid[i] = null;
    }

    // Painter's algorithm bottom-to-top across 13 high-res 2.5D slices (lz = 0..12)
    // Native 2x pixel scale (56x56) with +3 tiers of sculpted aero, cockpit & lighting detail
    for (lz = 0; lz <= 12; lz++) {
      var zShift = lz * 0.54;
      for (py = 2; py < H - 2; py++) {
        var dy = ((py + zShift) - cy) * 0.5;
        for (px = 2; px < W - 2; px++) {
          var dx = (px - cx) * 0.5;
          var lx = dx * cosT + dy * sinT;
          var ly = -dx * sinT + dy * cosT;
          var aly = ly < 0 ? -ly : ly;

          if (lx < -8.4 || lx > 8.4 || aly > 5.5) continue;

          var col = null;
          var sunDot = -(dx * 0.55 + dy * 0.75);

          if (lz <= 1) {
            // TIER 1 DETAIL: Wide treaded tires, multi-spoke alloy rims, brake calipers, carbon splitter & diffuser
            var inFrontAxle = lx >= 2.75 && lx <= 6.0;
            var inRearAxle = lx >= -6.0 && lx <= -2.75;
            if ((inFrontAxle || inRearAxle) && aly >= 3.0 && aly <= 4.85) {
              if (aly >= 4.25 && ((lx > 3.55 && lx < 5.2) || (lx > -5.2 && lx < -3.55))) {
                // Multi-spoke rim + center hub lug + brake caliper glint
                var wheelLocalX = inFrontAxle ? (lx - 4.375) : (lx + 4.375);
                if (Math.abs(wheelLocalX) < 0.28 && lz === 0) {
                  col = '#181a1f'; // center lock nut
                } else if (lz === 1 && wheelLocalX < -0.25) {
                  col = caliperCol; // visible racing brake caliper
                } else {
                  col = spec.rimCol;
                }
              } else {
                col = ((px + py) & 1) ? '#1a1c21' : '#23262e'; // treaded racing tire
              }
            }
            // Front carbon aero splitter + side dive-plane canards
            if (!col && lx >= 6.55 && lx <= 7.85 && aly <= 3.95) {
              col = (aly >= 3.45 && lx <= 7.35) ? spec.accentCol : '#1d2026';
            }
            // Rear carbon diffuser fins & twin metallic chrome exhaust tips
            if (!col && lx >= -7.85 && lx <= -6.65 && aly <= 3.55) {
              if (aly >= 1.15 && aly <= 2.45) {
                col = (aly >= 1.55 && aly <= 2.05 && lx < -7.2) ? '#121317' : '#a8b0bc'; // hollow twin exhaust
              } else if (aly < 0.35 || (aly > 2.65 && aly < 3.15)) {
                col = '#2d313a'; // diffuser vertical strakes
              } else {
                col = '#181a1f';
              }
            }
            // Racing mudflaps behind rear wheels
            if (!col && lz === 0 && lx >= -6.55 && lx <= -5.85 && aly >= 3.2 && aly <= 4.55) {
              col = spec.primaryLo;
            }
          } else if (lz >= 2 && lz <= 5) {
            // TIER 1+2 DETAIL: Sculpted widebody fenders, panel seams, radiator grille, livery & door numbers
            var bodyFront = arch === 3 ? 7.7 : 7.45;
            var bodyRear = (arch === 0 || arch === 4) ? -7.25 : -7.45;
            if (lx >= bodyRear && lx <= bodyFront) {
              var halfW = 3.95;
              // Flared widebody wheel arches
              if ((lx >= 2.4 && lx <= 6.1) || (lx >= -6.2 && lx <= -2.5)) {
                halfW = arch === 0 ? 4.65 : 4.48;
              } else if (arch === 3 && lx > 1.5) {
                halfW = 4.22 - (lx - 1.5) * 0.15;
              }
              // Tapered nose & sculpted rear bumper
              if (lx > 6.35) halfW -= (lx - 6.35) * 0.82;
              if (lx < -6.45) halfW -= (-6.45 - lx) * 0.52;
              if (lz === 5) halfW -= 0.25; // slight upper shoulder tumblehome

              if (aly <= halfW) {
                // Multi-tone directional body shading + lower skirt shadow
                if (lz === 2 && aly > halfW - 0.55) {
                  col = '#1d2026'; // carbon aero side skirt
                } else {
                  col = sunDot > 1.1 ? spec.primaryHi : (sunDot < -1.6 ? spec.primaryLo : spec.primaryCol);
                }

                // Team-specific multi-stripe racing livery
                if (arch === 0) {
                  if ((lx > 2.2 && lx < 6.1 && aly < 1.85 && aly > 0.35) || (aly > 3.15 && lx > -2.8 && lx < 2.8)) {
                    col = sunDot < -1.6 ? spec.accentLo : spec.accentCol;
                  } else if (lx > 2.2 && lx < 6.1 && aly <= 0.35) {
                    col = '#1d2026'; // twin stripe center gap
                  }
                } else if (arch === 1) {
                  if ((lx > -3.5 && lx < 3.0 && aly > 2.75) || (lx > 3.2 && lx < 5.7 && aly > 0.95 && aly < 2.55)) {
                    col = sunDot < -1.6 ? spec.accentLo : spec.accentCol;
                  }
                } else if (arch === 2) {
                  if ((lx > 2.6 && lx < 6.4 && aly < 2.0) || (aly > 3.45 && lx > -3.4 && lx < 3.2)) {
                    col = spec.accentCol;
                  } else if (lx > -2.6 && lx < 2.0 && aly > 2.2 && aly < 3.35) {
                    col = '#d9382e'; // crimson racing flash
                  }
                } else if (arch === 3) {
                  if ((lx > 2.9 && lx < 6.5 && aly < 2.45) || (lx < -4.3 && aly < 2.75)) {
                    col = spec.accentCol;
                  } else if (lx > -2.0 && lx < 2.2 && aly > 3.15) {
                    col = '#ffaa33'; // side aero pinstripe
                  }
                } else {
                  if ((aly < 1.35 && aly > 0.28 && lx > 2.0 && lx < 6.2) || (aly > 3.05 && lx > -3.7 && lx < 2.7)) {
                    col = sunDot < -1.6 ? spec.accentLo : spec.accentCol;
                  }
                }

                // Crisp panel gap seams (door lines & hood shutline)
                if ((lz >= 3 && lz <= 5) && (Math.abs(lx - 2.3) < 0.16 || Math.abs(lx + 2.4) < 0.16) && aly > 2.4) {
                  col = spec.primaryLo;
                }
                // Fender cooling louver behind front wheels
                if (lz === 3 && lx >= 1.5 && lx <= 2.25 && aly >= 3.45 && aly <= 4.15) {
                  col = '#16181d';
                }

                // White door competition number plate with dark border & crisp digit
                if ((lz === 3 || lz === 4) && lx >= -1.45 && lx <= 1.55 && aly >= 2.75 && aly <= 4.05) {
                  if (lx < -1.2 || lx > 1.3 || aly < 2.95) {
                    col = '#181310';
                  } else if (lx > -0.45 && lx < 0.55 && aly > 3.2 && aly < 3.75) {
                    col = '#181310';
                  } else {
                    col = '#faf7f0';
                  }
                }

                // Recessed front mesh radiator grille & silver intercooler
                if ((lz === 2 || lz === 3) && lx >= bodyFront - 0.65 && aly <= 2.35) {
                  col = (lz === 2 && aly <= 1.55) ? '#8f9aa8' : '#15181e';
                }

                // TIER 3 LIGHTING: Quad LED Hood Light-Pod (4 distinct bright lenses)
                if ((lz === 4 || lz === 5) && lx >= 6.1 && lx <= 7.55 && aly <= 2.45) {
                  var inLens = (aly >= 0.25 && aly <= 0.95) || (aly >= 1.35 && aly <= 2.15);
                  col = (lx >= 6.85 && inLens) ? '#fffbe0' : '#1e2127';
                }
                // Angled main corner LED headlights with bright white core
                if ((lz === 3 || lz === 4) && lx >= 6.5 && aly >= 2.3 && aly <= 3.75) {
                  col = (lz === 4 && aly >= 2.7 && aly <= 3.35) ? '#ffffff' : '#ffef9e';
                }
                // Multi-LED crimson rear taillight bar + central F1 rain light
                if ((lz === 3 || lz === 4) && lx <= bodyRear + 0.85) {
                  if (aly >= 1.75 && aly <= 3.85) {
                    col = (lz === 4 && aly >= 2.25 && aly <= 3.25) ? '#ff5c5c' : '#c91c1c';
                  } else if (lz === 2 && aly <= 0.45) {
                    col = '#ff2a2a';
                  }
                }
              }
            }
          } else if (lz === 6) {
            // Upper hood deck, twin NACA hood vents, rear deck louvers & side wing mirrors
            var deckFront = 5.95;
            var deckRear = (arch === 0 || arch === 4) ? -6.7 : -6.9;
            if (lx >= deckRear && lx <= deckFront && aly <= 3.6) {
              col = sunDot > 0.7 ? spec.primaryHi : spec.primaryCol;
              // Twin NACA hood cooling vents
              if (lx >= 3.45 && lx <= 5.05 && aly >= 0.55 && aly <= 1.95) {
                col = (lx >= 4.4) ? '#2c313a' : '#15171c';
              }
              // Rear engine-bay louvers on wedge coupe
              if (arch === 3 && lx >= -5.7 && lx <= -2.9 && aly <= 2.15) {
                col = (((lx * 3) | 0) & 1) ? '#1a1c21' : '#2d313a';
              }
            }
            // Sculpted side wing mirrors with specular highlight
            if (!col && lx >= 1.15 && lx <= 2.25 && aly >= 3.55 && aly <= 4.95) {
              col = aly > 4.45 ? spec.primaryHi : spec.accentCol;
            }
          } else if (lz >= 7 && lz <= 10) {
            // TIER 2+3 DETAIL: 3D Cabin Greenhouse, Dual Wipers, Interior Roll-Cage & Helmet, A/B/C Pillars
            var tCab = (lz - 7) / 3.0;
            var cabFront = 3.15 - tCab * 1.15;
            var cabRearBase = (arch === 0 || arch === 4) ? -5.2 : (arch === 3 ? -3.5 : -4.3);
            var cabRear = cabRearBase + tCab * 0.85;
            var cabW = 3.32 - tCab * 0.62;

            if (lx >= cabRear && lx <= cabFront && aly <= cabW) {
              var isWindshield = lx >= cabFront - 1.55;
              var isRearGlass = lx <= cabRear + 1.15 && arch !== 0 && arch !== 4;
              var isHatchGlass = (arch === 0 || arch === 4) && lx <= cabRear + 0.9;
              var isSideGlass = aly >= cabW - 0.75 && lx > cabRear + 0.55 && lx < cabFront - 0.45;
              var isRoof = lz >= 10 && !isWindshield && !isRearGlass && !isHatchGlass && !isSideGlass;

              if (isWindshield) {
                // Dual windshield wipers
                var wiperA = Math.abs((lx - (cabFront - 0.75)) + (ly - 0.9) * 0.48) < 0.24 && ly > -0.2 && ly < 2.1;
                var wiperB = Math.abs((lx - (cabFront - 0.85)) + (ly + 1.1) * 0.48) < 0.24 && ly > -2.2 && ly < -0.1;
                if (wiperA || wiperB) {
                  col = '#101216';
                } else if (ly >= -2.1 && ly <= -0.55 && lx >= cabFront - 1.25 && lz <= 9) {
                  col = '#d2f0ff'; // crisp diagonal sky glint
                } else if (lz === 8 && aly >= 0.45 && aly <= 1.25 && lx < cabFront - 0.65) {
                  col = '#94a3b8'; // interior roll-cage bar peek
                } else if (lz === 8 && ly > 0.35 && ly < 1.35 && lx < cabFront - 0.95) {
                  col = spec.accentCol; // driver helmet peek
                } else {
                  col = '#1c2f44';
                }
              } else if (isRearGlass || isHatchGlass || isSideGlass) {
                // B-pillar divider & tinted side/rear glass
                if (isSideGlass && Math.abs(lx + 0.85) < 0.28) {
                  col = '#15181d'; // B-pillar
                } else {
                  col = ly < -0.4 ? '#2b455e' : '#182536';
                }
              } else {
                // Painted roof with racing center stripes & roof competition badge
                col = sunDot > 0.15 ? spec.primaryHi : spec.primaryCol;
                if (isRoof && lx > -1.2 && lx < 0.7 && aly < 1.05) {
                  col = '#faf7f0'; // roof number panel
                } else if ((arch === 0 || arch === 2 || arch === 4) && aly <= 1.15 && aly >= 0.25 && lx > -3.2 && lx < 1.4) {
                  col = spec.accentCol;
                }
              }
            }

            // Twin carbon GT wing pylons rising behind rear deck
            if (!col && lz >= 8 && lx >= -7.2 && lx <= -5.55 && aly >= 2.05 && aly <= 2.95) {
              col = '#1c1f25';
            }
          } else if (lz === 11 || lz === 12) {
            // TIER 3 DETAIL: Roof Air-Intake Scoop, Whip Antenna, Off-Road Rack & Multi-Element GT Rear Wing
            if (lz === 11 && lx >= -0.45 && lx <= 1.45 && aly <= 1.1) {
              col = lx >= 0.95 ? '#121418' : spec.accentCol;
            }
            // Roof radio antenna stub
            if (lz === 12 && lx >= -2.35 && lx <= -1.95 && aly <= 0.25) {
              col = '#cfd6e0';
            }
            // #05 Verde Sicilia Off-Road Roof Rack + Spare Tire + LED Lightbar
            if (!col && arch === 4 && lz === 11 && lx >= -4.0 && lx <= -1.0 && aly <= 2.4) {
              if (aly >= 1.9 || (lx >= -3.9 && lx <= -3.3) || (lx >= -1.5 && lx <= -1.0)) {
                col = '#2a2825';
              } else if (aly <= 1.05) {
                col = spec.accentCol;
              }
            }
            // Large Multi-Element Team GT Spoiler Wing + Sculpted Endplates + Gurney Flap Highlight
            if (lx >= -7.65 && lx <= -5.35 && aly <= 4.45) {
              if (aly >= 3.7) {
                col = (lz === 12) ? spec.accentCol : spec.accentLo;
              } else if (lz === 12) {
                col = lx < -7.0 ? '#ffffff' : (lx < -6.3 ? spec.primaryHi : spec.primaryCol);
              } else {
                col = spec.primaryLo;
              }
            }
          }

          if (col) {
            voxelGrid[py * W + px] = col;
          }
        }
      }
    }

    // Crisp 1px #181310 outer pixel-art outline pass at native 56x56
    for (py = 0; py < H; py++) {
      for (px = 0; px < W; px++) {
        var idx = py * W + px;
        var c = voxelGrid[idx];
        if (c) {
          ctx.fillStyle = c;
          ctx.fillRect(px, py, 1, 1);
        } else {
          var hasNeighbor =
            (px > 0 && voxelGrid[idx - 1] !== null) ||
            (px < W - 1 && voxelGrid[idx + 1] !== null) ||
            (py > 0 && voxelGrid[idx - W] !== null) ||
            (py < H - 1 && voxelGrid[idx + W] !== null);
          if (hasNeighbor) {
            ctx.fillStyle = '#181310';
            ctx.fillRect(px, py, 1, 1);
          }
        }
      }
    }

    return off.canvas;
  }

  function hasValidCarFrames() {
    if (!cachedCarFrames || cachedCarFrames.length !== CAR_SPECS.length) return false;
    for (var c = 0; c < CAR_SPECS.length; c++) {
      var frames = cachedCarFrames[c];
      if (!frames || frames.length !== ANGLE_STEPS) return false;
      var f0 = frames[0];
      if (!f0 || f0.width === 0 || f0.height === 0) return false;
    }
    return true;
  }

  function ensureCarFramesBuilt(atlas) {
    if (!cachedCarFrames || cachedCarFrames.length !== CAR_SPECS.length) {
      cachedCarFrames = new Array(CAR_SPECS.length);
    }
    for (var c = 0; c < CAR_SPECS.length; c++) {
      var frames = cachedCarFrames[c];
      if (!frames || frames.length !== ANGLE_STEPS) {
        frames = new Array(ANGLE_STEPS);
        cachedCarFrames[c] = frames;
      }
      for (var a = 0; a < ANGLE_STEPS; a++) {
        if (!frames[a] || frames[a].width === 0 || frames[a].height === 0) {
          frames[a] = buildSingleCarFrame(atlas, CAR_SPECS[c], a);
        }
      }
      if (atlas) {
        atlas.worldSprites = atlas.worldSprites || {};
        atlas.worldSprites['racing_car_' + CAR_SPECS[c].numStr] = frames[0];
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Pixel-Art Drawing Utilities (Used ONLY at buildSprites Init Time)
  // ---------------------------------------------------------------------------
  function outlineCanvas(ctx, w, h, outlineHex) {
    if (!ctx.getImageData) return;
    var img = ctx.getImageData(0, 0, w, h);
    var d = img.data;
    var r = parseInt(outlineHex.slice(1, 3), 16);
    var g = parseInt(outlineHex.slice(3, 5), 16);
    var b = parseInt(outlineHex.slice(5, 7), 16);
    var mask = new Uint8Array(w * h);
    var i, x, y;
    for (i = 0; i < w * h; i++) {
      if (d[i * 4 + 3] > 128) mask[i] = 1;
    }
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = y * w + x;
        if (mask[i]) continue;
        if (
          (x > 0 && mask[i - 1]) ||
          (x < w - 1 && mask[i + 1]) ||
          (y > 0 && mask[i - w]) ||
          (y < h - 1 && mask[i + w])
        ) {
          d[i * 4] = r;
          d[i * 4 + 1] = g;
          d[i * 4 + 2] = b;
          d[i * 4 + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  function pxRect(ctx, x, y, w, h, col) {
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  // ---------------------------------------------------------------------------
  // 720p Y-Sorted Foreground Occlusion Prop Sprite Builders
  // ---------------------------------------------------------------------------
  function buildStartGantrySprite(atlas) {
    // Anchored at (605, 592), yBase: 601 -> drawX = x - 26, drawY = yBase - 50
    var W = 52, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    // North lattice column (stops at py=30 -> y=581, north of 17px tarmac)
    pxRect(c, 19, 14, 5, 16, '#273859');
    pxRect(c, 20, 14, 2, 16, '#3d5480');
    pxRect(c, 18, 27, 7, 3, '#d9382e');
    pxRect(c, 18, 29, 7, 2, '#f5efe4');

    // Overhead Racing Start Arch Bridge & Sponsor Fascia (py = 5..20)
    pxRect(c, 12, 6, 28, 13, '#1a2842');
    pxRect(c, 13, 7, 26, 11, '#24375c');
    pxRect(c, 13, 5, 9, 2, '#1f8a5b');
    pxRect(c, 22, 5, 8, 2, '#f5efe4');
    pxRect(c, 30, 5, 9, 2, '#d9382e');
    pxRect(c, 10, 7, 3, 11, '#d9382e');
    pxRect(c, 39, 7, 3, 11, '#d9382e');
    pxRect(c, 11, 9, 1, 7, '#f5efe4');
    pxRect(c, 40, 9, 1, 7, '#f5efe4');
    pxRect(c, 16, 8, 5, 3, '#f2c94c');
    pxRect(c, 23, 8, 6, 3, '#f5efe4');
    pxRect(c, 31, 8, 5, 3, '#d9382e');
    pxRect(c, 15, 13, 22, 5, '#121317');
    for (var i = 0; i < 5; i++) {
      pxRect(c, 17 + i * 4, 14, 3, 3, '#2b1818');
    }

    // Foreground South lattice column + marshal timing booth (py = 18..50, yBase = 601)
    pxRect(c, 27, 18, 6, 31, '#1d2b47');
    pxRect(c, 28, 19, 3, 29, '#354c78');
    for (var ty = 21; ty < 46; ty += 5) {
      pxRect(c, 28, ty, 4, 1, '#8fa3c7');
      pxRect(c, 29, ty + 2, 2, 1, '#162036');
    }
    pxRect(c, 24, 44, 12, 6, '#d9382e');
    pxRect(c, 26, 44, 4, 6, '#f5efe4');
    pxRect(c, 32, 44, 3, 6, '#f5efe4');
    pxRect(c, 35, 39, 6, 10, '#2a3342');
    pxRect(c, 36, 40, 4, 3, '#7fc7ff');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'start_gantry', off.canvas);
  }

  function buildFinishGantrySprite(atlas) {
    // Anchored at (530, 592), yBase: 601 -> drawX = x - 26, drawY = yBase - 50
    var W = 52, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 15, 1, 1, 5, '#cfd5de');
    pxRect(c, 16, 1, 5, 3, '#f5efe4');
    pxRect(c, 17, 1, 2, 2, '#181512');
    pxRect(c, 19, 2, 2, 2, '#181512');

    pxRect(c, 35, 1, 1, 5, '#cfd5de');
    pxRect(c, 36, 1, 5, 3, '#f5efe4');
    pxRect(c, 37, 1, 2, 2, '#181512');
    pxRect(c, 39, 2, 2, 2, '#181512');

    pxRect(c, 19, 14, 5, 16, '#2e3138');
    pxRect(c, 20, 14, 2, 16, '#505663');
    pxRect(c, 18, 27, 7, 3, '#f2c94c');

    pxRect(c, 11, 6, 30, 13, '#1c1e24');
    for (var cy = 7; cy < 17; cy += 2) {
      for (var cx = 13; cx < 39; cx += 2) {
        var even = (((cx - 13) >> 1) + ((cy - 7) >> 1)) & 1;
        pxRect(c, cx, cy, 2, 2, even ? '#f5efe4' : '#1b1c20');
      }
    }
    pxRect(c, 22, 9, 8, 6, '#d9382e');
    pxRect(c, 23, 10, 6, 4, '#f2c94c');
    pxRect(c, 24, 11, 4, 2, '#fff6cc');

    pxRect(c, 27, 18, 6, 31, '#252830');
    pxRect(c, 28, 19, 3, 29, '#494f5c');
    for (var sy = 20; sy < 46; sy += 4) {
      pxRect(c, 28, sy, 2, 2, ((sy >> 2) & 1) ? '#f5efe4' : '#1b1c20');
      pxRect(c, 30, sy, 2, 2, ((sy >> 2) & 1) ? '#1b1c20' : '#f5efe4');
    }
    pxRect(c, 24, 45, 12, 5, '#f2c94c');
    pxRect(c, 26, 45, 3, 5, '#1b1c20');
    pxRect(c, 31, 45, 3, 5, '#1b1c20');
    pxRect(c, 22, 42, 3, 7, '#d9382e');
    pxRect(c, 22, 43, 2, 2, '#ffefb0');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'finish_gantry', off.canvas);
  }

  function buildMountainTunnelSprite(atlas) {
    // Anchored at (838, 176), yBase: 185 -> drawX = x - 34, drawY = yBase - 50
    var W = 68, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 8, 12, 52, 34, '#59534d');
    pxRect(c, 12, 7, 44, 36, '#6e675f');
    pxRect(c, 18, 4, 32, 28, '#857d73');
    pxRect(c, 22, 6, 22, 14, '#9c9387');

    pxRect(c, 14, 18, 18, 3, '#423d38');
    pxRect(c, 35, 15, 17, 3, '#423d38');
    pxRect(c, 20, 26, 28, 3, '#3b3631');
    pxRect(c, 10, 32, 48, 15, '#4f4943');

    pxRect(c, 15, 4, 14, 5, '#264d32');
    pxRect(c, 17, 2, 10, 4, '#396e45');
    pxRect(c, 34, 3, 16, 6, '#264d32');
    pxRect(c, 37, 1, 11, 4, '#4c8555');
    pxRect(c, 27, 5, 9, 4, '#396e45');

    pxRect(c, 5, 25, 8, 22, '#8c8377');
    pxRect(c, 6, 27, 6, 19, '#aba193');
    pxRect(c, 7, 30, 5, 15, '#1d1916');
    pxRect(c, 8, 32, 3, 4, '#ffb84d');

    pxRect(c, 55, 23, 8, 22, '#8c8377');
    pxRect(c, 56, 25, 6, 19, '#aba193');
    pxRect(c, 56, 28, 5, 15, '#1d1916');
    pxRect(c, 57, 30, 3, 4, '#ffb84d');

    pxRect(c, 10, 42, 48, 8, '#635c54');
    for (var bx = 11; bx < 56; bx += 6) {
      pxRect(c, bx, 43, 5, 3, '#82796e');
      pxRect(c, bx + 2, 47, 4, 2, '#47423c');
    }
    pxRect(c, 5, 38, 2, 8, '#f5efe4');
    pxRect(c, 5, 39, 2, 2, '#d9382e');
    pxRect(c, 5, 43, 2, 2, '#d9382e');
    pxRect(c, 61, 36, 2, 8, '#f5efe4');
    pxRect(c, 61, 37, 2, 2, '#d9382e');
    pxRect(c, 61, 41, 2, 2, '#d9382e');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'mtn_tunnel', off.canvas);
  }

  function buildAmalfiTunnelSprite(atlas) {
    // Anchored at (162, 298), yBase: 307 -> drawX = x - 30, drawY = yBase - 50
    var W = 60, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 8, 10, 44, 34, '#8c7e6c');
    pxRect(c, 12, 5, 36, 34, '#a89984');
    pxRect(c, 16, 4, 26, 22, '#c2b39b');
    pxRect(c, 14, 22, 32, 3, '#6e6253');

    pxRect(c, 14, 3, 30, 6, '#285e35');
    pxRect(c, 18, 2, 22, 4, '#3d7d49');
    pxRect(c, 15, 7, 8, 6, '#b8256e');
    pxRect(c, 17, 8, 5, 4, '#eb4696');
    pxRect(c, 28, 6, 11, 7, '#b8256e');
    pxRect(c, 30, 7, 7, 4, '#ff73b8');
    pxRect(c, 40, 9, 6, 6, '#285e35');
    pxRect(c, 41, 11, 4, 4, '#eb4696');

    pxRect(c, 12, 28, 24, 21, '#9c8e7b');
    pxRect(c, 14, 26, 20, 5, '#bfb099');
    pxRect(c, 17, 32, 14, 16, '#1c1815');
    pxRect(c, 19, 30, 10, 4, '#1c1815');
    pxRect(c, 22, 32, 4, 3, '#ffc266');

    pxRect(c, 33, 28, 17, 22, '#786b5b');
    pxRect(c, 35, 30, 13, 18, '#968774');
    for (var my = 32; my < 48; my += 5) {
      pxRect(c, 35, my, 12, 1, '#5e5346');
    }

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'amalfi_tunnel', off.canvas);
  }

  function buildRomanAqueductSprite(atlas) {
    // Anchored at (688, 170), yBase: 179 -> drawX = x - 28, drawY = yBase - 50
    var W = 56, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 8, 4, 40, 3, '#cfbda4');
    pxRect(c, 9, 7, 38, 11, '#a69379');
    for (var ux = 12; ux <= 40; ux += 7) {
      pxRect(c, ux, 9, 4, 6, '#3b332b');
      pxRect(c, ux, 8, 4, 1, '#cfbda4');
    }

    pxRect(c, 10, 18, 36, 4, '#94826a');
    pxRect(c, 10, 22, 10, 4, '#87765f');
    pxRect(c, 36, 22, 10, 4, '#87765f');
    pxRect(c, 26, 17, 4, 4, '#dfd0ba');

    pxRect(c, 13, 22, 9, 8, '#7d6c57');
    pxRect(c, 14, 23, 7, 6, '#99866e');
    pxRect(c, 12, 28, 11, 2, '#b5a287');

    pxRect(c, 35, 6, 6, 8, '#2d5e36');
    pxRect(c, 37, 8, 5, 9, '#437d4b');

    pxRect(c, 31, 21, 12, 28, '#7a6954');
    pxRect(c, 32, 22, 9, 26, '#a39077');
    pxRect(c, 33, 22, 4, 25, '#bfb097');
    for (var ry = 25; ry < 47; ry += 5) {
      pxRect(c, 32, ry, 9, 1, '#665745');
    }
    pxRect(c, 29, 46, 16, 4, '#b8a58b');
    pxRect(c, 24, 45, 5, 5, '#dfd5c5');
    pxRect(c, 25, 46, 3, 2, '#b5aa99');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'roman_aqueduct', off.canvas);
  }

  function buildAutostradaGantrySprite(atlas, key, isEast) {
    // Anchored at (890, 621, yBase: 630) & (1060, 624, yBase: 633)
    var W = 48, H = 48;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 16, 12, 4, 13, '#58616e');
    pxRect(c, 17, 12, 2, 13, '#8c97a6');
    pxRect(c, 15, 23, 6, 2, '#d97824');

    pxRect(c, 11, 8, 27, 4, '#6e7887');
    pxRect(c, 13, 5, 23, 13, '#f0f4f2');
    pxRect(c, 14, 6, 21, 11, '#0d7a45');

    pxRect(c, 16, 8, 5, 4, isEast ? '#2667b8' : '#d9382e');
    pxRect(c, 17, 9, 3, 2, '#f5efe4');
    pxRect(c, 23, 8, 10, 2, '#f5efe4');
    pxRect(c, 23, 11, 7, 1, '#f2c94c');
    pxRect(c, 20, 13, 2, 3, '#f5efe4');
    pxRect(c, 19, 14, 4, 1, '#f5efe4');
    pxRect(c, 28, 13, 2, 3, '#f5efe4');
    pxRect(c, 27, 14, 4, 1, '#f5efe4');

    pxRect(c, 28, 15, 5, 30, '#4a525e');
    pxRect(c, 29, 16, 3, 28, '#8792a1');
    for (var gy = 19; gy < 43; gy += 5) {
      pxRect(c, 29, gy, 3, 1, '#404752');
    }
    pxRect(c, 26, 42, 9, 4, '#c7ccd4');
    pxRect(c, 27, 43, 3, 2, '#e86a24');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, key, off.canvas);
  }

  function buildOldTownArchSprite(atlas) {
    // Anchored at (482, 362), yBase: 370 -> drawX = x - 27, drawY = yBase - 50
    var W = 54, H = 52;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 5, 6, 44, 3, '#8f432b');
    pxRect(c, 6, 9, 42, 11, '#c98a55');
    pxRect(c, 8, 10, 38, 8, '#dfa46f');
    pxRect(c, 24, 10, 6, 6, '#2b2320');
    pxRect(c, 23, 15, 8, 2, '#1e1c1e');
    pxRect(c, 24, 14, 6, 2, '#d9382e');
    pxRect(c, 12, 20, 7, 5, '#9e683c');
    pxRect(c, 35, 20, 7, 5, '#9e683c');

    pxRect(c, 5, 18, 10, 32, '#b57847');
    pxRect(c, 6, 19, 7, 30, '#d1935e');
    pxRect(c, 8, 28, 4, 5, '#96442e');
    pxRect(c, 4, 46, 12, 4, '#756c63');

    pxRect(c, 39, 18, 10, 32, '#9e663a');
    pxRect(c, 40, 19, 7, 30, '#bf8250');
    pxRect(c, 41, 33, 4, 5, '#96442e');
    pxRect(c, 38, 46, 12, 4, '#756c63');

    pxRect(c, 14, 24, 26, 1, '#3b322c');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'oldtown_arch', off.canvas);
  }

  function buildUmbrellaPineSprite(atlas) {
    var W = 44, H = 48;
    var off = makeOffscreen(atlas, W, H);
    var c = off.ctx;

    pxRect(c, 20, 18, 4, 28, '#5c3a28');
    pxRect(c, 21, 19, 2, 26, '#82543b');
    pxRect(c, 15, 16, 6, 2, '#5c3a28');
    pxRect(c, 23, 15, 6, 2, '#5c3a28');

    pxRect(c, 6, 9, 32, 8, '#1e452b');
    pxRect(c, 4, 6, 36, 7, '#2b613c');
    pxRect(c, 8, 3, 28, 6, '#3d7d4e');
    pxRect(c, 12, 2, 18, 3, '#559c64');

    outlineCanvas(c, W, H, '#181310');
    storePropSprite(atlas, 'umbrella_pine_fg', off.canvas);
  }

  // ---------------------------------------------------------------------------
  // Closed-Loop Catmull-Rom 720p Spline Builder & Pace-Note Pre-Compiler
  // ---------------------------------------------------------------------------
  function mapSurfaceId(surf) {
    if (surf === 'gravel') return SURF_GRAVEL;
    if (surf === 'dirt') return SURF_DIRT;
    if (surf === 'mud') return SURF_MUD;
    if (surf === 'wood_bridge') return SURF_WOOD;
    if (surf === 'tunnel') return SURF_TUNNEL;
    if (surf === 'cobble') return SURF_COBBLE;
    return SURF_TARMAC;
  }

  function parsePaceSeverity(paceNote, specialFlag) {
    if (specialFlag === 'HAIRPIN' || paceNote.indexOf('HAIRPIN') !== -1) return 'HP';
    for (var i = 0; i < paceNote.length; i++) {
      var ch = paceNote.charCodeAt(i);
      if (ch >= 49 && ch <= 54) {
        var prevOk = i === 0 || paceNote.charCodeAt(i - 1) === 32 || paceNote.charCodeAt(i - 1) === 47;
        var nextOk = i + 1 < paceNote.length && paceNote.charCodeAt(i + 1) === 32;
        if (prevOk && nextOk) return paceNote.charAt(i);
      }
    }
    if (specialFlag === 'JUMP' || paceNote.indexOf('FLAT') !== -1) return '6';
    if (specialFlag === 'TUNNEL') return '4';
    return '3';
  }

  function parsePaceDir(paceNote, specialFlag) {
    if (specialFlag === 'JUMP' || paceNote.indexOf('JUMP') !== -1 || paceNote.indexOf('CREST') !== -1) return 'J';
    if (paceNote.indexOf('LEFT') !== -1) return 'L';
    if (paceNote.indexOf('RIGHT') !== -1) return 'R';
    return 'S';
  }

  function catmullRom(p0, p1, p2, p3, t) {
    var t2 = t * t;
    var t3 = t2 * t;
    return 0.5 * (
      (2 * p1) +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3
    );
  }

  function buildClosedTrackSpline(trackTable) {
    var nWp = trackTable.length;
    var subdiv = 16;
    var totalSamples = nWp * subdiv;

    var wpSev = new Array(nWp);
    var wpDir = new Array(nWp);
    var wpSurfId = new Uint8Array(nWp);
    var startWpIdx = 1;
    var finishWpIdx = 0;
    var jumpWpIdx = 23;

    var i, j;
    for (i = 0; i < nWp; i++) {
      var row = trackTable[i];
      wpSev[i] = parsePaceSeverity(row[5], row[6]);
      wpDir[i] = parsePaceDir(row[5], row[6]);
      wpSurfId[i] = mapSurfaceId(row[2]);
      if (row[6] === 'START') startWpIdx = i;
      if (row[6] === 'FINISH') finishWpIdx = i;
      if (row[6] === 'JUMP') jumpWpIdx = i;
    }

    var sx = new Float32Array(totalSamples);
    var sy = new Float32Array(totalSamples);
    var sw = new Float32Array(totalSamples);
    var sWp = new Int16Array(totalSamples);
    var sSurfId = new Uint8Array(totalSamples);

    for (i = 0; i < nWp; i++) {
      var r0 = trackTable[(i - 1 + nWp) % nWp];
      var r1 = trackTable[i];
      var r2 = trackTable[(i + 1) % nWp];
      var r3 = trackTable[(i + 2) % nWp];

      for (j = 0; j < subdiv; j++) {
        var idx = i * subdiv + j;
        var t = j / subdiv;
        sx[idx] = catmullRom(r0[0], r1[0], r2[0], r3[0], t);
        sy[idx] = catmullRom(r0[1], r1[1], r2[1], r3[1], t);
        sw[idx] = r1[3] + (r2[3] - r1[3]) * t;
        var activeWp = t < 0.5 ? i : ((i + 1) % nWp);
        sWp[idx] = activeWp;
        sSurfId[idx] = wpSurfId[activeWp];
      }
    }

    var cumS = new Float32Array(totalSamples + 1);
    var heading = new Float32Array(totalSamples);
    var nxArr = new Float32Array(totalSamples);
    var nyArr = new Float32Array(totalSamples);
    var curv = new Float32Array(totalSamples);

    cumS[0] = 0;
    for (i = 0; i < totalSamples; i++) {
      var next = (i + 1) % totalSamples;
      var prev = (i - 1 + totalSamples) % totalSamples;
      var dxSeg = sx[next] - sx[i];
      var dySeg = sy[next] - sy[i];
      cumS[i + 1] = cumS[i] + Math.sqrt(dxSeg * dxSeg + dySeg * dySeg);

      var tx = sx[next] - sx[prev];
      var ty = sy[next] - sy[prev];
      var tLen = Math.sqrt(tx * tx + ty * ty) || 1;
      heading[i] = Math.atan2(ty, tx);
      nxArr[i] = -ty / tLen;
      nyArr[i] = tx / tLen;
    }

    var totalLen = cumS[totalSamples];

    for (i = 0; i < totalSamples; i++) {
      var iPrev = (i - 3 + totalSamples) % totalSamples;
      var iNext = (i + 3) % totalSamples;
      var dAng = heading[iNext] - heading[iPrev];
      while (dAng > Math.PI) dAng -= TWO_PI;
      while (dAng < -Math.PI) dAng += TWO_PI;

      var ds = cumS[iNext] - cumS[iPrev];
      if (ds <= 0) ds += totalLen;
      curv[i] = dAng / (ds || 1);
    }

    // Target cornering speed profile calibrated for ~40.5s lap time (65..215 KMH)
    var speedLimitRatio = new Float32Array(totalSamples);
    for (i = 0; i < totalSamples; i++) {
      var maxK = 0;
      for (var k = -1; k <= 10; k++) {
        var si = (i + k + totalSamples) % totalSamples;
        var ak = Math.abs(curv[si]);
        var weight = k <= 3 ? 1.0 : (1.0 - (k - 3) * 0.085);
        if (ak * weight > maxK) maxK = ak * weight;
      }
      var ratio = 1.0 / (1.0 + maxK * 18.0);
      var wpRow = trackTable[sWp[i]];
      if (wpRow[6] === 'HAIRPIN') {
        if (ratio > 0.44) ratio = 0.44;
      } else if (wpRow[6] === 'BRIDGE') {
        if (ratio > 0.80) ratio = 0.80;
      } else if (wpRow[6] === 'JUMP') {
        if (ratio < 0.88) ratio = 0.88;
      }
      if (ratio < 0.33) ratio = 0.33;
      speedLimitRatio[i] = ratio;
    }

    var trackSamples = new Array(totalSamples);
    var trackOutlinePts = new Array(totalSamples);
    for (i = 0; i < totalSamples; i++) {
      var wpi = sWp[i];
      var wRow = trackTable[wpi];
      var hw = sw[i] * 0.5;
      trackSamples[i] = {
        x: sx[i],
        y: sy[i],
        s: cumS[i],
        heading: heading[i],
        nx: nxArr[i],
        ny: nyArr[i],
        curvature: curv[i],
        roadWidth: sw[i],
        wpIndex: wpi,
        surface: wRow[2],
        zoneName: wRow[4],
        paceNote: wRow[5],
        specialFlag: wRow[6],
        paceSeverity: wpSev[wpi],
        paceDir: wpDir[wpi]
      };
      trackOutlinePts[i] = {
        x: sx[i],
        y: sy[i],
        roadWidth: sw[i],
        surface: wRow[2],
        lx: sx[i] - nxArr[i] * hw,
        ly: sy[i] - nyArr[i] * hw,
        rx: sx[i] + nxArr[i] * hw,
        ry: sy[i] + nyArr[i] * hw
      };
    }

    var startS = cumS[startWpIdx * subdiv];
    var finishS = cumS[finishWpIdx * subdiv];
    var jumpS = cumS[jumpWpIdx * subdiv];

    var firstLapDist = finishS - startS;
    if (firstLapDist <= 100) firstLapDist += totalLen;
    var totalStageDist = firstLapDist + (MAX_LAPS_PER_HEAT - 1) * totalLen;

    return {
      trackTable: trackTable,
      nWp: nWp,
      subdiv: subdiv,
      totalSamples: totalSamples,
      totalLen: totalLen,
      startS: startS,
      finishS: finishS,
      jumpS: jumpS,
      firstLapDist: firstLapDist,
      totalStageDist: totalStageDist,
      sx: sx,
      sy: sy,
      sw: sw,
      sWp: sWp,
      sSurfId: sSurfId,
      cumS: cumS,
      heading: heading,
      nxArr: nxArr,
      nyArr: nyArr,
      curv: curv,
      speedLimitRatio: speedLimitRatio,
      wpSev: wpSev,
      wpDir: wpDir,
      trackSamples: trackSamples,
      trackOutlinePts: trackOutlinePts
    };
  }

  var sampleScratchIdx = 0;
  var sampleScratchFrac = 0;

  function locateSplineS(spline, sRaw) {
    var totalLen = spline.totalLen;
    var s = sRaw % totalLen;
    if (s < 0) s += totalLen;
    var cumS = spline.cumS;
    var lo = 0;
    var hi = spline.totalSamples - 1;
    while (lo <= hi) {
      var mid = (lo + hi) >>> 1;
      if (cumS[mid + 1] <= s) {
        lo = mid + 1;
      } else if (cumS[mid] > s) {
        hi = mid - 1;
      } else {
        lo = mid;
        break;
      }
    }
    if (lo >= spline.totalSamples) lo = spline.totalSamples - 1;
    var segLen = cumS[lo + 1] - cumS[lo];
    sampleScratchIdx = lo;
    sampleScratchFrac = segLen > 0.0001 ? (s - cumS[lo]) / segLen : 0;
  }

  // ---------------------------------------------------------------------------
  // Zero-GC Skid Marks & Surface Particles Emitters / Updaters / Renderers
  // ---------------------------------------------------------------------------
  function pushSkidSegment(x1, y1, x2, y2, colIdx, lifeSec) {
    var i = skidHead;
    skidX1[i] = x1;
    skidY1[i] = y1;
    skidX2[i] = x2;
    skidY2[i] = y2;
    skidAge[i] = 0;
    skidLife[i] = lifeSec;
    skidCol[i] = colIdx;
    skidHead = (skidHead + 1) % MAX_SKIDS;
    if (skidCount < MAX_SKIDS) skidCount++;
  }

  function spawnParticle(layer, x, y, z, vx, vy, vz, size, colIdx, lifeSec) {
    var i = partHead;
    partHead = (partHead + 1) % MAX_PARTICLES;
    partActive[i] = 1;
    partLayer[i] = layer;
    partCol[i] = colIdx;
    partSize[i] = size;
    partX[i] = x;
    partY[i] = y;
    partZ[i] = z;
    partVX[i] = vx;
    partVY[i] = vy;
    partVZ[i] = vz;
    partAge[i] = 0;
    partLife[i] = lifeSec;
  }

  function updateEffectsPools(dt) {
    var i;
    for (i = 0; i < MAX_SKIDS; i++) {
      if (skidLife[i] > 0) {
        skidAge[i] += dt;
        if (skidAge[i] >= skidLife[i]) {
          skidLife[i] = 0;
        }
      }
    }
    for (i = 0; i < MAX_PARTICLES; i++) {
      if (!partActive[i]) continue;
      partAge[i] += dt;
      if (partAge[i] >= partLife[i]) {
        partActive[i] = 0;
        continue;
      }
      partX[i] += partVX[i] * dt;
      partY[i] += partVY[i] * dt;
      partZ[i] += partVZ[i] * dt;
      partVX[i] *= 0.94;
      partVY[i] *= 0.94;
      partVZ[i] -= 22.0 * dt;
      if (partZ[i] < 0) {
        partZ[i] = 0;
        partVZ[i] = 0;
      }
    }
  }

  function clearEffectsPools() {
    for (var i = 0; i < MAX_SKIDS; i++) skidLife[i] = 0;
    for (var j = 0; j < MAX_PARTICLES; j++) partActive[j] = 0;
    skidHead = 0;
    skidCount = 0;
    partHead = 0;
  }

  function renderSkidMarksImpl(ctx) {
    if (!ctx) return;
    ctx.lineWidth = 1;
    for (var i = 0; i < MAX_SKIDS; i++) {
      var life = skidLife[i];
      if (life <= 0) continue;
      var rem = 1.0 - skidAge[i] / life;
      if (rem <= 0.02) continue;
      ctx.globalAlpha = rem * 0.52;
      ctx.strokeStyle = FX_COLORS[skidCol[i]];
      ctx.beginPath();
      ctx.moveTo(skidX1[i], skidY1[i]);
      ctx.lineTo(skidX2[i], skidY2[i]);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function renderParticlesLayerImpl(ctx, targetLayer) {
    if (!ctx) return;
    for (var i = 0; i < MAX_PARTICLES; i++) {
      if (!partActive[i] || partLayer[i] !== targetLayer) continue;
      var t = partAge[i] / partLife[i];
      var alpha = (1.0 - t) * (targetLayer === 1 ? 0.72 : 0.65);
      if (alpha <= 0.02) continue;
      var sz = partSize[i] + t * (targetLayer === 1 ? 1.8 : 0.9);
      var half = sz * 0.5;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = FX_COLORS[partCol[i]];
      ctx.fillRect(
        (partX[i] - half) | 0,
        (partY[i] - partZ[i] - half) | 0,
        (sz + 0.5) | 0 || 1,
        (sz + 0.5) | 0 || 1
      );
    }
    ctx.globalAlpha = 1;
  }

  // ---------------------------------------------------------------------------
  // Racing Simulation State & Car Entity Factory
  // ---------------------------------------------------------------------------
  function wrapAngle(a) {
    while (a > Math.PI) a -= TWO_PI;
    while (a < -Math.PI) a += TWO_PI;
    return a;
  }

  function seedReferenceTimingBins() {
    for (var b = 0; b <= PROGRESS_BINS; b++) {
      bestBinTime[b] = (b / PROGRESS_BINS) * 81.0;
    }
  }

  function createRallySimulation(cfg) {
    var trackSrc = (cfg && cfg.rallyTrack && cfg.rallyTrack.length >= 20)
      ? cfg.rallyTrack
      : DEFAULT_RALLY_TRACK;
    var spline = buildClosedTrackSpline(trackSrc);

    var sim = {
      cars: new Array(CAR_SPECS.length),
      trackTable: spline.trackTable,
      trackSamples: spline.trackSamples,
      trackOutlinePts: spline.trackOutlinePts,
      heatNumber: 1,
      podiumActive: false,
      podiumWinner: null,
      renderSkidMarks: renderSkidMarksImpl,
      renderParticlesBehind: function (ctx) { renderParticlesLayerImpl(ctx, 0); },
      renderParticlesAbove: function (ctx) { renderParticlesLayerImpl(ctx, 1); },

      _spline: spline,
      _heatTimer: 0,
      _podiumTimer: 0,
      _lastStepElapsed: -1,
      _nextLaunchIdx: 0,
      _nextLaunchCountdown: FIRST_LAUNCH_DELAY_SEC,
      _finishFlashTimer: 0,
      _externalBehindCalled: false,
      _externalAboveCalled: false,
      _skidsDrawnThisStep: false,
      _behindDrawnThisStep: false,
      _aboveDrawnThisStep: false
    };

    seedReferenceTimingBins();
    clearEffectsPools();

    for (var i = 0; i < CAR_SPECS.length; i++) {
      sim.cars[i] = createCarObject(sim, i);
    }
    resetHeat(sim, 1);

    return sim;
  }

  function createCarObject(sim, idx) {
    var spec = CAR_SPECS[idx];
    var car = {
      id: 'racing_car_' + spec.numStr,
      _idx: idx,
      _spec: spec,
      _sim: sim,

      // Public telemetry contract properties
      carNum: parseInt(spec.numStr, 10),
      numStr: spec.numStr,
      teamName: spec.teamName,
      shortTeam: spec.shortTeam,
      color: spec.primaryCol,
      primaryCol: spec.primaryCol,
      accentCol: spec.accentCol,
      x: 605,
      y: 592,
      z: 0,
      yBase: 593.5,
      heading: 0,
      driftAngle: 0,
      visualAngle: 0,
      speedKmh: 0,
      gear: 1,
      rpm: 1450,
      surface: 'tarmac',
      zoneName: 'START PODIUM GATE',
      paceNote: '3-2-1 GO! FLAT PADDOCK 170',
      paceSeverity: '6',
      paceDir: 'S',
      specialFlag: 'START',
      lap: 1,
      maxLaps: MAX_LAPS_PER_HEAT,
      totalProgress: 0,
      stageTime: 0,
      split1: 0,
      split2: 0,
      split3: 0,
      rank: idx + 1,
      deltaSec: 0,
      dirtLevel: 0,
      damagePct: 0,
      launched: false,
      finished: false,
      braking: false,

      // Internal zero-GC physics state
      _distTraveled: 0,
      _pxSpeed: 0,
      _vz: 0,
      _airborne: false,
      _jumpCooldown: 0,
      _laneOffset: 0,
      _launchDelay: FIRST_LAUNCH_DELAY_SEC + idx * STAGGER_INTERVAL_SEC,
      _heatFormMult: 1.0,
      _pitch: 0,
      _roll: 0,
      _squatSpring: 0,
      _chatterPhase: idx * 1.3,
      _chatterOffset: 0,
      _wheelPhase: 0,
      _backfireTimer: 0,
      _boostTimer: 0,
      _boostCooldown: 0,
      boosting: false,
      _pacePhase: idx * 1.45,
      _particleAccum: 0,
      _prevRearLX: 0,
      _prevRearLY: 0,
      _prevRearRX: 0,
      _prevRearRY: 0,
      _hasPrevSkid: false,
      _cooldownDist: 0,

      update: function (dt, elapsed) {
        stepDirectorIfNeeded(sim, dt, elapsed);
        updateSingleCar(car, dt);
      },
      render: function (ctx) {
        renderSingleCar(car, ctx);
      }
    };
    return car;
  }

  function positionCarOnSpline(car, splineS, laneOff) {
    var spline = car._sim._spline;
    locateSplineS(spline, splineS);
    var idx = sampleScratchIdx;
    var next = (idx + 1) % spline.totalSamples;
    var f = sampleScratchFrac;

    var cx = spline.sx[idx] + (spline.sx[next] - spline.sx[idx]) * f;
    var cy = spline.sy[idx] + (spline.sy[next] - spline.sy[idx]) * f;
    var h0 = spline.heading[idx];
    var dh = wrapAngle(spline.heading[next] - h0);
    var hdg = wrapAngle(h0 + dh * f);
    var nx = spline.nxArr[idx];
    var ny = spline.nyArr[idx];

    car.x = cx + nx * laneOff;
    car.y = cy + ny * laneOff;
    car.yBase = car.y + 1.5;
    car.heading = hdg;

    var wpi = spline.sWp[idx];
    var wRow = spline.trackTable[wpi];
    car.surface = wRow[2];
    car.zoneName = wRow[4];
    car.paceNote = wRow[5];
    car.specialFlag = wRow[6];
    car.paceSeverity = spline.wpSev[wpi];
    car.paceDir = spline.wpDir[wpi];
  }

  function resetHeat(sim, newHeatNum) {
    sim.heatNumber = newHeatNum;
    sim.podiumActive = false;
    sim._heatTimer = 0;
    sim._podiumTimer = 0;
    sim._nextLaunchIdx = 0;
    sim._nextLaunchCountdown = FIRST_LAUNCH_DELAY_SEC;
    sim._finishFlashTimer = 0;
    seedReferenceTimingBins();

    var spline = sim._spline;
    for (var i = 0; i < sim.cars.length; i++) {
      var car = sim.cars[i];
      var formWave = Math.sin(newHeatNum * 1.93 + i * 2.17) * 0.015;
      car._heatFormMult = 1.0 + formWave;
      car._launchDelay = FIRST_LAUNCH_DELAY_SEC + i * STAGGER_INTERVAL_SEC;

      car._distTraveled = 0;
      car._cooldownDist = 0;
      car._pxSpeed = 0;
      car.z = 0;
      car._vz = 0;
      car._airborne = false;
      car._jumpCooldown = 0;
      car._laneOffset = i === 0 ? 0 : ((i & 1) ? -2.2 : 2.2);
      car.driftAngle = 0;
      car.speedKmh = 0;
      car.gear = 1;
      car.rpm = 1600 + i * 90;
      car.lap = 1;
      car.maxLaps = MAX_LAPS_PER_HEAT;
      car.totalProgress = 0;
      car.stageTime = 0;
      car.split1 = 0;
      car.split2 = 0;
      car.split3 = 0;
      car.rank = i + 1;
      car.deltaSec = 0;
      car.damagePct = 0;
      car.dirtLevel = car.dirtLevel * 0.25;
      car.launched = false;
      car.finished = false;
      car.braking = false;
      car._pitch = 0;
      car._roll = 0;
      car._squatSpring = 0;
      car._backfireTimer = 0;
      car._boostTimer = 0;
      car._boostCooldown = 4.5 + i * 0.8;
      car.boosting = false;
      car._hasPrevSkid = false;

      var gridBackPx = i === 0 ? 0 : (30 + (i - 1) * 26);
      positionCarOnSpline(car, spline.startS - gridBackPx, car._laneOffset);
      car.visualAngle = car.heading;
    }
  }

  function stepDirectorIfNeeded(sim, dt, elapsed) {
    if (elapsed !== undefined && elapsed === sim._lastStepElapsed) return;
    sim._lastStepElapsed = elapsed !== undefined ? elapsed : (sim._lastStepElapsed + dt);

    var clampedDt = dt > 0.08 ? 0.08 : (dt < 0 ? 0 : dt);
    sim._heatTimer += clampedDt;
    sim._skidsDrawnThisStep = false;
    sim._behindDrawnThisStep = false;
    sim._aboveDrawnThisStep = false;

    if (sim._finishFlashTimer > 0) {
      sim._finishFlashTimer -= clampedDt;
      if (sim._finishFlashTimer < 0) sim._finishFlashTimer = 0;
    }

    var nextIdx = 5;
    for (var i = 0; i < sim.cars.length; i++) {
      if (!sim.cars[i].launched) {
        nextIdx = i;
        break;
      }
    }
    sim._nextLaunchIdx = nextIdx;
    sim._nextLaunchCountdown = nextIdx < 5
      ? (sim.cars[nextIdx]._launchDelay - sim._heatTimer)
      : -1;

    updateEffectsPools(clampedDt);
    updateRankingsAndPodium(sim, clampedDt);
  }

  function updateRankingsAndPodium(sim, dt) {
    var cars = sim.cars;
    var allFinished = true;
    var i, j;

    var maxDist = 0;
    for (i = 0; i < 5; i++) {
      if (cars[i].launched && cars[i]._distTraveled > maxDist) {
        maxDist = cars[i]._distTraveled;
      }
    }
    sim._leaderDist = maxDist;

    for (i = 0; i < 5; i++) {
      var c = cars[i];
      if (!c.finished) allFinished = false;

      if (!c.launched) {
        rankMetric[i] = 100000 + i * 100;
      } else if (c.finished) {
        rankMetric[i] = c.stageTime;
        if (c.stageTime < bestBinTime[PROGRESS_BINS]) {
          bestBinTime[PROGRESS_BINS] = c.stageTime;
        }
      } else {
        // Real-time wheel-to-wheel track position ranking
        rankMetric[i] = 50000 - c._distTraveled;
      }
      rankSortOrder[i] = i;
    }

    for (i = 1; i < 5; i++) {
      var keyIdx = rankSortOrder[i];
      var keyVal = rankMetric[keyIdx];
      j = i - 1;
      while (j >= 0 && rankMetric[rankSortOrder[j]] > keyVal) {
        rankSortOrder[j + 1] = rankSortOrder[j];
        j--;
      }
      rankSortOrder[j + 1] = keyIdx;
    }

    var leaderMetric = rankMetric[rankSortOrder[0]];
    for (i = 0; i < 5; i++) {
      var cIdx = rankSortOrder[i];
      var car = cars[cIdx];
      car.rank = i + 1;
      if (!car.launched || i === 0) {
        car.deltaSec = 0;
      } else {
        var d = rankMetric[cIdx] - leaderMetric;
        car.deltaSec = d > 0 ? roundCentisec(d) : 0;
      }
    }

    if (allFinished) {
      if (!sim.podiumActive) {
        sim.podiumActive = true;
        sim.podiumWinner = cars[rankSortOrder[0]];
        sim._podiumTimer = 0;
      }
      sim._podiumTimer += dt;

      if (sim.podiumWinner && fastRand() < 0.55) {
        var wx = sim.podiumWinner.x + (fastRand() - 0.5) * 20;
        var wy = sim.podiumWinner.y + (fastRand() - 0.5) * 10;
        var cPick = 13 + ((fastRand() * 3) | 0);
        spawnParticle(1, wx, wy, 4 + fastRand() * 8, (fastRand() - 0.5) * 24, (fastRand() - 0.5) * 18, 18 + fastRand() * 16, 1.8, cPick, 0.9);
      }

      if (sim._podiumTimer >= PODIUM_HOLD_DURATION_SEC) {
        resetHeat(sim, sim.heatNumber + 1);
      }
    }
  }

  function updateSingleCar(car, dtRaw) {
    var dt = dtRaw > 0.08 ? 0.08 : (dtRaw < 0 ? 0 : dtRaw);
    if (dt === 0) return;

    var sim = car._sim;
    var spline = sim._spline;
    var spec = car._spec;
    var weatherGrip = typeof world.weatherGripMultiplier === 'number'
      ? world.weatherGripMultiplier
      : 1.0;

    // 1. Pre-Launch Grid Staging & Anti-Lag Launch Control
    if (!car.launched) {
      var timeToGo = car._launchDelay - sim._heatTimer;
      if (timeToGo > 0) {
        if (sim._nextLaunchIdx === car._idx && timeToGo < 2.6) {
          var creepS = spline.startS - Math.max(0, (timeToGo - 0.5) * 6.5);
          var creepLane = car._laneOffset * Math.max(0, (timeToGo - 0.4) / 2.2);
          positionCarOnSpline(car, creepS, creepLane);
          car.rpm = (5600 + Math.sin(sim._heatTimer * 38.0 + car._idx) * 650) | 0;
          if (timeToGo < 1.2 && fastRand() < 0.25) {
            car._backfireTimer = 0.07;
          }
        } else {
          car.rpm = (1550 + Math.sin(sim._heatTimer * 8.0 + car._idx) * 140) | 0;
        }
        car.speedKmh = 0;
        car.gear = 1;
        car.braking = timeToGo < 2.4;
        car.visualAngle = car.heading;
        if (car._backfireTimer > 0) car._backfireTimer -= dt;
        return;
      }
      // 3-2-1 GO! Launch from START PODIUM GATE (605, 592)
      car.launched = true;
      car.braking = false;
      car._pxSpeed = 62.0; // 1.2x faster instant AWD launch off the line
      car._squatSpring = -1.1;
      car._backfireTimer = 0.14;
      positionCarOnSpline(car, spline.startS, 0);
    }

    // 2. Post-Finish Service Park Parc Ferme Cooldown
    if (car.finished) {
      var parkTargetDist = 26 + (5 - car.rank) * 11;
      if (car._cooldownDist < parkTargetDist) {
        var remPark = parkTargetDist - car._cooldownDist;
        var parkSpd = Math.min(car._pxSpeed, Math.max(14.0, remPark * 1.6));
        car._pxSpeed += (parkSpd - car._pxSpeed) * Math.min(1, dt * 5.5);
        car._cooldownDist += car._pxSpeed * dt;
        car.braking = remPark < 20;
      } else {
        car._pxSpeed = 0;
        car.braking = false;
      }
      var parkLane = car.rank === 1 ? 0 : ((car.rank & 1) ? -2.4 : 2.4);
      car._laneOffset += (parkLane - car._laneOffset) * Math.min(1, dt * 4.0);
      positionCarOnSpline(car, spline.finishS + car._cooldownDist, car._laneOffset);
      car.speedKmh = car._pxSpeed * KMH_PER_PX_SEC;
      car.gear = 1;
      car.rpm = (car._pxSpeed > 1 ? 2400 : (1450 + Math.sin(sim._heatTimer * 10 + car._idx) * 120)) | 0;
      car.driftAngle *= Math.max(0, 1 - dt * 8);
      car.visualAngle = wrapAngle(car.heading + car.driftAngle);
      if (car._backfireTimer > 0) car._backfireTimer -= dt;
      return;
    }

    // 3. Active Stage Timing & Spline Sample Lookup
    car.stageTime += dt;
    var currentS = spline.startS + car._distTraveled;
    locateSplineS(spline, currentS);
    var sIdx = sampleScratchIdx;
    var surfId = spline.sSurfId[sIdx];
    var baseSurfGrip = SURF_GRIP[surfId];
    var isOffroad = surfId === SURF_GRAVEL || surfId === SURF_DIRT || surfId === SURF_MUD;
    var effectiveGrip = baseSurfGrip * weatherGrip * (isOffroad ? spec.offroadMult : 1.0);
    if (effectiveGrip > 1.08) effectiveGrip = 1.08;
    if (effectiveGrip < 0.50) effectiveGrip = 0.50;

    // 4. Natural-Spacing Competitive AI: Distinct Pace Surges, Clean Overtakes & Far-Behind Booster
    var limitRatio = spline.speedLimitRatio[sIdx];
    var damageFactor = 1.0 - car.damagePct * 0.0020;
    var cornerFactor = limitRatio < 0.88 ? spec.cornerMult : 1.0;
    var gripSpeedScale = 0.84 + 0.16 * effectiveGrip;

    // 4A. Distinct multi-period pace rhythm so cars naturally stretch out, then surge to hunt & overtake
    var tRace = sim._heatTimer;
    var wavePrimary = Math.sin(tRace * (0.21 + car._idx * 0.042) + car._pacePhase + sim.heatNumber * 1.3);
    var waveSecondary = Math.cos(tRace * (0.47 - car._idx * 0.035) + car._idx * 2.1);
    var paceWave = 1.0 + wavePrimary * 0.072 + waveSecondary * 0.028;
    var isAttacking = wavePrimary > 0.25; // Car is currently on a strong pace surge

    // 4B. Measure gaps to leader & nearest car ahead
    var leaderDist = typeof sim._leaderDist === 'number' ? sim._leaderDist : car._distTraveled;
    var distBehindLeader = leaderDist - car._distTraveled;
    if (distBehindLeader < 0) distBehindLeader = 0;

    var nearestAheadGap = 9999;
    var nearestAheadCar = null;
    for (var dc = 0; dc < 5; dc++) {
      if (dc === car._idx) continue;
      var rival = sim.cars[dc];
      if (!rival.launched || rival.finished) continue;
      var gapAhead = rival._distTraveled - car._distTraveled;
      if (gapAhead > 0 && gapAhead < nearestAheadGap) {
        nearestAheadGap = gapAhead;
        nearestAheadCar = rival;
      }
    }

    // 4C. Mild pack elasticity ONLY when gaps get truly wide (prevents constant clumping!)
    var battleMult = 1.0;
    if (car.rank === 1 && distBehindLeader === 0) {
      var secondDist = 0;
      for (var sc = 0; sc < 5; sc++) {
        if (sc !== car._idx && sim.cars[sc].launched && sim.cars[sc]._distTraveled > secondDist) {
          secondDist = sim.cars[sc]._distTraveled;
        }
      }
      var leadGap = car._distTraveled - secondDist;
      // Only ease off slightly if leader runs away by > 180px
      if (leadGap > 180) {
        battleMult -= Math.min(0.045, (leadGap - 180) * 0.00025);
      }
    } else if (distBehindLeader > 165) {
      // Gentle catch-up pace when genuinely separated (> 5.5 car lengths behind leader)
      battleMult += Math.min(0.055, (distBehindLeader - 165) * 0.00022);
    }

    // 4D. Decisive Overtake Slipstream vs Clean-Air Spacing (no permanent bumper-gluing!)
    var draftBoost = 1.0;
    if (nearestAheadCar && nearestAheadGap < 120) {
      if (isAttacking || car.boosting || (car._pxSpeed > nearestAheadCar._pxSpeed + 4)) {
        // Actively chasing & overtaking: strong slipstream slingshot to pass cleanly and pull away
        if (nearestAheadGap > 14 && nearestAheadGap < 105) {
          draftBoost = 1.11;
        }
      } else if (nearestAheadGap < 68) {
        // Not on an attack surge: mild dirty-air lift to keep natural breathing room
        draftBoost = 0.955;
      }
    }

    // 4E. Catch-Up Nitro Booster ONLY when genuinely far behind the leader/pack
    if (car._boostCooldown > 0) {
      car._boostCooldown -= dt;
      if (car._boostCooldown < 0) car._boostCooldown = 0;
    }
    if (car._boostTimer > 0) {
      car._boostTimer -= dt;
      // Cut off booster early once back within striking distance (~105px of leader)
      if (car._boostTimer <= 0 || distBehindLeader < 105) {
        car._boostTimer = 0;
        car.boosting = false;
        car._boostCooldown = 6.2 + (car._idx % 3) * 0.7;
      }
    } else if (
      car._boostCooldown <= 0 &&
      !car._airborne &&
      (distBehindLeader > 265 || (car.rank >= 4 && nearestAheadGap > 175 && nearestAheadGap < 9000))
    ) {
      car._boostTimer = 2.6 + Math.min(1.4, (distBehindLeader - 220) * 0.005);
      car.boosting = true;
      car._squatSpring = -1.2;
      car._backfireTimer = 0.18;
    }
    var boosterMult = car.boosting ? 1.27 : 1.0;

    var targetPxSpeed = spec.topPxSpeed * car._heatFormMult * paceWave * battleMult * draftBoost * boosterMult * damageFactor * limitRatio * cornerFactor * gripSpeedScale;
    var minHairpinPx = 61.5 * cornerFactor * (car.boosting ? 1.14 : 1.0);
    if (targetPxSpeed < minHairpinPx) targetPxSpeed = minHairpinPx;
    var maxStraightPx = car.boosting ? 255.0 : 204.0;
    if (targetPxSpeed > maxStraightPx) targetPxSpeed = maxStraightPx;

    var prevSpeed = car._pxSpeed;
    var accel = 0;
    if (car._pxSpeed > targetPxSpeed + 4.0 && !car.boosting) {
      car.braking = true;
      var brakeDecel = spec.brakeRate * (0.74 + 0.26 * effectiveGrip);
      car._pxSpeed -= brakeDecel * dt;
      if (car._pxSpeed < targetPxSpeed) car._pxSpeed = targetPxSpeed;
      accel = (car._pxSpeed - prevSpeed) / dt;
    } else {
      car.braking = false;
      var spdRatio = car._pxSpeed / (spec.topPxSpeed || 195);
      var turboBoost = (1.26 - spdRatio * 0.45) * (car.boosting ? 1.55 : 1.0);
      var driveAccel = spec.accelRate * turboBoost * (0.72 + 0.28 * effectiveGrip);
      if (car._airborne) driveAccel *= 0.25;
      car._pxSpeed += driveAccel * dt;
      if (car._pxSpeed > targetPxSpeed) {
        car._pxSpeed -= (car._pxSpeed - targetPxSpeed) * Math.min(1, dt * 5.0);
      }
      accel = (car._pxSpeed - prevSpeed) / dt;
    }

    var stepPx = car._pxSpeed * dt;
    car._distTraveled += stepPx;
    var newS = spline.startS + car._distTraveled;

    // 5. Lateral Racing Line & Aggressive Side-by-Side Overtake Lane Switching (Zero-GC)
    var localCurv = spline.curv[sIdx];
    var roadHalf = spline.sw[sIdx] * 0.5;
    var maxLane = Math.max(4.5, roadHalf - 2.5);
    var apexBias = -localCurv * 64.0;
    if (apexBias > 4.0) apexBias = 4.0;
    if (apexBias < -4.0) apexBias = -4.0;
    var desiredLane = spec.preferredLane * 0.9 + apexBias;

    for (var oc = 0; oc < 5; oc++) {
      if (oc === car._idx) continue;
      var other = sim.cars[oc];
      if (!other.launched || other.finished) continue;
      var dArc = (other._distTraveled - car._distTraveled) % spline.totalLen;
      if (dArc > spline.totalLen * 0.5) dArc -= spline.totalLen;
      if (dArc < -spline.totalLen * 0.5) dArc += spline.totalLen;
      if (dArc > -26 && dArc < 48 && Math.abs(other._laneOffset - car._laneOffset) < 7.2) {
        desiredLane = other._laneOffset >= 0 ? -maxLane * 0.92 : maxLane * 0.92;
      }
    }
    if (desiredLane > maxLane) desiredLane = maxLane;
    if (desiredLane < -maxLane) desiredLane = -maxLane;
    car._laneOffset += (desiredLane - car._laneOffset) * Math.min(1, dt * 5.2);

    positionCarOnSpline(car, newS, car._laneOffset);

    // 6. Dynamic High-Angle Drift Physics, Pitch, Squat, Lateral Roll & Suspension Chatter
    var slipGripFactor = 1.48 - effectiveGrip * 0.45;
    var rawDrift = -localCurv * car._pxSpeed * 0.30 * spec.driftGain * slipGripFactor;
    if (car.specialFlag === 'HAIRPIN') rawDrift *= 1.42;
    if (car.boosting && Math.abs(localCurv) > 0.008) rawDrift *= 1.18;
    if (car._airborne) rawDrift *= (2.0 - spec.jumpStability);
    if (rawDrift > 0.82) rawDrift = 0.82;
    if (rawDrift < -0.82) rawDrift = -0.82;
    // Fast drift entry snap + smooth power-slide exit hold
    var driftLerpRate = Math.abs(rawDrift) > Math.abs(car.driftAngle) ? 11.5 : 5.8;
    car.driftAngle += (rawDrift - car.driftAngle) * Math.min(1, dt * driftLerpRate);
    car.visualAngle = wrapAngle(car.heading + car.driftAngle);

    var targetPitch = car.braking ? 0.95 : (accel > 22 ? -0.75 : 0);
    car._pitch += (targetPitch - car._pitch) * Math.min(1, dt * 11.0);
    var targetRoll = localCurv * car._pxSpeed * 0.17;
    if (targetRoll > 1.1) targetRoll = 1.1;
    if (targetRoll < -1.1) targetRoll = -1.1;
    car._roll += (targetRoll - car._roll) * Math.min(1, dt * 10.0);

    car._squatSpring *= Math.max(0, 1 - dt * 9.0);
    car._chatterPhase += car._pxSpeed * dt * 1.10;
    car._chatterOffset = car._airborne
      ? 0
      : Math.sin(car._chatterPhase) * SURF_CHATTER[surfId];
    car._wheelPhase = (car._wheelPhase + stepPx * 0.52) % TWO_PI;

    // 7. Monte Faito Jump Crest (918, 161) Ballistic Airborne Z Arc (~8.0px peak)
    if (car._jumpCooldown > 0) car._jumpCooldown -= dt;
    var sMod = newS % spline.totalLen;
    if (sMod < 0) sMod += spline.totalLen;
    var dJump = sMod - spline.jumpS;
    if (dJump > spline.totalLen * 0.5) dJump -= spline.totalLen;
    if (dJump < -spline.totalLen * 0.5) dJump += spline.totalLen;

    if (!car._airborne && car._jumpCooldown <= 0 && dJump >= -6.0 && dJump <= 12.0 && car._pxSpeed > 75) {
      car._airborne = true;
      car._jumpCooldown = 2.5;
      var speedNorm = Math.min(1.03, Math.max(0.92, car._pxSpeed / 145.0));
      car._vz = 91.5 * speedNorm; // peaks cleanly at ~7.8 - 8.2px!
      car._backfireTimer = 0.11;
    }

    if (car._airborne) {
      car.z += car._vz * dt;
      car._vz -= 615.0 * dt;
      if (car.z <= 0) {
        car.z = 0;
        car._vz = 0;
        car._airborne = false;
        car._squatSpring = -1.75 * (1.15 - spec.jumpStability * 0.25);
        for (var lp = 0; lp < 7; lp++) {
          var ang = fastRand() * TWO_PI;
          var spd = 14 + fastRand() * 26;
          spawnParticle(
            lp < 3 ? 0 : 1,
            car.x + (fastRand() - 0.5) * 6,
            car.y + (fastRand() - 0.5) * 6,
            0.5,
            Math.cos(ang) * spd,
            Math.sin(ang) * spd,
            9 + fastRand() * 14,
            2.1,
            (lp & 1) ? 3 : 2,
            0.55 + fastRand() * 0.3
          );
        }
        if (Math.abs(car.driftAngle) > 0.22) {
          car.damagePct = Math.min(15, car.damagePct + 0.65 * (1.2 - spec.jumpStability));
        }
      }
    }

    // 8. Speed KMH, 6-Speed Sequential Gearbox, RPM & Twin Anti-Lag Backfire
    car.speedKmh = car._pxSpeed * KMH_PER_PX_SEC;
    var prevGear = car.gear;
    while (car.gear < 6 && car.speedKmh > GEAR_MAX_KMH[car.gear]) {
      car.gear++;
    }
    while (car.gear > 1 && car.speedKmh < GEAR_MIN_KMH[car.gear]) {
      car.gear--;
    }
    if (car.gear !== prevGear) {
      if (fastRand() < spec.backfireChance + 0.35) {
        car._backfireTimer = 0.09 + fastRand() * 0.05;
      }
    } else if (!car.braking && accel > 22 && fastRand() < spec.backfireChance * dt * 2.5) {
      car._backfireTimer = 0.075;
    }
    if (car._backfireTimer > 0) {
      car._backfireTimer -= dt;
      if (car._backfireTimer < 0) car._backfireTimer = 0;
    }

    var gLow = GEAR_MIN_KMH[car.gear] * 0.85;
    var gHigh = GEAR_MAX_KMH[car.gear];
    var gearSpan = gHigh - gLow || 1;
    var rpmNorm = (car.speedKmh - gLow) / gearSpan;
    if (rpmNorm < 0.05) rpmNorm = 0.05;
    if (rpmNorm > 1.0) rpmNorm = 1.0;
    car.rpm = (3600 + rpmNorm * 4750 + Math.sin(car._chatterPhase * 1.7) * 110) | 0;
    if (car.rpm > 8500) car.rpm = 8500;

    // 9. Cumulative Mud/Dust Build-up, Rain Wash-Off (< 0.82 grip) & Minor Rally Wear
    var dirtDelta;
    if (weatherGrip < 0.82) {
      // Wet weather / rain spray washes accumulated dust & mud off lower body panels
      dirtDelta = -(0.045 + (0.82 - weatherGrip) * 0.25) * dt;
    } else {
      dirtDelta = SURF_DIRT_ACC[surfId] * dt * (0.6 + Math.abs(car.driftAngle) * 1.8);
      if (car.specialFlag === 'PUDDLE' && surfId !== SURF_MUD) {
        dirtDelta -= 0.08 * dt;
      }
    }
    car.dirtLevel += dirtDelta;
    if (car.dirtLevel < 0) car.dirtLevel = 0;
    if (car.dirtLevel > 1) car.dirtLevel = 1;

    if (!car._airborne && Math.abs(car.driftAngle) > 0.36 && (surfId === SURF_COBBLE || surfId === SURF_DIRT)) {
      car.damagePct += dt * 0.18;
      if (car.damagePct > 15) car.damagePct = 15;
    }

    // 10. Dynamic Zero-GC Skid Marks & Surface Particles Emission
    emitCarSkidsAndParticles(car, surfId, stepPx);

    // 11. Lap Counter, Total Progress (0..1), Splits 1..3 & Flying Finish Detection
    var prog = car._distTraveled / spline.totalStageDist;
    if (prog < 0) prog = 0;
    if (prog > 1) prog = 1;
    car.totalProgress = prog;

    if (car._distTraveled >= spline.firstLapDist && car.lap < 2) {
      car.lap = 2;
      sim._finishFlashTimer = 0.25;
    }

    if (car.split1 === 0 && prog >= 0.25) {
      car.split1 = roundCentisec(car.stageTime);
    }
    if (car.split2 === 0 && prog >= 0.50) {
      car.split2 = roundCentisec(car.stageTime);
    }
    if (car.split3 === 0 && prog >= 0.75) {
      car.split3 = roundCentisec(car.stageTime);
    }

    if (car._distTraveled >= spline.totalStageDist) {
      car.finished = true;
      car.totalProgress = 1;
      car.lap = MAX_LAPS_PER_HEAT;
      car.stageTime = roundCentisec(car.stageTime);
      sim._finishFlashTimer = 0.45;
      car._hasPrevSkid = false;
    }
  }

  function emitCarSkidsAndParticles(car, surfId, stepPx) {
    var cosA = Math.cos(car.visualAngle);
    var sinA = Math.sin(car.visualAngle);

    // 2x car rear tire anchor coordinates
    var rlx = car.x - cosA * 9.0 + sinA * 6.8;
    var rly = car.y - sinA * 9.0 - cosA * 6.8;
    var rrx = car.x - cosA * 9.0 - sinA * 6.8;
    var rry = car.y - sinA * 9.0 + cosA * 6.8;

    var absDrift = Math.abs(car.driftAngle);
    var shouldSkid = !car._airborne && (
      absDrift > 0.13 ||
      car.braking ||
      surfId === SURF_MUD ||
      (surfId === SURF_DIRT && absDrift > 0.07) ||
      (surfId === SURF_GRAVEL && absDrift > 0.09)
    );

    if (shouldSkid) {
      if (car._hasPrevSkid) {
        var dx = rlx - car._prevRearLX;
        var dy = rly - car._prevRearLY;
        if (dx * dx + dy * dy >= 3.0 && dx * dx + dy * dy < 240) {
          var sCol = 0;
          var sLife = 6.2;
          if (surfId === SURF_COBBLE) { sCol = 1; sLife = 4.6; }
          else if (surfId === SURF_GRAVEL) { sCol = 2; sLife = 4.5; }
          else if (surfId === SURF_DIRT) { sCol = 4; sLife = 5.0; }
          else if (surfId === SURF_MUD) { sCol = 6; sLife = 5.6; }
          else if (surfId === SURF_WOOD) { sCol = 16; sLife = 3.5; }

          pushSkidSegment(car._prevRearLX, car._prevRearLY, rlx, rly, sCol, sLife);
          pushSkidSegment(car._prevRearRX, car._prevRearRY, rrx, rry, sCol, sLife);
          car._prevRearLX = rlx;
          car._prevRearLY = rly;
          car._prevRearRX = rrx;
          car._prevRearRY = rry;
        }
      } else {
        car._prevRearLX = rlx;
        car._prevRearLY = rly;
        car._prevRearRX = rrx;
        car._prevRearRY = rry;
        car._hasPrevSkid = true;
      }
    } else {
      car._hasPrevSkid = false;
    }

    if (car._airborne) return;

    car._particleAccum += stepPx * (0.24 + absDrift * 1.65);
    if (car.specialFlag === 'PUDDLE') car._particleAccum += stepPx * 0.75;

    while (car._particleAccum >= 3.0) {
      car._particleAccum -= 3.0;
      var side = fastRand() < 0.5 ? 1 : -1;
      var px = side > 0 ? rrx : rlx;
      var py = side > 0 ? rry : rly;
      var kickVx = -cosA * (16 + fastRand() * 20) + (fastRand() - 0.5) * 18;
      var kickVy = -sinA * (16 + fastRand() * 20) + (fastRand() - 0.5) * 18;

      if (car.specialFlag === 'PUDDLE') {
        var latVx = -sinA * side * (22 + fastRand() * 22);
        var latVy = cosA * side * (22 + fastRand() * 22);
        spawnParticle(0, px, py, 0.5, latVx * 0.7, latVy * 0.7, 12 + fastRand() * 12, 2.8, 8, 0.45);
        spawnParticle(1, px, py, 1.8, latVx, latVy, 20 + fastRand() * 16, 2.4, 9, 0.50);
      } else if (surfId === SURF_GRAVEL) {
        spawnParticle(0, px, py, 0.4, kickVx, kickVy, 7 + fastRand() * 9, 2.4, 2, 0.52);
        if (absDrift > 0.12 || car._pxSpeed > 115) {
          spawnParticle(1, px, py, 1.5, kickVx * 0.65, kickVy * 0.65, 13 + fastRand() * 12, 3.0, 3, 0.72);
        }
      } else if (surfId === SURF_DIRT) {
        spawnParticle(0, px, py, 0.4, kickVx, kickVy, 7 + fastRand() * 10, 2.5, 4, 0.56);
        if (absDrift > 0.10 || car._pxSpeed > 108) {
          spawnParticle(1, px, py, 1.5, kickVx * 0.65, kickVy * 0.65, 14 + fastRand() * 12, 3.2, 5, 0.76);
        }
      } else if (surfId === SURF_MUD) {
        spawnParticle(0, px, py, 0.5, kickVx * 1.1, kickVy * 1.1, 12 + fastRand() * 13, 2.5, 7, 0.48);
      } else if ((surfId === SURF_TARMAC || surfId === SURF_COBBLE) && (absDrift > 0.15 || (car.braking && car._pxSpeed > 110))) {
        // Dense dynamic tire drift smoke plumes
        spawnParticle(0, px, py, 0.6, kickVx * 0.45, kickVy * 0.45, 9 + fastRand() * 8, 2.8 + absDrift * 2.0, 10, 0.55);
        if (absDrift > 0.28) {
          spawnParticle(1, px, py, 1.6, kickVx * 0.35, kickVy * 0.35, 12 + fastRand() * 8, 3.2, 10, 0.62);
        }
      }
    }

    // Catch-up Nitro Booster cyan-white exhaust sparks & speed trail!
    if (car.boosting) {
      var bSide = fastRand() < 0.5 ? 3.4 : -3.4;
      var bxEx = car.x - cosA * 15.6 - sinA * bSide;
      var byEx = car.y - sinA * 15.6 + cosA * bSide;
      spawnParticle(1, bxEx, byEx, 2.0, -cosA * 56 + (fastRand() - 0.5) * 14, -sinA * 56 + (fastRand() - 0.5) * 14, 5, 2.4, fastRand() < 0.4 ? 18 : 17, 0.24);
    } else if (car._backfireTimer > 0.04 && fastRand() < 0.5) {
      var exX = car.x - cosA * 15.4;
      var exY = car.y - sinA * 15.4;
      spawnParticle(1, exX, exY, 2.0, -cosA * 38 + (fastRand() - 0.5) * 10, -sinA * 38 + (fastRand() - 0.5) * 10, 5, 2.1, 11, 0.18);
    }
  }

  // ---------------------------------------------------------------------------
  // Zero-GC 720p Car Renderer (Shadow, Headlights, Sprite, Wheels, Mud, Flames)
  // ---------------------------------------------------------------------------
  function renderSingleCar(car, ctx) {
    if (!ctx) return;
    ensureCarFramesBuilt(null);

    var cosA = Math.cos(car.visualAngle);
    var sinA = Math.sin(car.visualAngle);
    var isLit = Boolean(world.isNightOrTunnel || car.surface === 'tunnel');

    var bodyLift = car.z + car._chatterOffset + car._squatSpring;
    var pitchShiftX = (cosA * car._pitch * 1.1 - sinA * car._roll * 1.0);
    var pitchShiftY = (sinA * car._pitch * 1.1 + cosA * car._roll * 1.0) - Math.abs(car._pitch) * 0.5;

    var bx = car.x + pitchShiftX;
    var by = car.y - bodyLift + pitchShiftY;

    // 1. Detached Ground Shadow (2x scaled, stays on road during Monte Faito Jump)
    var shadowScale = car.z > 0.2 ? Math.max(0.55, 1.0 - car.z * 0.04) : 1.0;
    ctx.globalAlpha = car.z > 0.2 ? 0.24 : 0.36;
    ctx.fillStyle = '#121010';
    var sw = (26 * shadowScale) | 0;
    var sh = (16 * shadowScale) | 0;
    ctx.fillRect((car.x - sw * 0.5 + 2) | 0, (car.y - sh * 0.5 + 3) | 0, sw, sh);
    ctx.globalAlpha = 1;

    // 2. Night / Tunnel Twin Headlight Cones & Red Tail Trails (2x scaled)
    if (isLit) {
      drawHeadlightConesAndTailTrails(ctx, bx, by, cosA, sinA, car._pxSpeed);
    }

    // 2B. Catch-Up Nitro Booster Cyan Underglow Halo
    if (car.boosting) {
      var haloX = bx - cosA * 14.0;
      var haloY = by - sinA * 14.0;
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#00e5ff';
      ctx.fillRect((haloX - 7) | 0, (haloY - 5) | 0, 14, 10);
      ctx.globalAlpha = 1;
    }

    // 3. Pre-Baked 64-Angle Crisp 2x High-Detail 2.5D Pixel Body Sprite (56x56)
    var normAng = car.visualAngle % TWO_PI;
    if (normAng < 0) normAng += TWO_PI;
    var angIdx = ((normAng / TWO_PI) * ANGLE_STEPS + 0.5) | 0;
    if (angIdx >= ANGLE_STEPS) angIdx = 0;
    var frameCanvas = cachedCarFrames[car._idx][angIdx];
    if (frameCanvas && frameCanvas.width > 0 && frameCanvas.height > 0) {
      ctx.drawImage(
        frameCanvas,
        (bx - CAR_FRAME_HALF + 0.5) | 0,
        (by - CAR_FRAME_HALF - 0.5) | 0
      );
    }

    // 4. Rotating Wheel Tread Ticks & Glowing Orange Brake Discs Under Heavy Braking (2x scaled)
    var treadTick = ((car._wheelPhase * 2.0) | 0) & 1;
    for (var w = 0; w < 4; w++) {
      var wlx = WHEEL_LX[w];
      var wly = WHEEL_LY[w];
      var wx = (bx + cosA * wlx - sinA * wly) | 0;
      var wy = (by + sinA * wlx + cosA * wly + 1.0) | 0;

      ctx.fillStyle = treadTick ? '#141518' : '#323740';
      ctx.fillRect(wx, wy, 2, 2);

      if (car.braking && car._pxSpeed > 32) {
        ctx.fillStyle = w < 2 ? '#ff7b1c' : '#e85217';
        ctx.fillRect(wx, wy, 2, 2);
      }
    }

    // 5. Cumulative Lower-Body Mud & Quarry Dust Pixels (2x scaled)
    if (car.dirtLevel > 0.06) {
      var numSpecks = (car.dirtLevel * 12) | 0;
      for (var m = 0; m < numSpecks; m++) {
        var mlX = MUD_DX[m];
        var mlY = MUD_DY[m];
        var mx = (bx + cosA * mlX - sinA * mlY) | 0;
        var my = (by + sinA * mlX + cosA * mlY + 1.0) | 0;
        ctx.fillStyle = MUD_SPECKLE_COLS[(m + car._idx) & 3];
        ctx.fillRect(mx, my, 2, 1);
      }
    }

    // 6. Bright Red Multi-LED Brake Lights + Center Rain Light + Ground Glow (2x scaled)
    if (car.braking) {
      var bl1x = (bx - cosA * 14.4 + sinA * 5.2) | 0;
      var bl1y = (by - sinA * 14.4 - cosA * 5.2) | 0;
      var bl2x = (bx - cosA * 14.4 - sinA * 5.2) | 0;
      var bl2y = (by - sinA * 14.4 + cosA * 5.2) | 0;
      var blcx = (bx - cosA * 14.8) | 0;
      var blcy = (by - sinA * 14.8) | 0;

      ctx.globalAlpha = 0.38;
      ctx.fillStyle = '#ff1f1f';
      ctx.fillRect(bl1x - 2, bl1y - 2, 5, 5);
      ctx.fillRect(bl2x - 2, bl2y - 2, 5, 5);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ff3b30';
      ctx.fillRect(bl1x - 1, bl1y - 1, 2, 2);
      ctx.fillRect(bl2x - 1, bl2y - 1, 2, 2);
      ctx.fillStyle = '#ffb3ad';
      ctx.fillRect(bl1x, bl1y, 1, 1);
      ctx.fillRect(bl2x, bl2y, 1, 1);
      ctx.fillStyle = '#ff2a2a';
      ctx.fillRect(blcx, blcy, 2, 2);
    }

    // 7. Catch-Up NITRO BOOSTER Twin Electric-Cyan Jet Flames (or Anti-Lag Backfire Pop!)
    if (car.boosting) {
      var flicker = 9.0 + (((car._wheelPhase * 9.0) | 0) & 3) * 2.2;
      for (var bp = -1; bp <= 1; bp += 2) {
        var bOff = bp * 3.4;
        var be0x = bx - cosA * 15.2 - sinA * bOff;
        var be0y = by - sinA * 15.2 + cosA * bOff;
        var beMidX = be0x - cosA * (flicker * 0.55);
        var beMidY = be0y - sinA * (flicker * 0.55);
        var beTipX = be0x - cosA * flicker;
        var beTipY = be0y - sinA * flicker;

        // Outer electric-cyan jet plume
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(be0x, be0y);
        ctx.lineTo(beTipX, beTipY);
        ctx.stroke();

        // Inner white-hot core jet
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(be0x, be0y);
        ctx.lineTo(beMidX, beMidY);
        ctx.stroke();

        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect((beTipX - 1) | 0, (beTipY - 1) | 0, 2, 2);
      }
      ctx.lineWidth = 1;
    } else if (car._backfireTimer > 0) {
      var popLen = car._backfireTimer > 0.06 ? 6.5 : 4.0;
      for (var p = -1; p <= 1; p += 2) {
        var pOff = p * 3.4;
        var ex0x = bx - cosA * 15.2 - sinA * pOff;
        var ex0y = by - sinA * 15.2 + cosA * pOff;
        var ex1x = ex0x - cosA * popLen;
        var ex1y = ex0y - sinA * popLen;

        ctx.fillStyle = '#ff6a14';
        ctx.fillRect((ex1x - 1) | 0, (ex1y - 1) | 0, 3, 3);
        ctx.fillStyle = '#fff5c0';
        ctx.fillRect((ex0x - 0.5) | 0, (ex0y - 0.5) | 0, 2, 2);
      }
    }
  }

  function drawHeadlightConesAndTailTrails(ctx, bx, by, cosA, sinA, pxSpeed) {
    var beamLen = 46.0;
    var beamSpread = 13.0;
    for (var s = -1; s <= 1; s += 2) {
      var sideOff = s * 4.4;
      var lx0 = bx + cosA * 14.4 - sinA * sideOff;
      var ly0 = by + sinA * 14.4 + cosA * sideOff;
      var tipX = lx0 + cosA * beamLen;
      var tipY = ly0 + sinA * beamLen;
      var wOff = beamSpread * 0.55;

      ctx.globalAlpha = 0.17;
      ctx.fillStyle = '#ffe596';
      ctx.beginPath();
      ctx.moveTo(lx0, ly0);
      ctx.lineTo(tipX - sinA * wOff, tipY + cosA * wOff);
      ctx.lineTo(tipX + sinA * wOff, tipY - cosA * wOff);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#fff9d6';
      ctx.beginPath();
      ctx.moveTo(lx0, ly0);
      ctx.lineTo(lx0 + cosA * 24 - sinA * 3.2, ly0 + sinA * 24 + cosA * 3.2);
      ctx.lineTo(lx0 + cosA * 24 + sinA * 3.2, ly0 + sinA * 24 - cosA * 3.2);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#fffbe6';
      ctx.fillRect((lx0 - 1) | 0, (ly0 - 1) | 0, 3, 3);
    }

    var trailLen = Math.min(18.0, 5.0 + pxSpeed * 0.08);
    for (var t = -1; t <= 1; t += 2) {
      var tOff = t * 5.2;
      var tx0 = bx - cosA * 14.4 - sinA * tOff;
      var ty0 = by - sinA * 14.4 + cosA * tOff;
      var tx1 = tx0 - cosA * trailLen;
      var ty1 = ty0 - sinA * trailLen;

      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = '#ff2424';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tx0, ty0);
      ctx.lineTo(tx1, ty1);
      ctx.stroke();

      ctx.globalAlpha = 0.88;
      ctx.fillStyle = '#ff5959';
      ctx.fillRect((tx0 - 0.5) | 0, (ty0 - 0.5) | 0, 2, 2);
    }
    ctx.lineWidth = 1;
    ctx.globalAlpha = 1;
  }

  // ---------------------------------------------------------------------------
  // 720p Y-Sorted Foreground Occlusion Entities & Fallback Ground/Air FX Pass
  // ---------------------------------------------------------------------------
  function createPropEntity(sim, id, propKey, x, y, yBase, ox, oy, extraKind) {
    var animTime = 0;
    return {
      id: id,
      type: propKey,
      x: x,
      y: y,
      yBase: yBase,
      update: function (dt, elapsed) {
        stepDirectorIfNeeded(sim, dt, elapsed);
        animTime = elapsed !== undefined ? elapsed : (animTime + dt);
      },
      render: function (ctx) {
        if (!ctx) return;
        var sprite = cachedProps[propKey];
        var dx = (x - ox) | 0;
        var dy = (yBase - oy) | 0;
        if (sprite && sprite.width > 0 && sprite.height > 0) {
          ctx.drawImage(sprite, dx, dy);
        }

        if (extraKind === 1) {
          // start_gantry: 5 LED Racing 3-2-1-GO launch countdown lights
          var cd = sim._nextLaunchCountdown;
          for (var li = 0; li < 5; li++) {
            var litCol = null;
            if (cd < 0 || (cd > 2.6 && cd < 3.1)) {
              litCol = '#2be867';
            } else if (cd <= 2.5 && cd > 0.05) {
              var stagesLit = 5 - ((cd * 2.0) | 0);
              if (li < stagesLit) {
                litCol = cd < 0.75 ? '#ffbe2e' : '#ff2e2e';
              }
            } else if (cd >= 0 && cd <= 0.05) {
              litCol = '#2be867';
            }
            if (litCol) {
              ctx.fillStyle = litCol;
              ctx.fillRect(dx + 17 + li * 4, dy + 14, 3, 3);
            }
          }
        } else if (extraKind === 2) {
          // finish_gantry: golden strobe & photo-finish flash when cars cross Flying Finish
          if (sim._finishFlashTimer > 0 || sim.podiumActive) {
            var blink = (((animTime * 14) | 0) & 1) === 0;
            ctx.fillStyle = blink ? '#fff8cc' : '#f2c94c';
            ctx.fillRect(dx + 12, dy + 7, 2, 10);
            ctx.fillRect(dx + 38, dy + 7, 2, 10);
          }
        } else if (extraKind === 3) {
          // autostrada_gantry: alternating amber Italian motorway warning beacons
          var phase = ((animTime * 3.2) | 0) & 1;
          ctx.fillStyle = phase ? '#ffb82e' : '#4a3512';
          ctx.fillRect(dx + 15, dy + 14, 2, 2);
          ctx.fillStyle = phase ? '#4a3512' : '#ffb82e';
          ctx.fillRect(dx + 32, dy + 14, 2, 2);
        } else if (extraKind === 4) {
          // oldtown_arch: fluttering Neapolitan overhead laundry on Vicolo Bucato clothesline
          var sway = (((animTime * 2.6) | 0) & 1);
          ctx.fillStyle = '#f5f2eb';
          ctx.fillRect(dx + 16 + sway, dy + 25, 4, 6);
          ctx.fillStyle = '#2673c4';
          ctx.fillRect(dx + 22, dy + 25, 4, 5 - sway);
          ctx.fillStyle = '#d9382e';
          ctx.fillRect(dx + 28 - sway, dy + 25, 3, 5);
          ctx.fillStyle = '#f2c94c';
          ctx.fillRect(dx + 33, dy + 25, 4, 4 + sway);
        }
      }
    };
  }

  // ---------------------------------------------------------------------------
  // PixelCity Engine Contract Exports: world.buildSprites & world.createEntities
  // ---------------------------------------------------------------------------
  world.buildSprites = function (atlas, cfg) {
    ensureCarFramesBuilt(atlas);
    buildStartGantrySprite(atlas);
    buildFinishGantrySprite(atlas);
    buildMountainTunnelSprite(atlas);
    buildAmalfiTunnelSprite(atlas);
    buildRomanAqueductSprite(atlas);
    buildAutostradaGantrySprite(atlas, 'autostrada_gantry_w', false);
    buildAutostradaGantrySprite(atlas, 'autostrada_gantry_e', true);
    buildOldTownArchSprite(atlas);
    buildUmbrellaPineSprite(atlas);
  };

  world.createEntities = function (EntityFactory, cfg) {
    if (!hasValidCarFrames() || !cachedProps.start_gantry || cachedProps.start_gantry.width === 0) {
      world.buildSprites(null, cfg);
    }

    var sim = createRallySimulation(cfg);

    world.rallySim = {
      cars: sim.cars,
      trackTable: sim.trackTable,
      trackSamples: sim.trackSamples,
      trackOutlinePts: sim.trackOutlinePts,
      get heatNumber() { return sim.heatNumber; },
      set heatNumber(v) { sim.heatNumber = v; },
      get podiumActive() { return sim.podiumActive; },
      set podiumActive(v) { sim.podiumActive = v; },
      get podiumWinner() { return sim.podiumWinner; },
      set podiumWinner(v) { sim.podiumWinner = v; },
      renderSkidMarks: function (ctx) {
        sim._skidsDrawnThisStep = true;
        renderSkidMarksImpl(ctx);
      },
      renderParticlesBehind: function (ctx) {
        sim._externalBehindCalled = true;
        sim._behindDrawnThisStep = true;
        renderParticlesLayerImpl(ctx, 0);
      },
      renderParticlesAbove: function (ctx) {
        sim._externalAboveCalled = true;
        sim._aboveDrawnThisStep = true;
        renderParticlesLayerImpl(ctx, 1);
      }
    };

    var entities = [];

    // Ground-level Zero-GC Skid Marks & Low Tire-Spray Layer (renders beneath cars & props)
    entities.push({
      id: 'napoli_rally_ground_fx',
      x: 640,
      y: 0,
      yBase: -100,
      update: function (dt, elapsed) {
        stepDirectorIfNeeded(sim, dt, elapsed);
      },
      render: function (ctx) {
        if (!sim._skidsDrawnThisStep) {
          sim._skidsDrawnThisStep = true;
          renderSkidMarksImpl(ctx);
        }
        if (!sim._externalBehindCalled && !sim._behindDrawnThisStep) {
          sim._behindDrawnThisStep = true;
          renderParticlesLayerImpl(ctx, 0);
        }
      }
    });

    // 5 Racing Cars (#01-#05), dynamically Y-sorted every frame by yBase
    for (var i = 0; i < sim.cars.length; i++) {
      entities.push(sim.cars[i]);
    }

    // 8 Required 720p Y-Sorted Foreground Occlusion Entities + 2 Foreground Umbrella Pines
    entities.push(createPropEntity(sim, 'start_gantry',        'start_gantry',        605, 592, 601, 26, 50, 1));
    entities.push(createPropEntity(sim, 'finish_gantry',       'finish_gantry',       530, 592, 601, 26, 50, 2));
    entities.push(createPropEntity(sim, 'mtn_tunnel',          'mtn_tunnel',          838, 176, 185, 34, 50, 0));
    entities.push(createPropEntity(sim, 'amalfi_tunnel',       'amalfi_tunnel',       162, 298, 307, 30, 50, 0));
    entities.push(createPropEntity(sim, 'roman_aqueduct',      'roman_aqueduct',      688, 170, 179, 28, 50, 0));
    entities.push(createPropEntity(sim, 'autostrada_gantry_w', 'autostrada_gantry_w', 890, 621, 630, 24, 46, 3));
    entities.push(createPropEntity(sim, 'autostrada_gantry_e', 'autostrada_gantry_e', 1060, 624, 633, 24, 46, 3));
    entities.push(createPropEntity(sim, 'oldtown_arch',        'oldtown_arch',        482, 362, 370, 27, 50, 4));
    entities.push(createPropEntity(sim, 'umbrella_pine_faito', 'umbrella_pine_fg',    1134, 159, 162, 22, 46, 0));
    entities.push(createPropEntity(sim, 'umbrella_pine_parco', 'umbrella_pine_fg',    122, 536, 540, 22, 46, 0));

    // High Dust Plumes / Splash Mist / Podium Confetti Fallback Pass
    entities.push({
      id: 'napoli_rally_air_fx',
      x: 640,
      y: 720,
      yBase: 9999,
      update: function (dt, elapsed) {
        stepDirectorIfNeeded(sim, dt, elapsed);
      },
      render: function (ctx) {
        if (!sim._externalAboveCalled && !sim._aboveDrawnThisStep) {
          sim._aboveDrawnThisStep = true;
          renderParticlesLayerImpl(ctx, 1);
        }
      }
    });

    return entities;
  };
})();
