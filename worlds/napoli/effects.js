(function () {
  'use strict';

  var root = typeof window !== 'undefined' ? window : globalThis;
  var PixelCity = (root.PixelCity = root.PixelCity || {});
  PixelCity.Worlds = PixelCity.Worlds || {};
  var world = (PixelCity.Worlds.napoli = PixelCity.Worlds.napoli || {});

  var WORLD_W = 1280;
  var WORLD_H = 720;
  var HUD_W = 640;
  var HUD_H = 360;

  // =========================================================================
  // 1. STRICT ZERO-GC PRE-ALLOCATED STRING LOOKUP TABLES
  // =========================================================================
  var INT_STR = new Array(1000);
  var PCT_STR = new Array(101);
  var GRIP_STR = new Array(101);
  var COND_STR = new Array(101);
  var DIRT_STR = new Array(101);
  var CAR_BADGE_STR = new Array(10);
  var CAR_BTN_STR = new Array(10);
  var HEAT_STR = new Array(100);
  var RANK_STR = ['P1', 'P2', 'P3', 'P4', 'P5'];
  var GEAR_STR = ['GN', 'G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'GR'];
  var LAP_STR = ['L1/2', 'L2/2', 'FIN'];
  var TIME_TENTHS_STR = new Array(6000);
  var DELTA_PLUS_STR = new Array(3000);
  var DELTA_MINUS_STR = new Array(1000);

  (function initLookupTables() {
    var i, mins, secs, tenths, whole;
    for (i = 0; i < 1000; i++) {
      INT_STR[i] = '' + i;
    }
    for (i = 0; i <= 100; i++) {
      PCT_STR[i] = i + '%';
      GRIP_STR[i] = 'GRIP ' + i + '%';
      COND_STR[i] = 'COND ' + i + '%';
      DIRT_STR[i] = 'DIRT ' + i + '%';
    }
    for (i = 0; i < 10; i++) {
      CAR_BADGE_STR[i] = '#0' + i;
      CAR_BTN_STR[i] = 'CAR #0' + i;
    }
    for (i = 0; i < 100; i++) {
      HEAT_STR[i] = 'HT ' + (i < 1 ? 1 : i);
    }
    for (i = 0; i < 6000; i++) {
      tenths = i % 10;
      whole = (i / 10) | 0;
      secs = whole % 60;
      mins = (whole / 60) | 0;
      TIME_TENTHS_STR[i] =
        mins + ':' + (secs < 10 ? '0' + secs : secs) + '.' + tenths;
    }
    for (i = 0; i < 3000; i++) {
      tenths = i % 10;
      whole = (i / 10) | 0;
      DELTA_PLUS_STR[i] = '+' + whole + '.' + tenths + 'S';
    }
    for (i = 0; i < 1000; i++) {
      tenths = i % 10;
      whole = (i / 10) | 0;
      DELTA_MINUS_STR[i] = '-' + whole + '.' + tenths + 'S';
    }
  })();

  // =========================================================================
  // 2. FULL-ASCII 3x5 & 4x6 BITMAP PIXEL FONT (ZERO MISSING GLYPHS)
  // =========================================================================
  var FONT_3X5 = new Uint8Array(128 * 5);
  var FONT_4X6 = new Uint8Array(128 * 6);

  function def3x5(ch, r0, r1, r2, r3, r4) {
    var c = ch.charCodeAt(0) * 5;
    FONT_3X5[c] = r0;
    FONT_3X5[c + 1] = r1;
    FONT_3X5[c + 2] = r2;
    FONT_3X5[c + 3] = r3;
    FONT_3X5[c + 4] = r4;
  }

  function def4x6(ch, r0, r1, r2, r3, r4, r5) {
    var c = ch.charCodeAt(0) * 6;
    FONT_4X6[c] = r0;
    FONT_4X6[c + 1] = r1;
    FONT_4X6[c + 2] = r2;
    FONT_4X6[c + 3] = r3;
    FONT_4X6[c + 4] = r4;
    FONT_4X6[c + 5] = r5;
  }

  (function initBitmapFonts() {
    // 3x5 Glyphs (3-bit rows: 4=left, 2=mid, 1=right)
    def3x5(' ', 0, 0, 0, 0, 0);
    def3x5('0', 7, 5, 5, 5, 7);
    def3x5('1', 2, 6, 2, 2, 7);
    def3x5('2', 7, 1, 7, 4, 7);
    def3x5('3', 7, 1, 3, 1, 7);
    def3x5('4', 5, 5, 7, 1, 1);
    def3x5('5', 7, 4, 7, 1, 7);
    def3x5('6', 7, 4, 7, 5, 7);
    def3x5('7', 7, 1, 2, 2, 2);
    def3x5('8', 7, 5, 7, 5, 7);
    def3x5('9', 7, 5, 7, 1, 7);

    def3x5('A', 2, 5, 7, 5, 5);
    def3x5('B', 6, 5, 6, 5, 6);
    def3x5('C', 3, 4, 4, 4, 3);
    def3x5('D', 6, 5, 5, 5, 6);
    def3x5('E', 7, 4, 6, 4, 7);
    def3x5('F', 7, 4, 6, 4, 4);
    def3x5('G', 3, 4, 5, 5, 3);
    def3x5('H', 5, 5, 7, 5, 5);
    def3x5('I', 7, 2, 2, 2, 7);
    def3x5('J', 1, 1, 1, 5, 2);
    def3x5('K', 5, 5, 6, 5, 5);
    def3x5('L', 4, 4, 4, 4, 7);
    def3x5('M', 5, 7, 7, 5, 5);
    def3x5('N', 5, 7, 7, 7, 5);
    def3x5('O', 2, 5, 5, 5, 2);
    def3x5('P', 6, 5, 6, 4, 4);
    def3x5('Q', 2, 5, 5, 7, 3);
    def3x5('R', 6, 5, 6, 5, 5);
    def3x5('S', 3, 4, 2, 1, 6);
    def3x5('T', 7, 2, 2, 2, 2);
    def3x5('U', 5, 5, 5, 5, 7);
    def3x5('V', 5, 5, 5, 5, 2);
    def3x5('W', 5, 5, 7, 7, 5);
    def3x5('X', 5, 5, 2, 5, 5);
    def3x5('Y', 5, 5, 2, 2, 2);
    def3x5('Z', 7, 1, 2, 4, 7);

    def3x5('.', 0, 0, 0, 0, 2);
    def3x5(',', 0, 0, 0, 2, 4);
    def3x5(':', 0, 2, 0, 2, 0);
    def3x5('+', 0, 2, 7, 2, 0);
    def3x5('-', 0, 0, 7, 0, 0);
    def3x5('/', 1, 1, 2, 4, 4);
    def3x5('%', 5, 1, 2, 4, 5);
    def3x5('#', 5, 7, 5, 7, 5);
    def3x5('!', 2, 2, 2, 0, 2);
    def3x5('?', 6, 1, 2, 0, 2);
    def3x5('(', 2, 4, 4, 4, 2);
    def3x5(')', 2, 1, 1, 1, 2);
    def3x5("'", 2, 2, 0, 0, 0);
    def3x5('_', 0, 0, 0, 0, 7);
    def3x5('=', 0, 7, 0, 7, 0);

    // 4x6 Glyphs (4-bit rows: 8, 4, 2, 1)
    def4x6(' ', 0, 0, 0, 0, 0, 0);
    def4x6('0', 6, 9, 9, 9, 9, 6);
    def4x6('1', 2, 6, 2, 2, 2, 7);
    def4x6('2', 6, 9, 1, 6, 8, 15);
    def4x6('3', 14, 1, 6, 1, 1, 14);
    def4x6('4', 9, 9, 9, 15, 1, 1);
    def4x6('5', 15, 8, 14, 1, 1, 14);
    def4x6('6', 6, 8, 14, 9, 9, 6);
    def4x6('7', 15, 1, 2, 4, 4, 4);
    def4x6('8', 6, 9, 6, 9, 9, 6);
    def4x6('9', 6, 9, 9, 7, 1, 6);

    def4x6('A', 6, 9, 9, 15, 9, 9);
    def4x6('B', 14, 9, 14, 9, 9, 14);
    def4x6('C', 6, 9, 8, 8, 9, 6);
    def4x6('D', 14, 9, 9, 9, 9, 14);
    def4x6('E', 15, 8, 14, 8, 8, 15);
    def4x6('F', 15, 8, 14, 8, 8, 8);
    def4x6('G', 6, 9, 8, 11, 9, 7);
    def4x6('H', 9, 9, 15, 9, 9, 9);
    def4x6('I', 7, 2, 2, 2, 2, 7);
    def4x6('J', 3, 1, 1, 1, 9, 6);
    def4x6('K', 9, 10, 12, 10, 9, 9);
    def4x6('L', 8, 8, 8, 8, 8, 15);
    def4x6('M', 9, 15, 15, 9, 9, 9);
    def4x6('N', 9, 13, 15, 11, 9, 9);
    def4x6('O', 6, 9, 9, 9, 9, 6);
    def4x6('P', 14, 9, 9, 14, 8, 8);
    def4x6('Q', 6, 9, 9, 11, 7, 1);
    def4x6('R', 14, 9, 9, 14, 10, 9);
    def4x6('S', 7, 8, 6, 1, 1, 14);
    def4x6('T', 15, 4, 4, 4, 4, 4);
    def4x6('U', 9, 9, 9, 9, 9, 6);
    def4x6('V', 9, 9, 9, 9, 6, 6);
    def4x6('W', 9, 9, 9, 15, 15, 9);
    def4x6('X', 9, 9, 6, 6, 9, 9);
    def4x6('Y', 9, 9, 6, 2, 2, 2);
    def4x6('Z', 15, 1, 2, 4, 8, 15);

    def4x6('.', 0, 0, 0, 0, 0, 4);
    def4x6(',', 0, 0, 0, 0, 4, 8);
    def4x6(':', 0, 4, 0, 0, 4, 0);
    def4x6('+', 0, 4, 14, 4, 0, 0);
    def4x6('-', 0, 0, 14, 0, 0, 0);
    def4x6('/', 1, 2, 2, 4, 4, 8);
    def4x6('%', 9, 2, 2, 4, 4, 9);
    def4x6('#', 10, 15, 10, 10, 15, 10);
    def4x6('!', 4, 4, 4, 4, 0, 4);
    def4x6('?', 6, 9, 2, 4, 0, 4);
    def4x6('(', 2, 4, 4, 4, 4, 2);
    def4x6(')', 4, 2, 2, 2, 2, 4);
    def4x6("'", 4, 4, 0, 0, 0, 0);
    def4x6('_', 0, 0, 0, 0, 0, 15);
    def4x6('=', 0, 15, 0, 15, 0, 0);
  })();

  function drawCharCode3x5(ctx, code, cx, cy, s) {
    if (code >= 97 && code <= 122) code -= 32;
    if (code < 0 || code > 127) code = 63;
    var base = code * 5;
    var r, bits;
    for (r = 0; r < 5; r++) {
      bits = FONT_3X5[base + r];
      if (bits) {
        if (bits & 4) ctx.fillRect(cx, cy + r * s, s, s);
        if (bits & 2) ctx.fillRect(cx + s, cy + r * s, s, s);
        if (bits & 1) ctx.fillRect(cx + 2 * s, cy + r * s, s, s);
      }
    }
  }

  function drawText3x5(ctx, str, x, y, color, scale, maxChars) {
    if (!str) return;
    var s = scale || 1;
    var len = str.length;
    if (maxChars && maxChars < len) len = maxChars;
    var cx = x | 0;
    var cy = y | 0;
    var step = 4 * s;
    var i, code;
    ctx.fillStyle = '#060910';
    for (i = 0; i < len; i++) {
      code = str.charCodeAt(i);
      drawCharCode3x5(ctx, code, cx + i * step + s, cy + s, s);
    }
    ctx.fillStyle = color;
    for (i = 0; i < len; i++) {
      code = str.charCodeAt(i);
      drawCharCode3x5(ctx, code, cx + i * step, cy, s);
    }
  }

  function drawText3x5Right(ctx, str, rightX, y, color, scale) {
    if (!str) return;
    var s = scale || 1;
    var w = str.length * 4 * s - s;
    drawText3x5(ctx, str, rightX - w, y, color, s, 0);
  }

  function drawText4x6(ctx, str, x, y, color, scale, maxChars) {
    if (!str) return;
    var s = scale || 1;
    var len = str.length;
    if (maxChars && maxChars < len) len = maxChars;
    var sx = x | 0;
    var cy = y | 0;
    var step = 5 * s;
    var i, code, base, r, bits, cx;
    ctx.fillStyle = '#060910';
    for (i = 0; i < len; i++) {
      code = str.charCodeAt(i);
      if (code >= 97 && code <= 122) code -= 32;
      if (code < 0 || code > 127) code = 63;
      base = code * 6;
      cx = sx + i * step + s;
      for (r = 0; r < 6; r++) {
        bits = FONT_4X6[base + r];
        if (bits) {
          if (bits & 8) ctx.fillRect(cx, cy + r * s + s, s, s);
          if (bits & 4) ctx.fillRect(cx + s, cy + r * s + s, s, s);
          if (bits & 2) ctx.fillRect(cx + 2 * s, cy + r * s + s, s, s);
          if (bits & 1) ctx.fillRect(cx + 3 * s, cy + r * s + s, s, s);
        }
      }
    }
    ctx.fillStyle = color;
    for (i = 0; i < len; i++) {
      code = str.charCodeAt(i);
      if (code >= 97 && code <= 122) code -= 32;
      if (code < 0 || code > 127) code = 63;
      base = code * 6;
      cx = sx + i * step;
      for (r = 0; r < 6; r++) {
        bits = FONT_4X6[base + r];
        if (bits) {
          if (bits & 8) ctx.fillRect(cx, cy + r * s, s, s);
          if (bits & 4) ctx.fillRect(cx + s, cy + r * s, s, s);
          if (bits & 2) ctx.fillRect(cx + 2 * s, cy + r * s, s, s);
          if (bits & 1) ctx.fillRect(cx + 3 * s, cy + r * s, s, s);
        }
      }
    }
  }

  function drawText4x6Right(ctx, str, rightX, y, color, scale) {
    if (!str) return;
    var s = scale || 1;
    var w = str.length * 5 * s - s;
    drawText4x6(ctx, str, rightX - w, y, color, s, 0);
  }

  // =========================================================================
  // 3. SINGLETON OFFSCREEN HUD CANVAS (640x360)
  // =========================================================================
  var hudCanvas = null;
  var hudCtx = null;
  if (typeof document !== 'undefined' && document.createElement) {
    hudCanvas = document.createElement('canvas');
    hudCanvas.width = HUD_W;
    hudCanvas.height = HUD_H;
    hudCtx = hudCanvas.getContext('2d');
    if (hudCtx) hudCtx.imageSmoothingEnabled = false;
  }

  // =========================================================================
  // 4. PRE-ALLOCATED WORLD COORDINATE TABLES (1280x720)
  // =========================================================================

  // 6-Phase Continuous Dynamic Time & Weather Cycle (108s loop, 18s/phase)
  var PHASE_DURATION = 18.0;
  var CYCLE_DURATION = 108.0;
  var PHASE_NAMES = [
    'MORNING SUN',
    'HIGH NOON',
    'GOLDEN SUNSET',
    'ALPINE FOG',
    'RAIN SHOWER',
    'NIGHT STAGE'
  ];
  var WEATHER_NAMES = [
    'CLEAR',
    'SUNNY',
    'DUSK',
    'FOGGY',
    'HEAVY RAIN',
    'CLEAR NIGHT'
  ];
  var PHASE_GRIP = new Float32Array([1.0, 0.98, 0.96, 0.88, 0.76, 0.86]);
  var PHASE_WIND_X = new Float32Array([0.35, 0.25, 0.45, 0.85, 1.65, 0.3]);
  var PHASE_WIND_Y = new Float32Array([0.04, 0.02, 0.06, 0.14, 0.42, 0.05]);

  // 21 Warm Golden Architectural Floodlights (Pompeii Ruins + 13 Southern Italian Monuments)
  var FLOODLIGHT_COUNT = 38;
  var FLOODLIGHTS_XY = new Int16Array([
    598, 221, 688, 165, 759, 219, 1091, 451, 937, 349, 191, 468, 595, 471,
    678, 471, 476, 555, 739, 472, 821, 247, 397, 297, 1048, 257, 941, 456,
    275, 297, 276, 360, 68, 481, 279, 424, 788, 134, 392, 363, 169, 536,
    548, 152, 538, 464, 946, 258, 828, 322, 839, 412, 844, 502, 888, 684, 265, 476,
    1072, 372, 1152, 448, 1251, 504,
    764, 678, 426, 372, 612, 132, 1116, 202, 426, 440, 479, 434
  ]);

  // 8 Pompeii Kneeling Pith-Helmet Archaeologists
  var ARCH_COUNT = 8;
  var ARCH_XY = new Int16Array([
    598, 224, 759, 222, 1132, 452, 924, 356, 186, 470, 596, 474, 678, 474,
    344, 135
  ]);

  // 4 Street Cats with wagging tails
  var CAT_COUNT = 4;
  var CAT_XY = new Int16Array([277, 569, 311, 591, 578, 383, 208, 254]);
  var CAT_COLORS = ['#1e293b', '#ea580c', '#f8fafc', '#94a3b8'];

  // 5 Racing Service Park Team Tent Bays
  var TENT_COUNT = 5;
  var TENT_X = new Int16Array([556, 598, 640, 682, 724]);
  var TENT_Y = 558;
  var TEAM_COLORS = ['#d9382e', '#2667b8', '#f0ece1', '#e86a24', '#1f8a5b'];
  var TEAM_SHORT_DEFAULT = ['ROSSA', 'AZZURRO', 'BIANCO', 'VESUVIO', 'VERDE'];

  // 10 Italian Tricolore Flags
  var FLAG_COUNT = 10;
  var FLAGS_XY = new Int16Array([
    492, 312, 554, 302, 622, 344, 694, 326, 530, 578,
    645, 610, 254, 596, 392, 282, 762, 554, 108, 576
  ]);

  // 8 Official Racing Trackside Banners
  var BANNER_COUNT = 8;
  var BANNERS_XY = new Int16Array([
    218, 286, 514, 584, 752, 584, 902, 152,
    674, 156, 858, 204, 1082, 418, 368, 578
  ]);

  // 6 Old Town Overhead Laundry Lines (x1, y1, x2, y2) in x:475..735, y:295..395
  var LAUNDRY_COUNT = 6;
  var LAUNDRY_LINES = new Int16Array([
    482, 304, 518, 307,
    528, 328, 564, 325,
    582, 312, 618, 316,
    636, 342, 672, 339,
    684, 318, 724, 322,
    546, 372, 588, 375
  ]);
  var LAUNDRY_COLORS = ['#f8fafc', '#ef4444', '#38bdf8', '#fde047', '#f472b6', '#4ade80'];

  // 12 Reactive Trackside Photographers (x, y) + flash timer pool
  var PHOTO_COUNT = 12;
  var PHOTO_XY = new Int16Array([
    192, 284, 224, 318, 496, 348, 626, 212,
    706, 162, 906, 154, 936, 156, 1094, 428,
    846, 566, 518, 604, 636, 636, 164, 522
  ]);
  var photoFlashTimer = new Float32Array(PHOTO_COUNT);
  var photoCooldown = new Float32Array(PHOTO_COUNT);
  var photoAimAngle = new Float32Array(PHOTO_COUNT);

  // 36 Cheering Spectators waving team flags
  var SPEC_COUNT = 36;
  var SPEC_XY = new Int16Array([
    506, 574, 512, 574, 544, 574, 550, 574, 624, 638, 630, 638,
    658, 638, 664, 638, 742, 576, 748, 576, 186, 272, 194, 270,
    226, 328, 232, 330, 464, 344, 470, 344, 586, 392, 594, 392,
    668, 386, 676, 386, 892, 148, 898, 148, 942, 150, 948, 150,
    662, 174, 670, 174, 774, 212, 782, 212, 1066, 426, 1072, 426,
    956, 558, 964, 558, 348, 566, 356, 566, 154, 496, 160, 498
  ]);

  // 8 Hi-Vis Race Marshals with walkie-talkies
  var MARSHAL_COUNT = 8;
  var MARSHAL_XY = new Int16Array([
    176, 304, 236, 266, 512, 356, 698, 172,
    896, 168, 1044, 312, 822, 582, 538, 606
  ]);

  // 10 Campania Grazing Sheep (x: 335..390, y: 220..252)
  var SHEEP_COUNT = 10;
  var sheepHomeX = new Float32Array([340, 348, 355, 362, 370, 378, 386, 345, 360, 375]);
  var sheepHomeY = new Float32Array([225, 234, 223, 241, 228, 246, 233, 249, 250, 221]);
  var sheepX = new Float32Array(SHEEP_COUNT);
  var sheepY = new Float32Array(SHEEP_COUNT);
  var sheepVX = new Float32Array(SHEEP_COUNT);
  var sheepVY = new Float32Array(SHEEP_COUNT);
  var sheepDir = new Int8Array(SHEEP_COUNT);
  (function initSheep() {
    for (var i = 0; i < SHEEP_COUNT; i++) {
      sheepX[i] = sheepHomeX[i];
      sheepY[i] = sheepHomeY[i];
      sheepDir[i] = i % 2 === 0 ? 1 : -1;
    }
  })();

  // 24 Rippling Rain Puddles along the circuit
  var PUDDLE_COUNT = 24;
  var PUDDLE_XY = new Int16Array([
    196, 294, 214, 312, 182, 384, 174, 464,
    238, 568, 352, 584, 488, 590, 564, 592,
    662, 592, 794, 608, 928, 622, 1068, 596,
    1146, 504, 1118, 412, 1046, 304, 984, 212,
    914, 162, 824, 176, 704, 172, 608, 206,
    522, 292, 588, 352, 692, 356, 314, 236
  ]);

  // Pre-allocated Sea Wave Crests, Sparkles, Buoys & Extra Boats
  // Pre-allocated Western Coastline Beach Contour Table (y: 120..616, step 4 -> 125 rows, Strict Zero-GC)
  var WEST_SHORE_ROWS = 125;
  var WEST_SHORE_X = new Int16Array(WEST_SHORE_ROWS);
  (function initWestShoreTable() {
    for (var r = 0; r < WEST_SHORE_ROWS; r++) {
      var y = 120 + r * 4;
      var sx;
      if (y < 280) {
        var tn = (y - 118) / 162;
        sx = Math.round(86 - Math.sin(tn * Math.PI) * 18 - tn * 14);
      } else if (y <= 448) {
        var tc = (y - 364) / 84;
        sx = Math.round(72 - Math.max(0, 1 - tc * tc) * 20);
      } else if (y < 514) {
        var tt = (y - 448) / 66;
        sx = Math.round(74 + Math.sin(tt * Math.PI) * 20);
      } else {
        var ts = (y - 514) / 104;
        sx = Math.round(76 + ts * 20 - Math.sin(ts * Math.PI) * 8);
      }
      WEST_SHORE_X[r] = sx;
    }
  })();

  var WAVE_COUNT = 46;
  var WAVE_XY = new Int16Array(WAVE_COUNT * 2);
  var BUOY_COUNT = 9;
  var BUOY_XY = new Int16Array([
    86, 242, 92, 418, 62, 618, 256, 636, 358, 654,
    468, 638, 682, 692, 946, 696, 1168, 690
  ]);
  var BOAT_COUNT = 8;
  var BOAT_BASE_X = new Float32Array([46, 58, 284, 392, 446, 832, 1024, 1190]);
  var BOAT_BASE_Y = new Float32Array([208, 462, 634, 646, 630, 694, 700, 692]);
  var BOAT_TYPE = new Uint8Array([1, 0, 0, 1, 0, 1, 0, 1]); // 1=sailboat, 0=fishing boat
  var BOAT_SAIL_COLOR = ['#f8fafc', '#fde047', '#f8fafc', '#ef4444', '#38bdf8', '#f8fafc', '#fb923c', '#f8fafc'];

  (function initWaves() {
    var i = 0;
    var k;
    // Western Amalfi Sea (x: 0..115, y: 112..674)
    for (k = 0; k < 16; k++) {
      WAVE_XY[i++] = 12 + ((k * 37) % 92);
      WAVE_XY[i++] = 132 + k * 33;
    }
    // Harbor Basin (x: 230..498, y: 605..674)
    for (k = 0; k < 10; k++) {
      WAVE_XY[i++] = 246 + k * 24;
      WAVE_XY[i++] = 618 + ((k * 19) % 46);
    }
    // Southern Mediterranean Sea (x: 0..1280, y: 674..720)
    for (k = 0; k < 20; k++) {
      WAVE_XY[i++] = 28 + k * 62;
      WAVE_XY[i++] = 682 + ((k * 13) % 30);
    }
  })();

  // Swaying Canopy Clusters (Cypress, Olive, Lemon)
  var CANOPY_COUNT = 26;
  var CANOPY_XY = new Int16Array([
    144, 212, 152, 344, 148, 422, 248, 196, 282, 214,
    326, 186, 408, 218, 444, 256, 536, 194, 638, 188,
    732, 194, 796, 216, 876, 198, 956, 188, 1034, 186,
    1088, 232, 1138, 306, 1152, 392, 1022, 464, 888, 488,
    784, 512, 434, 496, 344, 474, 236, 488, 134, 514, 964, 312
  ]);
  var CANOPY_KIND = new Uint8Array([
    2, 2, 2, 1, 0, 1, 0, 1, 0, 0,
    1, 0, 0, 0, 1, 1, 1, 0, 1, 0,
    1, 2, 1, 2, 2, 0
  ]); // 0=cypress, 1=olive, 2=lemon

  // 48 Wind-Driven Drifting Petals & Leaves
  var PETAL_COUNT = 48;
  var petalX = new Float32Array(PETAL_COUNT);
  var petalY = new Float32Array(PETAL_COUNT);
  var petalSpeed = new Float32Array(PETAL_COUNT);
  var petalPhase = new Float32Array(PETAL_COUNT);
  var PETAL_COLORS = ['#f472b6', '#fde047', '#86efac', '#fb7185', '#bef264'];
  (function initPetals() {
    for (var i = 0; i < PETAL_COUNT; i++) {
      petalX[i] = (i * 97) % WORLD_W;
      petalY[i] = 125 + ((i * 53) % 540);
      petalSpeed[i] = 10 + (i % 7) * 3.5;
      petalPhase[i] = i * 0.7;
    }
  })();

  // 140 Diagonal Rain Streaks Pool
  var RAIN_COUNT = 140;
  var rainX = new Float32Array(RAIN_COUNT);
  var rainY = new Float32Array(RAIN_COUNT);
  var rainSpd = new Float32Array(RAIN_COUNT);
  (function initRain() {
    for (var i = 0; i < RAIN_COUNT; i++) {
      rainX[i] = (i * 73) % WORLD_W;
      rainY[i] = (i * 41) % WORLD_H;
      rainSpd[i] = 310 + (i % 6) * 32;
    }
  })();

  // 64 Podium Confetti Particles at (645, 625)
  var CONFETTI_COUNT = 64;
  var confX = new Float32Array(CONFETTI_COUNT);
  var confY = new Float32Array(CONFETTI_COUNT);
  var confVX = new Float32Array(CONFETTI_COUNT);
  var confVY = new Float32Array(CONFETTI_COUNT);
  var CONFETTI_COLORS = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8', '#ffffff', '#ec4899'];
  (function initConfetti() {
    for (var i = 0; i < CONFETTI_COUNT; i++) {
      confX[i] = 645 + ((i % 13) - 6) * 4;
      confY[i] = 625 - (i % 16) * 3;
      confVX[i] = ((i * 17) % 30) - 15;
      confVY[i] = -25 - ((i * 23) % 40);
    }
  })();

  // 14 Vesuvius Crater Steam Puffs at (622, 45)
  var STEAM_COUNT = 14;
  var steamAge = new Float32Array(STEAM_COUNT);
  (function initSteam() {
    for (var i = 0; i < STEAM_COUNT; i++) {
      steamAge[i] = i / STEAM_COUNT;
    }
  })();

  // 36 Night Sky Stars (y: 4..94, avoiding Vesuvius peak silhouette)
  var STAR_COUNT = 36;
  var STAR_XY = new Int16Array([
    24, 14, 68, 38, 114, 18, 162, 52, 208, 12, 256, 36,
    298, 22, 344, 58, 392, 15, 438, 42, 486, 19, 532, 34,
    576, 14, 618, 11, 668, 16, 718, 28, 764, 14, 808, 48,
    852, 20, 898, 38, 942, 12, 986, 46, 1026, 18, 1094, 34,
    1136, 14, 1178, 44, 1222, 20, 1258, 38, 84, 76, 188, 82,
    318, 78, 458, 72, 748, 68, 882, 74, 1014, 72, 1164, 76
  ]);

  // 32 Warm Night Village & Centro Storico Glowing Windows + 14 Streetlamps
  var WIN_COUNT = 32;
  var WIN_XY = new Int16Array([
    132, 268, 138, 268, 142, 326, 148, 326, 128, 398, 134, 398,
    256, 298, 262, 298, 274, 358, 280, 358, 316, 418, 322, 418,
    486, 314, 494, 314, 518, 334, 526, 334, 558, 318, 566, 318,
    594, 336, 602, 336, 634, 318, 642, 318, 668, 342, 676, 342,
    706, 324, 714, 324, 566, 378, 574, 378, 262, 582, 270, 582,
    396, 576, 404, 576
  ]);
  var LAMP_COUNT = 14;
  var LAMP_XY = new Int16Array([
    244, 594, 318, 594, 408, 594, 496, 588, 552, 588, 644, 588, 732, 588,
    482, 352, 548, 352, 616, 352, 686, 352, 824, 628, 964, 628, 1104, 620
  ]);

  // Fallback 720p Mediterranean Rally Circuit Outline (32 waypoints, closed loop)
  var FALLBACK_TRACK_PTS = new Int16Array([
    530, 592, 420, 592, 310, 588, 218, 570, 168, 522, 164, 446,
    182, 376, 222, 332, 184, 298, 224, 264, 296, 234, 386, 254,
    464, 312, 534, 352, 612, 354, 704, 348, 748, 288, 662, 226,
    612, 186, 688, 166, 788, 172, 856, 176, 918, 161, 988, 198,
    1046, 286, 1112, 388, 1146, 488, 1114, 586, 1004, 622, 868, 616,
    746, 594, 640, 592
  ]);
  var FALLBACK_SEG_LEN = new Float32Array(32);
  var FALLBACK_TOTAL_LEN = 0;
  (function initFallbackTrack() {
    var i, n, x0, y0, x1, y1, dx, dy, d;
    for (i = 0; i < 32; i++) {
      n = (i + 1) & 31;
      x0 = FALLBACK_TRACK_PTS[i * 2];
      y0 = FALLBACK_TRACK_PTS[i * 2 + 1];
      x1 = FALLBACK_TRACK_PTS[n * 2];
      y1 = FALLBACK_TRACK_PTS[n * 2 + 1];
      dx = x1 - x0;
      dy = y1 - y0;
      d = Math.sqrt(dx * dx + dy * dy);
      FALLBACK_SEG_LEN[i] = d;
      FALLBACK_TOTAL_LEN += d;
    }
  })();

  // Pre-allocated Fallback Cars (used only if world.rallySim.cars is not yet populated)
  var FALLBACK_CARS = new Array(5);
  (function initFallbackCars() {
    var speeds = [148, 144, 141, 138, 135];
    for (var i = 0; i < 5; i++) {
      FALLBACK_CARS[i] = {
        x: 530 + i * 24,
        y: 592,
        z: 0,
        vx: -110,
        vy: 0,
        angle: Math.PI,
        driftAngle: 0,
        speedKmh: speeds[i],
        gear: 4,
        rpm: 0.78,
        carNum: i + 1,
        teamName: TEAM_SHORT_DEFAULT[i],
        color: TEAM_COLORS[i],
        surface: 'TARMAC',
        condition: 98 - i,
        dirt: 8 + i * 3,
        progress: (1.0 - i * 0.035) % 1.0,
        lap: 1,
        totalLaps: 2,
        stageTime: 42.0 + i * 1.3,
        splitFlashTimer: 0,
        _dist: i * 165
      };
    }
  })();

  // Standings & Telemetry Scratch Buffers (Zero-GC)
  var standingsOrder = new Uint8Array([0, 1, 2, 3, 4]);
  var standingsScore = new Float64Array(5);
  var standingsStageTenths = new Int32Array(5);

  // =========================================================================
  // 5. RUNTIME STATE: WEATHER, HELICOPTER, CAMERA DIRECTOR & INPUTS
  // =========================================================================
  var lastBehindElapsed = -1;
  var lastAboveElapsed = -1;
  var frameDt = 0.016;
  var hudRenderedElapsed = -1;

  var weatherPhaseOffset = 0;
  var curPhaseIdx = 0;
  var curRainAlpha = 0;
  var curWetness = 0;
  var curFogAlpha = 0;
  var curNightAlpha = 0;
  var curSunsetAlpha = 0;

  // Initialize exported world properties
  world.weatherGripMultiplier = 1.0;
  world.timeScale = 1.0;
  world.isNightOrTunnel = false;
  world.isNight = false;
  world.windX = 0.35;
  world.windY = 0.04;
  world.timePhaseName = PHASE_NAMES[0];
  world.weatherName = WEATHER_NAMES[0];

  // Broadcast Helicopter State
  var heliX = 560;
  var heliY = 540;
  var heliInitialized = false;

  // Camera Director State
  // manualCamMode: -1 = AUTO TV DIRECTOR, 0..7 = locked preset
  var CAM_MODE_LABELS = [
    '1:1 720P VIEW',
    'HELI TRACK',
    'AMALFI PANO',
    'HAIRPIN TV',
    'OLD TOWN',
    'SLOW-MO 0.35X',
    'RIVAL CAM',
    'PODIUM CAM'
  ];
  var BTN_CAM_LABELS = [
    'CAM: AERIAL',
    'CAM: HELI',
    'CAM: AMALFI',
    'CAM: HAIRPIN',
    'CAM: OLD TOWN',
    'CAM: SLOW-MO',
    'CAM: RIVAL',
    'CAM: PODIUM',
    'CAM: AUTO TV'
  ];
  var manualCamMode = -1;
  var activeCamMode = 0;
  var focusedCarIdx = 0;

  var camCurX = 0;
  var camCurY = 0;
  var camCurW = WORLD_W;
  var camCurH = WORLD_H;
  var camInitialized = false;

  var heatStartAerialTimer = 4.2;
  var lastSeenHeat = -1;
  var autoScenicTimer = 0;
  var slowMoTimer = 0;
  var slowMoCooldown = 0;
  var rivalIndexA = 0;
  var rivalIndexB = 1;
  var freeWalkYieldTimer = 0;

  // =========================================================================
  // 6. PUBLIC CONTROLS & KEYBOARD / BUTTON BINDINGS
  // =========================================================================
  function syncButtons() {
    if (typeof document === 'undefined') return;
    var btnCar = document.getElementById('btn-car');
    if (btnCar) {
      btnCar.textContent = CAR_BTN_STR[(focusedCarIdx + 1) % 10];
    }
    var btnWeather = document.getElementById('btn-weather');
    if (btnWeather) {
      btnWeather.textContent = world.timePhaseName;
    }
  }

  world.cycleCameraMode = function () {
    manualCamMode = 0;
    activeCamMode = 0;
    slowMoTimer = 0;
    syncButtons();
    return 0;
  };

  world.cycleFocusedCar = function () {
    var cars = getActiveCars();
    var count = cars.length > 0 ? cars.length : 5;
    focusedCarIdx = (focusedCarIdx + 1) % count;
    world.focusedCarIndex = focusedCarIdx;
    var sim = world.rallySim || world.sim;
    if (sim) {
      sim.focusedCarIndex = focusedCarIdx;
    }
    syncButtons();
    return focusedCarIdx;
  };

  world.advanceWeatherPhase = function () {
    weatherPhaseOffset = (weatherPhaseOffset + 1) % 6;
    var idx = (curPhaseIdx + 1) % 6;
    curPhaseIdx = idx;
    world.timePhaseName = PHASE_NAMES[idx];
    world.weatherName = WEATHER_NAMES[idx];
    world.weatherGripMultiplier = PHASE_GRIP[idx];
    syncButtons();
    return idx;
  };

  function bindControlsOnce() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (world._napoliControlsBound) return;
    world._napoliControlsBound = true;

    function wireClick(id, fn) {
      var el = document.getElementById(id);
      if (el && !el._napoliBound) {
        el._napoliBound = true;
        el.addEventListener('click', function (ev) {
          ev.preventDefault();
          fn();
        });
      }
    }

    wireClick('btn-car', world.cycleFocusedCar);
    wireClick('btn-weather', world.advanceWeatherPhase);

    window.addEventListener('keydown', function (ev) {
      if (PixelCity.activeWorld !== world) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      var k = ev.key;
      if (k === 'c' || k === 'C') {
            world.cycleCameraMode();
      } else if (k === 'v' || k === 'V') {
        wireClick('btn-car', world.cycleFocusedCar);
        world.cycleFocusedCar();
      } else if (k === 't' || k === 'T') {
        wireClick('btn-weather', world.advanceWeatherPhase);
        world.advanceWeatherPhase();
      } else if (
        k === 'w' || k === 'W' ||
        k === 'a' || k === 'A' ||
        k === 's' || k === 'S' ||
        k === 'd' || k === 'D' ||
        k === 'ArrowUp' || k === 'ArrowDown' ||
        k === 'ArrowLeft' || k === 'ArrowRight'
      ) {
        freeWalkYieldTimer = 7.0;
      }
    });
  }
  bindControlsOnce();

  // =========================================================================
  // 7. HELPERS: CAR ACCESS, CIRCUIT ZONES, SURFACES & PACE NOTES (ZERO-GC)
  // =========================================================================
  function getActiveCars() {
    var sim = world.rallySim || world.sim;
    if (sim && sim.cars && sim.cars.length > 0) return sim.cars;
    if (world.cars && world.cars.length > 0) return world.cars;
    return FALLBACK_CARS;
  }

  function stepFallbackCars(dt) {
    var scaledDt = dt * world.timeScale;
    var i, c, seg, acc, rem, t, n, x0, y0, x1, y1;
    for (i = 0; i < 5; i++) {
      c = FALLBACK_CARS[i];
      c._dist += (68 - i * 2.2) * scaledDt;
      if (c._dist >= FALLBACK_TOTAL_LEN) {
        c._dist -= FALLBACK_TOTAL_LEN;
        c.lap = c.lap < 2 ? c.lap + 1 : 1;
      }
      rem = c._dist;
      seg = 0;
      while (seg < 31 && rem > FALLBACK_SEG_LEN[seg]) {
        rem -= FALLBACK_SEG_LEN[seg];
        seg++;
      }
      acc = FALLBACK_SEG_LEN[seg] > 0.01 ? rem / FALLBACK_SEG_LEN[seg] : 0;
      n = (seg + 1) & 31;
      x0 = FALLBACK_TRACK_PTS[seg * 2];
      y0 = FALLBACK_TRACK_PTS[seg * 2 + 1];
      x1 = FALLBACK_TRACK_PTS[n * 2];
      y1 = FALLBACK_TRACK_PTS[n * 2 + 1];
      t = c.x;
      c.x = x0 + (x1 - x0) * acc;
      c.y = y0 + (y1 - y0) * acc;
      c.vx = scaledDt > 0.0001 ? (c.x - t) / scaledDt : 0;
      c.vy = 0;
      c.angle = Math.atan2(y1 - y0, x1 - x0);
      c.progress = c._dist / FALLBACK_TOTAL_LEN;
      c.stageTime += scaledDt * (1.0 + i * 0.018);
      if (Math.abs(c.x - 918) < 22 && Math.abs(c.y - 161) < 22) {
        c.z = 5.5 * (1 - Math.abs(c.x - 918) / 22);
      } else {
        c.z = 0;
      }
      if (c.x < 260 && c.y > 250 && c.y < 360) {
        c.driftAngle = 0.48 * Math.sin(c._dist * 0.09);
      } else {
        c.driftAngle = 0.06 * Math.sin(c._dist * 0.05);
      }
      c.surface = inferSurfaceFromPos(c.x, c.y);
      c.speedKmh = (118 + 38 * Math.abs(Math.cos(c._dist * 0.012)) - i * 3) | 0;
      c.gear = c.speedKmh < 75 ? 2 : c.speedKmh < 105 ? 3 : c.speedKmh < 130 ? 4 : 5;
      c.rpm = 0.58 + 0.38 * ((c.speedKmh % 32) / 32);
    }
  }

  function inferZoneName(x, y) {
    if (x >= 515 && x <= 775 && y >= 540 && y <= 665) return 'SERVICE PARK';
    if (x < 285) return 'AMALFI COAST';
    if (x >= 440 && x <= 790 && y >= 252 && y <= 440) return 'CENTRO STORICO';
    if (y < 235 && x >= 780) return 'MONTE FAITO';
    if ((x >= 560 && x <= 810 && y < 252) || (x >= 870 && y >= 235 && y <= 500)) {
      return 'POMPEII RUINS';
    }
    if (y > 545) return 'HARBOR VIADUCT';
    return 'CAMPANIA HILLS';
  }

  function inferSurfaceFromPos(x, y) {
    if (x >= 440 && x <= 790 && y >= 252 && y <= 440) return 'COBBLE';
    if (y < 245 && x >= 820) return curWetness > 0.45 ? 'MUD' : 'GRAVEL';
    if (x >= 575 && x <= 800 && y < 250) return 'GRAVEL';
    if (x >= 900 && y >= 320 && y <= 490) return curWetness > 0.5 ? 'MUD' : 'GRAVEL';
    return 'TARMAC';
  }

  function normalizeSurfaceLabel(surf, x, y) {
    if (typeof surf === 'string' && surf.length > 0) {
      var c0 = surf.charCodeAt(0);
      if (c0 === 71 || c0 === 103) return 'GRAVEL';
      if (c0 === 67 || c0 === 99) return 'COBBLE';
      if (c0 === 77 || c0 === 109) return 'MUD';
      if (c0 === 84 || c0 === 116) return 'TARMAC';
    } else if (typeof surf === 'number') {
      if (surf === 1) return 'GRAVEL';
      if (surf === 2) return 'COBBLE';
      if (surf === 3) return 'MUD';
      return 'TARMAC';
    }
    return inferSurfaceFromPos(x, y);
  }

  function isCarInTunnel(x, y) {
    var dx1 = x - 838;
    var dy1 = y - 176;
    if (dx1 * dx1 + dy1 * dy1 < 1764) return true; // Monte Faito tunnel (838, 176)
    var dx2 = x - 162;
    var dy2 = y - 298;
    if (dx2 * dx2 + dy2 * dy2 < 1764) return true; // Amalfi rock tunnel (162, 298)
    return false;
  }

  // Zero-GC Pace Note state computed for HUD Top-Right
  var paceSevStr = '4';
  var paceSevColor = '#d97706';
  var paceArrowKind = 1; // -2=HP L, -1=Turn L, 0=Jump/Crest, 1=Turn R, 2=HP R, 3=Chicane
  var paceMainStr = '4 RIGHT';
  var paceSubStr = 'FAST COAST';

  function computePaceNoteForCar(car) {
    var sim = world.rallySim || world.sim;
    var note = (car && car.paceNote) || (sim && sim.currentPaceNote);
    if (note && note.text) {
      paceMainStr = note.text;
      if (typeof note.severity === 'string') {
        paceSevStr = note.severity;
      } else if (typeof note.severity === 'number') {
        var sNum = note.severity | 0;
        paceSevStr = sNum >= 0 && sNum < 10 ? INT_STR[sNum] : '3';
      } else {
        paceSevStr = '3';
      }
      paceSubStr = note.sub || 'KEEP IN';
      paceArrowKind = typeof note.dir === 'number' ? note.dir : 1;
      paceSevColor =
        paceSevStr === 'HP' || paceSevStr === '1' || paceSevStr === '2'
          ? '#dc2626'
          : paceSevStr === '3' || paceSevStr === '4'
          ? '#d97706'
          : paceSevStr === 'JP'
          ? '#0284c7'
          : '#16a34a';
      return;
    }

    var x = car ? car.x : 530;
    var y = car ? car.y : 592;

    if (x >= 850 && x <= 975 && y < 225) {
      paceSevStr = 'JP';
      paceSevColor = '#0284c7';
      paceArrowKind = 0;
      paceMainStr = 'JUMP CREST';
      paceSubStr = 'FAITO 161M';
    } else if (x < 275 && y >= 245 && y <= 375) {
      paceSevStr = 'HP';
      paceSevColor = '#dc2626';
      paceArrowKind = y < 305 ? 2 : -2;
      paceMainStr = y < 305 ? 'HAIRPIN R' : 'HAIRPIN L';
      paceSubStr = 'CLIFF DROP!';
    } else if (x < 260 && y > 375) {
      paceSevStr = '2';
      paceSevColor = '#dc2626';
      paceArrowKind = -1;
      paceMainStr = '2 LEFT TIGHT';
      paceSubStr = 'SEA WALL';
    } else if (x >= 440 && x <= 790 && y >= 252 && y <= 440) {
      paceSevStr = '3';
      paceSevColor = '#d97706';
      paceArrowKind = 3;
      paceMainStr = 'COBBLE 3R';
      paceSubStr = 'NARROW ALLEY';
    } else if (y < 235 && x >= 575 && x < 850) {
      paceSevStr = '4';
      paceSevColor = '#d97706';
      paceArrowKind = 1;
      paceMainStr = '4 RIGHT AQUA';
      paceSubStr = 'TUNNEL AHEAD';
    } else if (x > 975 && y >= 210 && y <= 520) {
      paceSevStr = '3';
      paceSevColor = '#d97706';
      paceArrowKind = 1;
      paceMainStr = '3 RIGHT GRAV';
      paceSubStr = 'RUINS GATE';
    } else {
      paceSevStr = '6';
      paceSevColor = '#16a34a';
      paceArrowKind = -1;
      paceMainStr = '6 LEFT FLAT';
      paceSubStr = 'VIADUCT MAX';
    }
  }

  // =========================================================================
  // 8. WEATHER & TIME CYCLE UPDATE (108s LOOP, 18s/PHASE)
  // =========================================================================
  function updateWeatherAndTime(elapsed, dt) {
    var sim = world.rallySim || world.sim;
    if (sim && typeof sim.focusedCarIndex === 'number') {
      var cars = getActiveCars();
      if (sim.focusedCarIndex >= 0 && sim.focusedCarIndex < cars.length) {
        focusedCarIdx = sim.focusedCarIndex;
      }
    }
    world.focusedCarIndex = focusedCarIdx;

    var rawT = (elapsed + weatherPhaseOffset * PHASE_DURATION) % CYCLE_DURATION;
    if (rawT < 0) rawT += CYCLE_DURATION;
    var pIdx = ((rawT / PHASE_DURATION) | 0) % 6;
    var pNext = (pIdx + 1) % 6;
    var inPhase = rawT - pIdx * PHASE_DURATION;
    var blend = inPhase > PHASE_DURATION - 2.5 ? (inPhase - (PHASE_DURATION - 2.5)) / 2.5 : 0;

    if (pIdx !== curPhaseIdx) {
      curPhaseIdx = pIdx;
      syncButtons();
    }

    world.timePhaseName = PHASE_NAMES[pIdx];
    world.weatherName = WEATHER_NAMES[pIdx];
    world.weatherGripMultiplier =
      PHASE_GRIP[pIdx] * (1 - blend) + PHASE_GRIP[pNext] * blend;

    var gust = 1.0 + 0.18 * Math.sin(elapsed * 1.9) + 0.09 * Math.cos(elapsed * 3.7);
    world.windX = (PHASE_WIND_X[pIdx] * (1 - blend) + PHASE_WIND_X[pNext] * blend) * gust;
    world.windY = (PHASE_WIND_Y[pIdx] * (1 - blend) + PHASE_WIND_Y[pNext] * blend) * gust;

    var targetSunset = pIdx === 2 ? 1 - blend * 0.4 : pIdx === 1 && blend > 0 ? blend * 0.6 : 0;
    var targetFog = pIdx === 3 ? 1 - blend * 0.35 : pIdx === 2 && blend > 0 ? blend * 0.5 : 0;
    var targetRain = pIdx === 4 ? 1 - blend * 0.5 : pIdx === 3 && blend > 0 ? blend * 0.4 : 0;
    var targetNight = pIdx === 5 ? 1 - blend : pIdx === 4 && blend > 0 ? blend : 0;

    var lerpK = dt < 0.2 ? dt * 3.5 : 1.0;
    if (lerpK > 1.0) lerpK = 1.0;
    curSunsetAlpha += (targetSunset - curSunsetAlpha) * lerpK;
    curFogAlpha += (targetFog - curFogAlpha) * lerpK;
    curRainAlpha += (targetRain - curRainAlpha) * lerpK;
    curNightAlpha += (targetNight - curNightAlpha) * lerpK;

    if (curRainAlpha > 0.15) {
      curWetness += (1.0 - curWetness) * (dt * 0.9);
    } else {
      curWetness -= dt * 0.08;
    }
    if (curWetness < 0) curWetness = 0;
    if (curWetness > 1) curWetness = 1;

    var carsList = getActiveCars();
    var fCar = carsList[focusedCarIdx] || carsList[0];
    var inTun = fCar ? isCarInTunnel(fCar.x, fCar.y) : false;
    world.isNight = curNightAlpha > 0.35;
    world.isNightOrTunnel = world.isNight || inTun;
  }

  // =========================================================================
  // 9. BEHIND-ENTITIES WORLD RENDERING (WATER, WATERFALL, SHEEP, RUINS, PARK)
  // =========================================================================
  function renderSeaAndHydrofoil(ctx, elapsed) {
    var i, wx, wy, phase, bob;

    var sparkleColor =
      curNightAlpha > 0.4
        ? '#cbd5e1'
        : curSunsetAlpha > 0.35
        ? '#fdba74'
        : '#ffffff';

    for (i = 0; i < WAVE_COUNT; i += 7) {
      wx = WAVE_XY[i * 2];
      wy = WAVE_XY[i * 2 + 1];
      phase = elapsed * 2.3 + i * 0.85;
      bob = Math.sin(phase);
      if (bob > -0.2) {
        ctx.globalAlpha = 0.28 + 0.25 * bob;
        ctx.fillStyle = '#7dd3fc';
        ctx.fillRect((wx + bob * 3) | 0, wy, 6 + (i % 4), 1);
      }
      if (bob > 0.65 && (curPhaseIdx <= 2 || curNightAlpha > 0.4)) {
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = sparkleColor;
        ctx.fillRect((wx + 2 + bob * 2) | 0, wy - 1, 2, 1);
      }
    }

    // Animated Multi-Layer Crashing Ocean Waves & Surf Foam Swash along entire Western Sandy Coast (y: 120..616)
    var surfColMain = curNightAlpha > 0.4 ? '#94a3b8' : (curSunsetAlpha > 0.35 ? '#fde68a' : '#ffffff');
    var surfColMist = curNightAlpha > 0.4 ? '#475569' : (curSunsetAlpha > 0.35 ? '#fdba74' : '#bff4f7');
    var swellCol    = curNightAlpha > 0.4 ? '#38bdf8' : '#7ae3eb';
    var rRow, sy, shoreX, waveShift, prog, wxPos, runUp, alphaSwell;

    // 3 staggered incoming wave trains rolling smoothly eastward onto the beach
    for (rRow = 0; rRow < WEST_SHORE_ROWS; rRow++) {
      sy = 120 + rRow * 4;
      shoreX = WEST_SHORE_X[rRow];
      waveShift = Math.sin(sy * 0.038 - elapsed * 1.15) * 0.14 + Math.cos(sy * 0.085 + elapsed * 0.7) * 0.05;

      // Incoming offshore swell #1 & #2 gliding from x = shoreX - 36 -> shoreX - 2
      for (var wv = 0; wv < 2; wv++) {
        prog = (elapsed * 0.36 + wv * 0.5 + waveShift) % 1.0;
        if (prog < 0) prog += 1.0;
        wxPos = (shoreX - 36 + prog * 35) | 0;
        if (wxPos > 2 && wxPos < shoreX - 2) {
          alphaSwell = prog < 0.2 ? prog * 2.5 : (prog > 0.85 ? (1.0 - prog) * 5.0 : 0.45 + prog * 0.35);
          ctx.globalAlpha = alphaSwell * 0.72;
          ctx.fillStyle = prog > 0.62 ? surfColMain : swellCol;
          ctx.fillRect(wxPos, sy, prog > 0.7 ? 3 : 2, 4);
          if (prog > 0.55) {
            ctx.globalAlpha = alphaSwell * 0.42;
            ctx.fillStyle = surfColMist;
            ctx.fillRect(wxPos - 2, sy + 1, 2, 3);
          }
        }
      }

      // Breaking Shoreline Foam & Swash Run-Up surging onto the wet sand (shoreX - 3 -> shoreX + 8)
      var swashCycle = Math.sin(elapsed * 2.25 + sy * 0.052 + Math.sin(sy * 0.02) * 1.4);
      var swash01 = 0.5 + 0.5 * swashCycle;
      runUp = (shoreX - 2 + swash01 * 8) | 0;
      // Frothy white leading wave crest
      ctx.globalAlpha = 0.62 + 0.34 * swash01;
      ctx.fillStyle = surfColMain;
      ctx.fillRect(runUp, sy, 3, 4);
      // Translucent turquoise-white trailing foam lace
      ctx.globalAlpha = 0.38 + 0.25 * swash01;
      ctx.fillStyle = surfColMist;
      ctx.fillRect(runUp - 4, sy, 4, 4);
    }

    // Pulsing Sea-Stack ('I Due Fratelli'), Jetty Tip, Tropea Crag & Sea Arch Splash Rings
    var surfPulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8);
    ctx.globalAlpha = 0.5 + 0.35 * surfPulse;
    ctx.fillStyle = surfColMain;
    // I Due Fratelli sea-stacks foam ring (30, 324)
    ctx.fillRect((14 - surfPulse * 2) | 0, 323, (28 + surfPulse * 4) | 0, 2);
    // Stone jetty tip splash (38, 359)
    ctx.fillRect((35 - surfPulse * 2) | 0, 357, 4, 5);
    // Tropea rocky island surf ring (66, 502)
    ctx.fillRect((42 - surfPulse * 2) | 0, 502, (46 + surfPulse * 4) | 0, 2);
    // Sea Arch & Faro Headland foam
    ctx.fillRect(70, (559 + surfPulse * 2) | 0, 9, 2);
    ctx.fillRect(72, (562 - surfPulse * 2) | 0, 5, 1);
    ctx.fillRect(101, 591, 8, 2);
    ctx.fillRect(103, (593 + surfPulse * 2) | 0, 5, 1);

    // Bobbing Navigation Buoys (9)
    var blinkOn = ((elapsed * 2.5) | 0) % 2 === 0;
    for (i = 0; i < BUOY_COUNT; i++) {
      wx = BUOY_XY[i * 2];
      wy = (BUOY_XY[i * 2 + 1] + Math.sin(elapsed * 3.1 + i) * 1.3) | 0;
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(wx - 2, wy + 2, 5, 1);
      ctx.globalAlpha = 1;
      ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#f8fafc';
      ctx.fillRect(wx - 1, wy, 3, 2);
      ctx.fillStyle = '#334155';
      ctx.fillRect(wx, wy - 2, 1, 2);
      if (blinkOn && (world.isNight || i % 2 === 0)) {
        ctx.fillStyle = i % 2 === 0 ? '#fca5a5' : '#fde047';
        ctx.fillRect(wx, wy - 3, 1, 1);
      }
    }

    /* PHASE2_ARCH_CITY_FX_EFFECTS_V1 */
    // Enhanced Southern Waterfront, Harbor Breakwater & Cliff-Base Surf Foam Animation
    var southFoamY = 673;
    for (var sfx = 128; sfx < 1272; sfx += 14) {
      var sWave = Math.sin(elapsed * 2.45 + sfx * 0.045);
      var sWave01 = 0.5 + 0.5 * sWave;
      var sY = (southFoamY + (sWave > 0.2 ? 0 : 1)) | 0;
      ctx.globalAlpha = 0.38 + 0.42 * sWave01;
      ctx.fillStyle = surfColMain;
      ctx.fillRect(sfx, sY, 7 + ((sWave01 * 4) | 0), 1);
      ctx.globalAlpha = 0.22 + 0.22 * sWave01;
      ctx.fillStyle = surfColMist;
      ctx.fillRect(sfx - 2, sY + 2, 9, 1);
    }
    // Harbor inner basin gentle lapping foam along piers (x: 245..480, y: 608..612)
    for (var hfx = 248; hfx < 476; hfx += 18) {
      var hWave = 0.5 + 0.5 * Math.sin(elapsed * 2.1 + hfx * 0.09);
      ctx.globalAlpha = 0.26 + 0.34 * hWave;
      ctx.fillStyle = surfColMain;
      ctx.fillRect(hfx, 608 + ((hWave > 0.55) ? 0 : 1), 6, 1);
    }

    // Extra Sailboats & Fishing Boats with Dynamic White V-Shaped Water Wakes (항적)
    for (i = 0; i < BOAT_COUNT; i++) {
      var bPhase = elapsed * 0.35 + i * 1.7;
      var bx = (BOAT_BASE_X[i] + Math.sin(bPhase) * 9) | 0;
      var by = (BOAT_BASE_Y[i] + Math.cos(elapsed * 2.2 + i) * 1.2) | 0;
      var bVel = Math.cos(bPhase); // instantaneous horizontal velocity sign
      var bDir = bVel >= 0 ? 1 : -1;
      var wakeLen = (3 + Math.abs(bVel) * 7) | 0;

      // Dynamic expanding V-shaped white foam wake trailing behind stern
      var sternX = bx - bDir * 5;
      for (var wk = 0; wk < 4; wk++) {
        var wkOff = (wk * 3 + (((elapsed * 8 + i * 2) | 0) % 3)) | 0;
        if (wkOff > wakeLen + 5) continue;
        var wxTrail = sternX - bDir * wkOff;
        var spread = (wk > 0 ? wk : 1);
        ctx.globalAlpha = Math.max(0.12, (0.68 - wk * 0.14) * (0.45 + 0.55 * Math.abs(bVel)));
        ctx.fillStyle = wk < 2 ? surfColMain : surfColMist;
        ctx.fillRect(wxTrail, by + 1 - (spread >> 1), 2, 1);
        ctx.fillRect(wxTrail, by + 2 + (spread >> 1), 2, 1);
      }
      // Subtle hull reflection & bow ripple
      ctx.globalAlpha = 0.38;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(bx - 5, by + 2, 11, 1);
      ctx.fillStyle = surfColMain;
      ctx.fillRect(bx + bDir * 5, by + 1, 2, 1);

      ctx.globalAlpha = 1;
      ctx.fillStyle = i % 3 === 0 ? '#1e3a8a' : i % 3 === 1 ? '#b91c1c' : '#f8fafc';
      ctx.fillRect(bx - 4, by, 9, 2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(bx - 3, by, 7, 1);
      if (BOAT_TYPE[i] === 1) {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(bx, by - 8, 1, 8);
        ctx.fillStyle = BOAT_SAIL_COLOR[i];
        ctx.fillRect(bx + 1, by - 7, 2, 6);
        ctx.fillRect(bx + 3, by - 5, 2, 4);
        ctx.fillRect(bx - 2, by - 5, 2, 4);
      } else {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(bx - 1, by - 2, 4, 2);
        if (world.isNight) {
          ctx.fillStyle = '#fde047';
          ctx.fillRect(bx, by - 2, 2, 1);
        }
      }
    }

    // High-Speed Capri ALISCAFO Hydrofoil across Gulf of Naples Horizon (x: 135..445, y: 119)
    var foilCycle = (elapsed * 26) % 360;
    var foilX = (140 + (foilCycle < 290 ? foilCycle : 290)) | 0;
    if (foilCycle < 295) {
      var fy = 119;
      // White rooster-tail spray & wake behind hydrofoil
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(foilX - 10, fy - 1, 9, 2);
      ctx.fillRect(foilX - 16, fy - 2, 6, 2);
      ctx.globalAlpha = 0.5;
      ctx.fillRect(foilX - 26, fy, 12, 1);
      ctx.fillRect(foilX - 13, fy - 3 - (((elapsed * 18) | 0) % 2), 3, 1);
      // Hydrofoil struts & white/navy/red hull
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(foilX + 1, fy + 1, 1, 1);
      ctx.fillRect(foilX + 8, fy + 1, 1, 1);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(foilX, fy - 1, 11, 2);
      ctx.fillRect(foilX + 2, fy - 3, 6, 2);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(foilX + 1, fy, 9, 1);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(foilX + 3, fy - 2, 4, 1);
    }

    ctx.globalAlpha = 1;
  }

  function renderMonteFaitoWaterfall(ctx, elapsed) {
    // Monte Faito Waterfall flowing strictly UNDER the timber bridge (hidden y: 135..170) into Lago d'Averno!
    var flow = (elapsed * 28) | 0;
    var y, band;

    ctx.globalAlpha = 0.85;
    ctx.fillStyle = '#2994bd';
    // North culvert inlet (between railway y=123 and bridge north edge y=135)
    ctx.fillRect(1003, 125, 6, 9);
    // South cascade emerging cleanly from underneath timber bridge south edge (y=171..196) into lake
    ctx.fillRect(1002, 171, 8, 25);

    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(1004, 126, 4, 7);
    ctx.fillRect(1003, 172, 6, 23);

    // Subtle animated foam streaks strictly outside the bridge deck
    ctx.fillStyle = '#e0f2fe';
    for (y = 126; y <= 133; y += 2) {
      band = (y + flow) % 6;
      if (band < 2) {
        ctx.globalAlpha = 0.85;
        ctx.fillRect(1004 + (y % 2), y, 2, 2);
      }
    }
    for (y = 172; y <= 194; y += 2) {
      band = (y + flow) % 7;
      if (band < 3) {
        ctx.globalAlpha = 0.9;
        ctx.fillRect(1003 + (y % 3), y, 2, 2);
        ctx.fillRect(1006 - (y % 2), y, 2, 2);
      }
    }

    // Shadow under bridge arch mouth + crisp lake splash foam at y=195
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#14324a';
    ctx.fillRect(1001, 170, 10, 2);

    var mistShift = Math.sin(elapsed * 5.2) * 2;
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1000, 195, 12, 2);
    ctx.globalAlpha = 0.45;
    ctx.fillStyle = '#f0f9ff';
    ctx.fillRect((999 + mistShift) | 0, 192, 5, 3);
    ctx.fillRect((1006 - mistShift) | 0, 191, 6, 3);
    ctx.globalAlpha = 1;
  }

  function renderWetSheenAndPuddles(ctx, elapsed) {
    if (curWetness <= 0.02) return;
    var i, px, py, rPhase, rSize;

    // Subtle wet road specular sheen bands along main tarmac straights & service apron
    ctx.globalAlpha = 0.1 * curWetness;
    ctx.fillStyle = world.isNight ? '#38bdf8' : '#bae6fd';
    ctx.fillRect(230, 586, 530, 10);
    ctx.fillRect(760, 608, 355, 14);
    ctx.fillRect(535, 552, 215, 32);

    // 24 Rippling Puddles
    for (i = 0; i < PUDDLE_COUNT; i++) {
      px = PUDDLE_XY[i * 2];
      py = PUDDLE_XY[i * 2 + 1];

      ctx.globalAlpha = 0.42 * curWetness;
      ctx.fillStyle = world.isNight ? '#1e3a8a' : '#38bdf8';
      ctx.fillRect(px - 4, py - 1, 9, 3);
      ctx.fillRect(px - 2, py - 2, 5, 5);

      ctx.globalAlpha = 0.3 * curWetness;
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(px - 2, py - 1, 3, 1);

      if (curRainAlpha > 0.1) {
        rPhase = (elapsed * 2.6 + i * 0.41) % 1.0;
        rSize = (1 + rPhase * 4) | 0;
        ctx.globalAlpha = (1 - rPhase) * 0.75 * curRainAlpha;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px - rSize, py, 1, 1);
        ctx.fillRect(px + rSize, py, 1, 1);
        ctx.fillRect(px, py - (rSize >> 1), 1, 1);
        ctx.fillRect(px, py + (rSize >> 1), 1, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function updateAndRenderSheep(ctx, elapsed, dt, cars) {
    // 10 Campania Grazing Sheep at x: 335..390, y: 220..252
    var i, j, sx, sy, c, dx, dy, d2, dist, push;
    var nCars = cars.length;

    for (i = 0; i < SHEEP_COUNT; i++) {
      sx = sheepX[i];
      sy = sheepY[i];

      for (j = 0; j < nCars; j++) {
        c = cars[j];
        if (!c) continue;
        dx = sx - c.x;
        dy = sy - c.y;
        d2 = dx * dx + dy * dy;
        if (d2 < 5625 && d2 > 0.1) {
          dist = Math.sqrt(d2);
          push = ((75 - dist) / 75) * 48 * dt;
          sheepVX[i] += (dx / dist) * push;
          sheepVY[i] += (dy / dist) * push;
        }
      }

      sheepVX[i] += (sheepHomeX[i] - sx) * 0.9 * dt;
      sheepVY[i] += (sheepHomeY[i] - sy) * 0.9 * dt;
      sheepVX[i] *= 0.9;
      sheepVY[i] *= 0.9;

      sx += sheepVX[i] * dt * 12;
      sy += sheepVY[i] * dt * 12;

      if (sx < 330) sx = 330;
      if (sx > 396) sx = 396;
      if (sy < 216) sy = 216;
      if (sy > 256) sy = 256;

      sheepX[i] = sx;
      sheepY[i] = sy;
      if (sheepVX[i] > 0.15) sheepDir[i] = 1;
      else if (sheepVX[i] < -0.15) sheepDir[i] = -1;

      var ix = sx | 0;
      var iy = sy | 0;
      var grazeDip = Math.sin(elapsed * 2.4 + i * 1.3) > 0.35 ? 1 : 0;
      var hop = Math.abs(sheepVX[i]) + Math.abs(sheepVY[i]) > 0.6 ? (((elapsed * 14 + i) | 0) % 2) : 0;

      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#14532d';
      ctx.fillRect(ix - 2, iy + 2, 5, 1);

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#334155';
      ctx.fillRect(ix - 1, iy + 1 - hop, 1, 2);
      ctx.fillRect(ix + 1, iy + 1 - hop, 1, 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(ix - 2, iy - 1 - hop, 4, 3);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(ix - 1, iy - 2 - hop, 3, 1);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sheepDir[i] > 0 ? ix + 2 : ix - 3, iy - 1 + grazeDip - hop, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  function renderPompeiiArchaeologistsAndSteam(ctx, elapsed) {
    // 8 Kneeling Pith-Helmet Archaeologists brushing mosaics
    var i, ax, ay, brushOff;
    for (i = 0; i < ARCH_COUNT; i++) {
      ax = ARCH_XY[i * 2];
      ay = ARCH_XY[i * 2 + 1];
      brushOff = Math.sin(elapsed * 7.5 + i * 1.1) > 0 ? 1 : 0;

      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#451a03';
      ctx.fillRect(ax - 2, ay + 3, 6, 1);

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(ax - 2, ay + 1, 3, 2);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(ax - 1, ay - 1, 3, 2);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(ax + 2 + brushOff, ay, 2, 1);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(ax + 3 + brushOff, ay + 1, 1, 1);
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(ax - 1, ay - 3, 3, 2);
      ctx.fillRect(ax - 2, ay - 2, 5, 1);

      if (((elapsed * 4 + i) | 0) % 3 === 0) {
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(ax + 4 + brushOff, ay + 1 - (i % 2), 1, 1);
      }
    }

    // Rising Thermal Steam Wisps over Terme Pool at (922, 347)
    var s, prog, sx, sy;
    ctx.fillStyle = '#f1f5f9';
    for (s = 0; s < 6; s++) {
      prog = (elapsed * 0.55 + s * 0.17) % 1.0;
      sx = (919 + (s % 3) * 3 + Math.sin(elapsed * 2.2 + s) * 2 + prog * world.windX * 4) | 0;
      sy = (348 - prog * 13) | 0;
      ctx.globalAlpha = (1 - prog) * 0.52;
      ctx.fillRect(sx, sy, 2 + (prog > 0.5 ? 1 : 0), 2);
    }
    ctx.globalAlpha = 1;
  }

  function renderCentroStoricoMicroStories(ctx, elapsed) {
    // 1. Wood-fired Pizza Oven Glow & Pizzaiolo Tossing Dough at (571, 384)
    var flicker = 0.65 + 0.35 * Math.sin(elapsed * 13.7);
    ctx.globalAlpha = 0.45 * flicker;
    ctx.fillStyle = '#ea580c';
    ctx.fillRect(566, 380, 7, 7);
    ctx.globalAlpha = 0.9 * flicker;
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(568, 382, 3, 3);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(569, 383, 1, 1);

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(573, 385, 2, 2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(573, 382, 2, 3);
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(573, 382, 2, 1);
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(573, 381, 2, 1);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(573, 379, 2, 2);

    var tossPhase = Math.abs(Math.sin(elapsed * 3.8));
    var doughY = (379 - tossPhase * 7) | 0;
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(572, doughY, 4, 2);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(573, doughY, 2, 1);

    // 2. Piazza del Duomo Fountain Arcing Water Jets at (608, 358)
    var j, arcT, jx, jy;
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(605, 357, 7, 3);
    ctx.fillStyle = '#e0f2fe';
    for (j = 0; j < 4; j++) {
      arcT = (elapsed * 2.4 + j * 0.25) % 1.0;
      jx = (608 - arcT * 4) | 0;
      jy = (358 - Math.sin(arcT * 3.14159) * 5) | 0;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(jx, jy, 1, 1);
      jx = (608 + arcT * 4) | 0;
      ctx.fillRect(jx, jy, 1, 1);
    }
    ctx.fillRect(608, 353 + (((elapsed * 12) | 0) % 2), 1, 4);

    // 3. Four Street Cats with Wagging Tails
    var c, cx, cy, wag;
    ctx.globalAlpha = 1;
    for (c = 0; c < CAT_COUNT; c++) {
      cx = CAT_XY[c * 2];
      cy = CAT_XY[c * 2 + 1];
      wag = Math.sin(elapsed * 6.5 + c * 1.9) > 0 ? 1 : -1;
      ctx.fillStyle = CAT_COLORS[c];
      ctx.fillRect(cx - 1, cy, 3, 2);
      ctx.fillRect(cx + 1, cy - 1, 2, 2);
      ctx.fillRect(cx + 1, cy - 2, 1, 1);
      ctx.fillRect(cx - 2, cy - 1, 1, 2);
      ctx.fillRect(cx - 2 + (wag > 0 ? 0 : -1), cy - 2, 1, 1);
    }
  }

  function renderServiceParkAndTracksideCrew(ctx, elapsed, dt, cars) {
    // 1. Five Racing Team Tent Bays (x: 556, 598, 640, 682, 724, y: 558)
    var i, tx, pulse, weldCycle;
    for (i = 0; i < TENT_COUNT; i++) {
      tx = TENT_X[i];
      pulse = 0.55 + 0.45 * Math.sin(elapsed * 4.5 + i * 1.2);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(tx - 6, TENT_Y - 3, 5, 4);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(tx - 5, TENT_Y - 2, 3, 2);
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = TEAM_COLORS[i];
      ctx.fillRect(tx - 8, TENT_Y - 6, 16, 1);

      weldCycle = (elapsed * 1.7 + i * 2.13) % 5.5;
      if (weldCycle < 0.45 && (((elapsed * 36) | 0) % 2 === 0)) {
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(tx, TENT_Y - 4, 8, 8);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(tx + 3, TENT_Y - 1, 2, 2);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(tx + 5 + (((elapsed * 40) | 0) % 3), TENT_Y - 2, 1, 1);
        ctx.fillRect(tx + 1, TENT_Y + 1 + (((elapsed * 31) | 0) % 2), 1, 1);
      }
    }

    // 2. 36+ Proximity & Drift-Reactive Cheering Spectators Waving Arms & Team Flags
    var sx, sy, jump, waveX, nearSpec, driftExcite, sj, scCar, sdx, sdy, sd2, armPhase;
    var nSpecCars = cars ? cars.length : 0;
    ctx.globalAlpha = 1;
    for (i = 0; i < SPEC_COUNT; i++) {
      sx = SPEC_XY[i * 2];
      sy = SPEC_XY[i * 2 + 1];
      nearSpec = false;
      driftExcite = false;
      for (sj = 0; sj < nSpecCars; sj++) {
        scCar = cars[sj];
        if (!scCar) continue;
        sdx = scCar.x - sx;
        sdy = scCar.y - sy;
        sd2 = sdx * sdx + sdy * sdy;
        if (sd2 < 8100) {
          nearSpec = true;
          if (sd2 < 3600 || scCar.drifting || Math.abs(scCar.slipAngle || 0) > 0.15) {
            driftExcite = true;
            break;
          }
        }
      }

      if (driftExcite) {
        jump = Math.sin(elapsed * 16.0 + i * 1.1) > 0 ? 2 : 1;
      } else if (nearSpec) {
        jump = Math.sin(elapsed * 11.5 + i * 0.9) > 0.2 ? 2 : 0;
      } else {
        jump = Math.sin(elapsed * 6.2 + i * 0.9) > 0.55 ? 1 : 0;
      }

      // Legs, team jersey torso, head
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sx, sy + 1 - jump, 2, 2);
      ctx.fillStyle = TEAM_COLORS[i % 5];
      ctx.fillRect(sx, sy - 1 - jump, 2, 2);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(sx, sy - 2 - jump, 2, 1);

      // Raised & waving cheering arms when racing car approaches or drifts nearby!
      if (nearSpec) {
        armPhase = ((elapsed * (driftExcite ? 18 : 11) + i) | 0) & 1;
        ctx.fillStyle = '#fed7aa';
        // Left arm waving up/out
        ctx.fillRect(sx - 1, sy - 2 - jump - armPhase, 1, 2);
        // Right arm waving up/out
        ctx.fillRect(sx + 2, sy - 2 - jump - (1 - armPhase), 1, 2);
        // Celebratory cheer spark / confetti burst on close drift pass
        if (driftExcite && (((elapsed * 12 + i * 3) | 0) % 4 === 0)) {
          ctx.fillStyle = (i & 1) ? '#fde047' : '#ffffff';
          ctx.fillRect(sx + (armPhase ? -1 : 2), sy - 5 - jump, 1, 1);
        }
      }

      // Waving team flag (faster & wider when car is nearby)
      if (i % 2 === 0 || driftExcite) {
        waveX = Math.sin(elapsed * (driftExcite ? 19.0 : (nearSpec ? 13.5 : 9.0)) + i) > 0 ? 1 : -1;
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(sx + 2, sy - 5 - jump, 1, 4);
        ctx.fillStyle = TEAM_COLORS[(i + 1) % 5];
        ctx.fillRect(sx + 3 + (waveX < 0 ? -1 : 0), sy - 5 - jump + (driftExcite && waveX > 0 ? -1 : 0), 2, 2);
      }
    }

    // 3. 8 Hi-Vis Race Marshals with Walkie-Talkies
    var mx, my, nearCar, j, c, dx, dy;
    var nCars = cars.length;
    for (i = 0; i < MARSHAL_COUNT; i++) {
      mx = MARSHAL_XY[i * 2];
      my = MARSHAL_XY[i * 2 + 1];
      nearCar = false;
      for (j = 0; j < nCars; j++) {
        c = cars[j];
        if (!c) continue;
        dx = c.x - mx;
        dy = c.y - my;
        if (dx * dx + dy * dy < 8100) {
          nearCar = true;
          break;
        }
      }
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(mx, my + 1, 2, 2);
      ctx.fillStyle = '#a3e635';
      ctx.fillRect(mx, my - 1, 2, 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(mx, my, 2, 1);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(mx, my - 2, 2, 1);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx - 1, my - 1, 1, 2);
      ctx.fillRect(mx - 1, my - 3, 1, 2);
      if (((elapsed * 3 + i) | 0) % 2 === 0) {
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(mx - 1, my - 1, 1, 1);
      }
      if (nearCar) {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(mx + 2, my - 3 + (((elapsed * 12) | 0) % 2), 3, 2);
      }
    }

    // 4. 12 Reactive Trackside Photographers (Aim & Fire Bright White Flashes!)
    var px, py, minD2, bestDx, bestDy, d2;
    for (i = 0; i < PHOTO_COUNT; i++) {
      px = PHOTO_XY[i * 2];
      py = PHOTO_XY[i * 2 + 1];
      if (photoFlashTimer[i] > 0) photoFlashTimer[i] -= dt;
      if (photoCooldown[i] > 0) photoCooldown[i] -= dt;

      minD2 = 999999;
      bestDx = 1;
      bestDy = 0;
      for (j = 0; j < nCars; j++) {
        c = cars[j];
        if (!c) continue;
        dx = c.x - px;
        dy = c.y - py;
        d2 = dx * dx + dy * dy;
        if (d2 < minD2) {
          minD2 = d2;
          bestDx = dx;
          bestDy = dy;
        }
      }

      if (minD2 < 9025) {
        photoAimAngle[i] = Math.atan2(bestDy, bestDx);
        if (photoCooldown[i] <= 0) {
          photoFlashTimer[i] = 0.11;
          photoCooldown[i] = 0.55 + (i % 4) * 0.18;
        }
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px, py + 1, 2, 2);
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(px, py - 1, 2, 2);
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(px, py - 2, 2, 1);
      var lx = (px + Math.cos(photoAimAngle[i]) * 2.2) | 0;
      var ly = (py - 1 + Math.sin(photoAimAngle[i]) * 2.2) | 0;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(lx, ly, 2, 1);

      if (photoFlashTimer[i] > 0) {
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(lx - 4, ly - 4, 9, 9);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(lx - 2, ly - 1, 5, 3);
        ctx.fillRect(lx - 1, ly - 2, 3, 5);
      }
    }
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // 10. ABOVE-ENTITIES RENDERING (CANOPIES, FLAGS, SKY, WEATHER, NIGHT, HUD)
  // =========================================================================
  function renderWindmillAndCanopies(ctx, elapsed, dt) {
    // 1. Rotating Windmill Sails at (300, 166)
    var hubX = 300;
    var hubY = 166;
    var baseAngle = elapsed * (0.85 + world.windX * 0.35);
    var arm, a, ca, sa, r, sx, sy, px, py;

    for (arm = 0; arm < 4; arm++) {
      a = baseAngle + arm * 1.5707963;
      ca = Math.cos(a);
      sa = Math.sin(a);
      px = -sa;
      py = ca;
      for (r = 2; r <= 12; r++) {
        sx = (hubX + ca * r) | 0;
        sy = (hubY + sa * r) | 0;
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#78350f';
        ctx.fillRect(sx, sy, 1, 1);
        if (r >= 4) {
          ctx.globalAlpha = 0.88;
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect((sx + px) | 0, (sy + py) | 0, 2, 2);
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#451a03';
    ctx.fillRect(hubX - 1, hubY - 1, 3, 3);

    // 2. Swaying Cypress, Olive & Lemon Canopies
    var i, cx, cy, sway, kind;
    for (i = 0; i < CANOPY_COUNT; i++) {
      cx = CANOPY_XY[i * 2];
      cy = CANOPY_XY[i * 2 + 1];
      kind = CANOPY_KIND[i];
      sway = Math.round(Math.sin(elapsed * 2.1 + i * 0.8) * (0.8 + world.windX * 0.7));
      ctx.globalAlpha = 0.75;
      if (kind === 0) {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(cx - 1 + sway, cy - 6, 3, 5);
        ctx.fillStyle = '#166534';
        ctx.fillRect(cx + sway, cy - 8, 2, 3);
      } else if (kind === 1) {
        ctx.fillStyle = '#3f6212';
        ctx.fillRect(cx - 3 + sway, cy - 2, 7, 4);
        ctx.fillStyle = '#84cc16';
        ctx.fillRect(cx - 2 + sway, cy - 3, 4, 2);
      } else {
        ctx.fillStyle = '#15803d';
        ctx.fillRect(cx - 3 + sway, cy - 2, 7, 4);
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#fde047';
        ctx.fillRect(cx - 2 + sway, cy - 1, 1, 1);
        ctx.fillRect(cx + 2 + sway, cy, 1, 1);
      }
    }

    // 3. Drifting Flower Petals & Leaves driven by world.windX / world.windY
    var vx, vy;
    for (i = 0; i < PETAL_COUNT; i++) {
      vx = petalSpeed[i] * (0.4 + world.windX);
      vy = 4.5 + world.windY * 18 + Math.sin(elapsed * 2.5 + petalPhase[i]) * 4;
      petalX[i] = (petalX[i] + vx * dt) % WORLD_W;
      if (petalX[i] < 0) petalX[i] += WORLD_W;
      petalY[i] += vy * dt;
      if (petalY[i] > 670) petalY[i] = 120 + (i % 40);

      ctx.globalAlpha = 0.82;
      ctx.fillStyle = PETAL_COLORS[i % 5];
      ctx.fillRect(petalX[i] | 0, petalY[i] | 0, 2, 1);
    }
    ctx.globalAlpha = 1;
  }

  /* PHASE2_ARCH_CITY_FX_EFFECTS_V2 */
  var EXTRA_CENTRO_LAUNDRY = new Int16Array([
    562, 266, 594, 269,
    604, 272, 642, 270,
    572, 310, 604, 313,
    688, 342, 718, 345,
    604, 430, 646, 432,
    716, 424, 752, 426,
    314, 316, 342, 319,
    318, 368, 346, 371,
    328, 418, 366, 421,
    332, 438, 372, 441,
    436, 474, 472, 477
  ]);

  function drawAnimatedLaundryLine(ctx, x1, y1, x2, y2, elapsed, idx, windGust) {
    var k, t, gx, gy, sag, sway, sway2;
    // Catenary rope line with gentle wind bounce
    ctx.globalAlpha = 0.58;
    ctx.fillStyle = '#cbd5e1';
    for (k = 0; k <= 7; k++) {
      t = k / 7;
      sag = Math.sin(t * 3.14159) * (1.8 + windGust * 0.35);
      gx = (x1 + (x2 - x1) * t) | 0;
      gy = (y1 + (y2 - y1) * t + sag) | 0;
      ctx.fillRect(gx, gy, 5, 1);
    }
    // Swaying garments with travelling wind-wave flutter & subtle alley shadow
    for (k = 1; k <= 5; k++) {
      t = k / 6;
      sag = Math.sin(t * 3.14159) * (1.8 + windGust * 0.35);
      gx = (x1 + (x2 - x1) * t) | 0;
      gy = (y1 + (y2 - y1) * t + sag + 1) | 0;
      sway = Math.round(Math.sin(elapsed * 4.8 + idx * 1.3 + k * 0.85) * (0.85 + world.windX * 0.75 + windGust * 0.45));
      sway2 = Math.round(Math.sin(elapsed * 5.6 + idx * 1.3 + k * 0.85 - 0.7) * (1.1 + world.windX * 0.85 + windGust * 0.55));
      // Subtle cast shadow on cobblestone alley below
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#181310';
      ctx.fillRect(gx + 2 + sway, gy + 6, 3, 2);
      // Hanging garment upper + fluttering lower hem
      ctx.globalAlpha = 0.94;
      ctx.fillStyle = LAUNDRY_COLORS[(idx + k) % 6];
      ctx.fillRect(gx, gy, 3, 2);
      ctx.fillRect(gx + sway, gy + 2, 3, 1 + (k % 2));
      ctx.fillRect(gx + sway2, gy + 3 + (k % 2), 2, 1);
    }
  }

  function renderLaundryFlagsAndBanners(ctx, elapsed) {
    var i, x1, y1, x2, y2;
    var windGust = 0.5 + 0.5 * Math.sin(elapsed * 1.65) * Math.cos(elapsed * 0.73);

    // 1. Old Town Overhead Laundry Lines (original 6 + 6 new dense Centro Storico alley lines)
    for (i = 0; i < LAUNDRY_COUNT; i++) {
      x1 = LAUNDRY_LINES[i * 4];
      y1 = LAUNDRY_LINES[i * 4 + 1];
      x2 = LAUNDRY_LINES[i * 4 + 2];
      y2 = LAUNDRY_LINES[i * 4 + 3];
      drawAnimatedLaundryLine(ctx, x1, y1, x2, y2, elapsed, i, windGust);
    }
    var extraCount = EXTRA_CENTRO_LAUNDRY.length >> 2;
    for (i = 0; i < extraCount; i++) {
      x1 = EXTRA_CENTRO_LAUNDRY[i * 4];
      y1 = EXTRA_CENTRO_LAUNDRY[i * 4 + 1];
      x2 = EXTRA_CENTRO_LAUNDRY[i * 4 + 2];
      y2 = EXTRA_CENTRO_LAUNDRY[i * 4 + 3];
      drawAnimatedLaundryLine(ctx, x1, y1, x2, y2, elapsed, i + 10, windGust);
    }

    // 2. Fluttering Italian Tricolore Flags (multi-segment wind ripple)
    var fx, fy, w0, w1, w2, wFreq;
    wFreq = 6.8 + world.windX * 2.4 + windGust * 2.0;
    ctx.globalAlpha = 1;
    for (i = 0; i < FLAG_COUNT; i++) {
      fx = FLAGS_XY[i * 2];
      fy = FLAGS_XY[i * 2 + 1];
      w0 = Math.round(Math.sin(elapsed * wFreq + i) * 0.7);
      w1 = Math.round(Math.sin(elapsed * wFreq + i - 1.1) * 0.95);
      w2 = Math.round(Math.sin(elapsed * wFreq + i - 2.2) * 1.15);

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(fx, fy - 7, 1, 8);
      ctx.fillStyle = '#009246';
      ctx.fillRect(fx + 1, fy - 7 + w0, 2, 4);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(fx + 3, fy - 7 + w1, 2, 4);
      ctx.fillStyle = '#ce2b37';
      ctx.fillRect(fx + 5, fy - 7 + w2, 2, 4);
    }

    // 3. 8 Fluttering Racing Stage Banners
    var bx, by, bw;
    for (i = 0; i < BANNER_COUNT; i++) {
      bx = BANNERS_XY[i * 2];
      by = BANNERS_XY[i * 2 + 1];
      bw = Math.sin(elapsed * (5.0 + windGust * 2.0) + i * 0.9) > 0 ? 1 : 0;
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(bx - 8, by - 5, 1, 6);
      ctx.fillRect(bx + 8, by - 5, 1, 6);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(bx - 7, by - 5 + bw, 15, 3);
      ctx.fillStyle = '#00b8ff';
      ctx.fillRect(bx - 6, by - 4 + bw, 5, 1);
      ctx.fillStyle = '#f97316';
      ctx.fillRect(bx + 1, by - 4 + bw, 6, 1);
    }
  }

  var SKY_BANNER_TEXT = 'POMPEII RACING';

  function renderLivingSkyPanorama(ctx, elapsed, dt, fCar) {
    var i;

    // 1. Mount Vesuvius Crater Geothermal Steam Puffs at (622, 45)
    for (i = 0; i < STEAM_COUNT; i++) {
      steamAge[i] += dt * 0.14;
      if (steamAge[i] >= 1.0) steamAge[i] -= 1.0;
      var age = steamAge[i];
      var sx = (622 + Math.sin(age * 5.0 + i) * 3.5 + age * world.windX * 26) | 0;
      var sy = (45 - age * 28) | 0;
      var sz = (3 + age * 7) | 0;
      if (sy > 2) {
        ctx.globalAlpha = (1.0 - age) * 0.42;
        ctx.fillStyle = curSunsetAlpha > 0.3 ? '#fed7aa' : '#f1f5f9';
        ctx.fillRect(sx - (sz >> 1), sy - (sz >> 1), sz, (sz * 0.7) | 0 || 2);
      }
    }

    // 2. Prop Biplane Towing Rippling 'POMPEII RACING' Sky Banner across y: 20
    var planeX = ((elapsed * 32) % (WORLD_W + 240)) - 120;
    var px = planeX | 0;
    var py = (20 + Math.sin(elapsed * 2.2) * 1.5) | 0;

    ctx.globalAlpha = 0.6;
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(px - 16, py + 1, 10, 1);

    var bStart = px - 68;
    var col, waveY;
    for (col = 0; col < 52; col += 2) {
      waveY = Math.round(Math.sin(elapsed * 7.5 + col * 0.22) * 1.2);
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(bStart + col, py - 3 + waveY, 2, 9);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(bStart + col, py - 3 + waveY, 2, 1);
      ctx.fillRect(bStart + col, py + 5 + waveY, 2, 1);
    }
    // Zero-GC charCodeAt banner glyph rendering
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0f172a';
    var chIdx, chX;
    for (chIdx = 0; chIdx < SKY_BANNER_TEXT.length; chIdx++) {
      chX = bStart + 4 + chIdx * 4;
      waveY = Math.round(Math.sin(elapsed * 7.5 + (4 + chIdx * 4) * 0.22) * 1.2);
      drawCharCode3x5(ctx, SKY_BANNER_TEXT.charCodeAt(chIdx), chX, py - 1 + waveY, 1);
    }

    // Biplane fuselage, double wings & spinning propeller
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(px - 6, py, 12, 3);
    ctx.fillRect(px - 7, py - 2, 3, 3);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(px - 2, py - 3, 8, 1);
    ctx.fillRect(px - 1, py + 3, 7, 1);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(px + 1, py - 2, 1, 5);
    ctx.fillStyle = '#e2e8f0';
    var propH = ((elapsed * 38) | 0) % 2 === 0 ? 5 : 3;
    ctx.fillRect(px + 6, py + 1 - (propH >> 1), 1, propH);

    // 3. Official 'RACING' Silver Dirigible Blimp cruising smoothly across y: 32
    var blimpX = (WORLD_W + 90 - ((elapsed * 14) % (WORLD_W + 180))) | 0;
    var blimpY = (32 + Math.sin(elapsed * 1.1) * 1.2) | 0;
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(blimpX + 13, blimpY - 5, 4, 2);
    ctx.fillRect(blimpX + 13, blimpY + 4, 4, 2);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(blimpX - 13, blimpY - 3, 28, 7);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(blimpX - 11, blimpY - 4, 24, 7);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(blimpX - 9, blimpY - 4, 20, 2);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(blimpX - 4, blimpY + 4, 9, 2);
    if (((elapsed * 2) | 0) % 2 === 0) {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(blimpX - 13, blimpY, 1, 1);
    }
    drawText3x5(ctx, 'RACING', blimpX - 11, blimpY - 2, '#0f172a', 1, 6);

    // 4. Drifting Colorful Hot-Air Balloon (Mongolfiera) around x: 420..700, y: 30
    var balX = (560 + Math.sin(elapsed * 0.14) * 125) | 0;
    var balY = (30 + Math.cos(elapsed * 0.65) * 3.5) | 0;
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(balX - 5, balY - 6, 11, 8);
    ctx.fillRect(balX - 3, balY - 8, 7, 11);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(balX - 3, balY - 7, 2, 9);
    ctx.fillRect(balX + 2, balY - 7, 2, 9);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(balX, balY - 8, 1, 11);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(balX - 2, balY + 3, 1, 3);
    ctx.fillRect(balX + 2, balY + 3, 1, 3);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(balX - 2, balY + 6, 5, 3);
    if ((elapsed % 4.2) < 0.85) {
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(balX - 3, balY + 1, 7, 5);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(balX, balY + 3, 1, 2);
    }

    // 5. Two Quad-Rotor Camera Drones hovering near Jump Crest (918, 144) & Roman Aqueduct (688, 151)
    renderCameraDrone(ctx, 918, 144, elapsed, 0);
    renderCameraDrone(ctx, 688, 151, elapsed, 2.4);

    // 6. Broadcast TV Helicopter tracking the focused rally car
    renderBroadcastHelicopter(ctx, elapsed, dt, fCar);
  }

  function renderCameraDrone(ctx, baseX, baseY, elapsed, phaseOff) {
    var dx = (baseX + Math.sin(elapsed * 1.9 + phaseOff) * 6) | 0;
    var dy = (baseY + Math.cos(elapsed * 2.7 + phaseOff) * 3) | 0;

    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(dx - 2, dy + 14, 5, 1);

    ctx.globalAlpha = 0.65;
    ctx.fillStyle = '#e2e8f0';
    var rSpin = ((elapsed * 45) | 0) % 2;
    ctx.fillRect(dx - 4, dy - 1, 3 - rSpin, 1);
    ctx.fillRect(dx + 2 + rSpin, dy - 1, 3 - rSpin, 1);

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(dx - 2, dy, 5, 2);
    ctx.fillStyle = ((elapsed * 4) | 0) % 2 === 0 ? '#ef4444' : '#22c55e';
    ctx.fillRect(dx, dy + 1, 1, 1);
  }

  function renderBroadcastHelicopter(ctx, elapsed, dt, fCar) {
    var tx = fCar ? fCar.x - 28 : 560;
    var ty = fCar ? fCar.y - 52 : 520;
    if (ty < 42) ty = 42;
    if (tx < 30) tx = 30;
    if (tx > WORLD_W - 30) tx = WORLD_W - 30;

    if (!heliInitialized) {
      heliX = tx;
      heliY = ty;
      heliInitialized = true;
    } else {
      var follow = dt < 0.2 ? dt * 2.8 : 0.4;
      heliX += (tx - heliX) * follow;
      heliY += (ty - heliY) * follow;
    }

    var hx = (heliX + Math.sin(elapsed * 2.1) * 3) | 0;
    var hy = (heliY + Math.cos(elapsed * 2.6) * 2) | 0;
    var cx = fCar ? fCar.x | 0 : hx + 28;
    var cy = fCar ? fCar.y | 0 : hy + 52;

    // Night Searchlight Cone tracking focused rally car
    if (world.isNight) {
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.moveTo(hx + 2, hy + 3);
      ctx.lineTo(cx - 18, cy + 6);
      ctx.lineTo(cx + 18, cy + 6);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 0.2;
      ctx.fillRect(cx - 12, cy - 5, 24, 10);
    }

    // Ground shadow
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = '#020617';
    ctx.fillRect(hx + 8, hy + 42, 14, 4);
    var shadowSpan = ((elapsed * 32) | 0) % 2 === 0 ? 22 : 14;
    ctx.fillRect(hx + 15 - (shadowSpan >> 1), hy + 43, shadowSpan, 1);

    // Helicopter skids, tail boom & TV broadcast fuselage
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#334155';
    ctx.fillRect(hx - 4, hy + 4, 10, 1);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(hx - 12, hy, 9, 2);
    ctx.fillRect(hx - 13, hy - 2, 2, 4);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(hx - 4, hy - 2, 11, 5);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(hx - 4, hy + 1, 10, 1);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(hx + 3, hy - 1, 4, 2);

    // Spinning main rotor blades & tail rotor
    var rPhase = ((elapsed * 42) | 0) % 4;
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = '#e2e8f0';
    if (rPhase === 0) {
      ctx.fillRect(hx - 13, hy - 4, 28, 1);
    } else if (rPhase === 1) {
      ctx.fillRect(hx - 9, hy - 5, 20, 1);
      ctx.fillRect(hx - 6, hy - 3, 14, 1);
    } else if (rPhase === 2) {
      ctx.fillRect(hx - 4, hy - 4, 10, 1);
    } else {
      ctx.fillRect(hx - 10, hy - 3, 22, 1);
    }
    ctx.fillRect(hx - 14, hy - 1 + (rPhase & 1), 1, 2);
    ctx.globalAlpha = 1;
  }

  function renderPodiumConfetti(ctx, dt) {
    var sim = world.rallySim || world.sim;
    if (!(sim && sim.podiumActive)) return;

    var i;
    for (i = 0; i < CONFETTI_COUNT; i++) {
      confX[i] += (confVX[i] + world.windX * 14) * dt;
      confY[i] += confVY[i] * dt;
      confVY[i] += 38 * dt;
      if (confY[i] > 642) {
        confX[i] = 645 + ((i % 11) - 5) * 3;
        confY[i] = 625;
        confVX[i] = ((i * 19) % 34) - 17;
        confVY[i] = -28 - ((i * 29) % 36);
      }
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = CONFETTI_COLORS[i % 6];
      ctx.fillRect(confX[i] | 0, confY[i] | 0, 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  function renderTunnelSequentialLights(ctx, elapsed) {
    // Sequential Tunnel Lights at (838, 176) & (162, 298)
    var step = ((elapsed * 7) | 0) % 5;
    var k, lx, ly, active;
    for (k = 0; k < 5; k++) {
      active = k === step;
      // Monte Faito Tunnel (838, 176)
      lx = 826 + k * 6;
      ctx.globalAlpha = active ? 0.95 : 0.35;
      ctx.fillStyle = active ? '#fef08a' : '#f59e0b';
      ctx.fillRect(lx, 170, 2, 2);
      if (active && curNightAlpha > 0.2) {
        ctx.globalAlpha = 0.25;
        ctx.fillRect(lx - 2, 170, 6, 8);
      }

      // Amalfi Rock Tunnel (162, 298)
      ly = 288 + k * 5;
      ctx.globalAlpha = active ? 0.95 : 0.35;
      ctx.fillStyle = active ? '#fef08a' : '#f59e0b';
      ctx.fillRect(158, ly, 2, 2);
      if (active && curNightAlpha > 0.2) {
        ctx.globalAlpha = 0.25;
        ctx.fillRect(156, ly - 1, 8, 5);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderWeatherAndNightAtmosphere(ctx, elapsed, dt, cars) {
    var i, x, y;

    // 1. Golden Sunset Directional Wash
    if (curSunsetAlpha > 0.02) {
      ctx.globalAlpha = 0.16 * curSunsetAlpha;
      ctx.fillStyle = '#f97316';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.globalAlpha = 0.14 * curSunsetAlpha;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(0, 0, WORLD_W, 130);
    }

    // 2. Alpine Fog Drifting Mist Bands across y: 100..330
    if (curFogAlpha > 0.02) {
      ctx.fillStyle = '#e2e8f0';
      var band, by, bx;
      for (band = 0; band < 7; band++) {
        by = 104 + band * 32;
        bx = (((elapsed * (10 + band * 2.5)) | 0) + band * 190) % (WORLD_W + 320) - 320;
        ctx.globalAlpha = (0.11 + (band % 3) * 0.04) * curFogAlpha;
        ctx.fillRect(bx, by, 420, 18);
        ctx.fillRect(bx + 540, by + 8, 460, 16);
        ctx.fillRect(bx + 1040, by - 4, 360, 18);
      }
    }

    // 3. Rain Shower Overcast Tint & 140 Diagonal Rain Streaks
    if (curRainAlpha > 0.02) {
      ctx.globalAlpha = 0.18 * curRainAlpha;
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      ctx.fillStyle = '#bae6fd';
      var windShift = 95 + world.windX * 45;
      for (i = 0; i < RAIN_COUNT; i++) {
        rainX[i] += windShift * dt;
        rainY[i] += rainSpd[i] * dt;
        if (rainY[i] >= WORLD_H) {
          rainY[i] -= WORLD_H;
          rainX[i] = (rainX[i] + i * 29) % WORLD_W;
        }
        if (rainX[i] >= WORLD_W) rainX[i] -= WORLD_W;

        x = rainX[i] | 0;
        y = rainY[i] | 0;
        ctx.globalAlpha = 0.48 * curRainAlpha;
        ctx.fillRect(x, y, 1, 3);
        ctx.fillRect(x + 1, y + 3, 1, 3);
      }
    }

    renderTunnelSequentialLights(ctx, elapsed);

    // 4. Night Stage Atmosphere, Stars, Crescent Moon & 21 Architectural Floodlights
    if (curNightAlpha > 0.03) {
      var na = curNightAlpha;

      // Dark indigo Mediterranean night wash
      ctx.globalAlpha = 0.52 * na;
      ctx.fillStyle = '#090e24';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Twinkling stars
      ctx.fillStyle = '#f8fafc';
      for (i = 0; i < STAR_COUNT; i++) {
        var tw = 0.45 + 0.55 * Math.sin(elapsed * 3.2 + i * 1.7);
        ctx.globalAlpha = na * tw;
        ctx.fillRect(STAR_XY[i * 2], STAR_XY[i * 2 + 1], i % 5 === 0 ? 2 : 1, 1);
      }

      // Crescent Moon at (1060, 24) + sea reflection shimmer
      ctx.globalAlpha = 0.2 * na;
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(1054, 18, 14, 14);
      ctx.globalAlpha = 0.95 * na;
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(1057, 20, 7, 9);
      ctx.fillRect(1056, 22, 9, 5);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(1055, 21, 5, 7);
      ctx.globalAlpha = 0.35 * na;
      ctx.fillStyle = '#fef9c3';
      for (i = 0; i < 6; i++) {
        ctx.fillRect(1053 + ((i * 3 + ((elapsed * 4) | 0)) % 10), 678 + i * 6, 6 - (i >> 1), 1);
      }

      // Rotating Amalfi Headland Lighthouse Beam at (105, 592)
      var beamA = elapsed * 0.9;
      var bx1 = (105 + Math.cos(beamA - 0.16) * 95) | 0;
      var by1 = (584 + Math.sin(beamA - 0.16) * 55) | 0;
      var bx2 = (105 + Math.cos(beamA + 0.16) * 95) | 0;
      var by2 = (584 + Math.sin(beamA + 0.16) * 55) | 0;
      ctx.globalAlpha = 0.18 * na;
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.moveTo(105, 584);
      ctx.lineTo(bx1, by1);
      ctx.lineTo(bx2, by2);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 0.95 * na;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(104, 583, 3, 2);

      // Warm glowing village & Centro Storico windows
      for (i = 0; i < WIN_COUNT; i++) {
        x = WIN_XY[i * 2];
        y = WIN_XY[i * 2 + 1];
        ctx.globalAlpha = 0.22 * na;
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - 1, y - 1, 4, 4);
        ctx.globalAlpha = 0.9 * na;
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(x, y, 2, 2);
      }

      // Streetlamp halos
      for (i = 0; i < LAMP_COUNT; i++) {
        x = LAMP_XY[i * 2];
        y = LAMP_XY[i * 2 + 1];
        ctx.globalAlpha = 0.18 * na;
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(x - 6, y - 4, 13, 11);
        ctx.globalAlpha = 0.35 * na;
        ctx.fillRect(x - 3, y - 2, 7, 7);
        ctx.globalAlpha = 0.95 * na;
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x, y, 2, 2);
      }

      // 21 Warm Golden Architectural Floodlights (Pompeii Ruins & 13 Southern Italian Monuments)
      for (i = 0; i < FLOODLIGHT_COUNT; i++) {
        x = FLOODLIGHTS_XY[i * 2];
        y = FLOODLIGHTS_XY[i * 2 + 1];
        ctx.globalAlpha = 0.16 * na;
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(x - 16, y - 20, 32, 26);
        ctx.globalAlpha = 0.26 * na;
        ctx.fillStyle = '#fcd34d';
        ctx.fillRect(x - 10, y - 13, 20, 17);
        ctx.globalAlpha = 0.42 * na;
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(x - 5, y - 6, 10, 8);
        ctx.globalAlpha = 0.9 * na;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x - 4, y + 3, 2, 1);
        ctx.fillRect(x + 3, y + 3, 2, 1);
      }
    }

    // Rally car headlight beams when in Night Stage or inside a Tunnel
    var nCars = cars.length;
    var c, ang, ca, sa;
    for (i = 0; i < nCars; i++) {
      c = cars[i];
      if (!c) continue;
      if (world.isNight || isCarInTunnel(c.x, c.y)) {
        ang = typeof c.angle === 'number' ? c.angle : typeof c.heading === 'number' ? c.heading : 0;
        ca = Math.cos(ang);
        sa = Math.sin(ang);
        ctx.globalAlpha = world.isNight ? 0.22 : 0.16;
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.moveTo(c.x + ca * 4, c.y + sa * 4);
        ctx.lineTo(c.x + ca * 44 - sa * 13, c.y + sa * 44 + ca * 13);
        ctx.lineTo(c.x + ca * 44 + sa * 13, c.y + sa * 44 - ca * 13);
        ctx.closePath();
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    // 5. Post-Wash Sunset & Night Luminous Accents (driven live by curSunsetAlpha & curNightAlpha!)
    var duskGlow = curNightAlpha > curSunsetAlpha * 0.75 ? curNightAlpha : curSunsetAlpha * 0.75;
    if (duskGlow > 0.05) {
      // A. Caltagirone 142-Step Staircase Flickering Candles & Warm Halos
      for (i = 0; i < 5; i++) {
        var cny = 357 + i * 8;
        var flick = (0.72 + 0.28 * Math.sin(elapsed * 9.0 + i * 1.7)) * duskGlow;
        ctx.globalAlpha = flick * 0.35;
        ctx.fillStyle = '#ffb74d';
        ctx.fillRect(406, cny - 1, 5, 4);
        ctx.fillRect(441, cny - 1, 5, 4);
        ctx.globalAlpha = flick;
        ctx.fillStyle = '#fff0a8';
        ctx.fillRect(408, cny, 2, 2);
        ctx.fillRect(442, cny, 2, 2);
      }

      // B. Castello Aragonese 220m Causeway Lanterns & Golden Sea Reflections
      for (i = 0; i < 5; i++) {
        var bly = 638 + i * 6;
        var blf = (0.78 + 0.22 * Math.sin(elapsed * 5.5 + i)) * duskGlow;
        ctx.globalAlpha = blf * 0.32;
        ctx.fillStyle = '#ffca66';
        ctx.fillRect(756, bly - 1, 5, 4);
        ctx.fillRect(767, bly - 1, 5, 4);
        ctx.globalAlpha = blf;
        ctx.fillStyle = '#fff3b8';
        ctx.fillRect(758, bly, 2, 2);
        ctx.fillRect(768, bly, 2, 2);
      }

      // C. Cefalu Arab-Norman Cathedral Golden Stained-Glass Oculus & Bell-Tower Lancets
      var cGlow = (0.72 + 0.28 * Math.sin(elapsed * 2.2)) * duskGlow;
      ctx.globalAlpha = cGlow * 0.32;
      ctx.fillStyle = '#ffb74d';
      ctx.fillRect(609, 127, 6, 6);
      ctx.globalAlpha = cGlow;
      ctx.fillStyle = '#ffe58f';
      ctx.fillRect(611, 129, 2, 2);
      ctx.fillRect(589, 120, 2, 4);
      ctx.fillRect(592, 120, 2, 4);
      ctx.fillRect(630, 120, 2, 4);
      ctx.fillRect(633, 120, 2, 4);

      // D. Lecce Baroque Balcony Warm Lanterns & Riace Pedestal Uplights
      ctx.globalAlpha = duskGlow * 0.88;
      ctx.fillStyle = '#ffe58f';
      ctx.fillRect(465, 427, 2, 2);
      ctx.fillRect(478, 427, 2, 2);
      ctx.fillRect(491, 427, 2, 2);
      ctx.fillRect(415, 448, 2, 2);
      ctx.fillRect(430, 448, 2, 2);

      // E. Ferragosto Night Harbor Pixel Fireworks over Gulf of Naples Horizon (Zero-GC!)
      if (curNightAlpha > 0.25) {
        var fwAlphaBase = curNightAlpha;
        for (i = 0; i < 3; i++) {
          var fCycle = (elapsed * 0.65 + i * 1.37) % 2.4;
          if (fCycle < 1.2) {
            var prog = fCycle / 1.2;
            var fx = i === 0 ? 310 : (i === 1 ? 545 : 795);
            var fy = i === 0 ? 44 : (i === 1 ? 36 : 48);
            var fr = (prog * 19) | 0;
            var fCol = i === 0 ? '#ff6b6b' : (i === 1 ? '#ffd93d' : '#5ce1e6');
            ctx.globalAlpha = (1 - prog) * fwAlphaBase;
            ctx.fillStyle = fCol;
            for (var sp = 0; sp < 8; sp++) {
              var ang = sp * 0.785398 + i * 0.3;
              var px = (fx + Math.cos(ang) * fr) | 0;
              var py = (fy + Math.sin(ang) * fr + prog * prog * 5) | 0;
              ctx.fillRect(px, py, 2, 2);
              if (fr > 4) {
                ctx.fillStyle = '#ffffff';
                ctx.fillRect((fx + Math.cos(ang) * (fr - 3)) | 0, (fy + Math.sin(ang) * (fr - 3)) | 0, 1, 1);
                ctx.fillStyle = fCol;
              }
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    }
  }

  // =========================================================================
  // 11. 8-MODE TRUE 720p BROADCAST CAMERA DIRECTOR (WITH 0.35x SLOW-MOTION)
  // =========================================================================
  function lockCamera1To1() {
    activeCamMode = 0;
    manualCamMode = 0;
    camCurX = 0;
    camCurY = 0;
    camCurW = WORLD_W;
    camCurH = WORLD_H;
    camInitialized = true;
    world.timeScale = 1.0;

    var cam = PixelCity.Camera;
    if (cam) {
      cam.zoomIndex = 0;
      cam.zoom = 1;
      cam.x = 0;
      cam.y = 0;
      cam.viewW = WORLD_W;
      cam.viewH = WORLD_H;
    }
  }

  function updateCameraDirector(dt, cars) {
    // Strictly keep 1:1 full 1280x720 view at all times (zero zoom-in effects)
    lockCamera1To1();
  }

  // =========================================================================
  // 12. COMPACT 720p ENGLISH Racing BROADCAST HUD (640x360 OFFSCREEN CANVAS)
  // =========================================================================
  function updateStandingsOrder(cars, elapsed) {
    var n = cars.length < 5 ? cars.length : 5;
    var i, j, c, keyIdx, keyScore;

    for (i = 0; i < 5; i++) {
      standingsOrder[i] = i;
      c = i < n ? cars[i] : FALLBACK_CARS[i];
      if (!c) {
        standingsScore[i] = -i;
        standingsStageTenths[i] = (600 + i * 14) | 0;
        continue;
      }
      if (typeof c.rank === 'number') {
        standingsScore[i] = 1000 - c.rank;
      } else if (typeof c.totalProgress === 'number') {
        standingsScore[i] = c.totalProgress;
      } else {
        var lap = c.lap || 1;
        var prog = typeof c.progress === 'number' ? c.progress : c.lapProgress || 0;
        standingsScore[i] = lap * 10.0 + prog;
      }

      var st =
        typeof c.stageTime === 'number'
          ? c.stageTime
          : typeof c.elapsedStageTime === 'number'
          ? c.elapsedStageTime
          : (elapsed % 180) + i * 1.2;
      var t10 = (st * 10) | 0;
      if (t10 < 0) t10 = 0;
      if (t10 >= 6000) t10 = 5999;
      standingsStageTenths[i] = t10;
    }

    // Zero-GC 5-element insertion sort
    for (i = 1; i < 5; i++) {
      keyIdx = standingsOrder[i];
      keyScore = standingsScore[keyIdx];
      j = i - 1;
      while (j >= 0 && standingsScore[standingsOrder[j]] < keyScore) {
        standingsOrder[j + 1] = standingsOrder[j];
        j--;
      }
      standingsOrder[j + 1] = keyIdx;
    }
  }

  function drawPaceArrowIcon(ctx, x, y, kind) {
    ctx.fillStyle = '#f8fafc';
    if (kind === 0) {
      ctx.fillRect(x + 6, y + 2, 2, 10);
      ctx.fillRect(x + 4, y + 4, 6, 2);
      ctx.fillRect(x + 2, y + 6, 2, 2);
      ctx.fillRect(x + 10, y + 6, 2, 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x + 2, y + 14, 10, 2);
    } else if (kind === -2) {
      ctx.fillRect(x + 9, y + 4, 2, 11);
      ctx.fillRect(x + 4, y + 2, 6, 2);
      ctx.fillRect(x + 3, y + 4, 2, 7);
      ctx.fillRect(x + 1, y + 8, 6, 2);
      ctx.fillRect(x + 3, y + 10, 2, 2);
    } else if (kind === 2) {
      ctx.fillRect(x + 3, y + 4, 2, 11);
      ctx.fillRect(x + 4, y + 2, 6, 2);
      ctx.fillRect(x + 9, y + 4, 2, 7);
      ctx.fillRect(x + 7, y + 8, 6, 2);
      ctx.fillRect(x + 9, y + 10, 2, 2);
    } else if (kind === 3) {
      ctx.fillRect(x + 3, y + 11, 2, 4);
      ctx.fillRect(x + 3, y + 9, 7, 2);
      ctx.fillRect(x + 8, y + 4, 2, 6);
      ctx.fillRect(x + 6, y + 5, 6, 2);
      ctx.fillRect(x + 8, y + 2, 2, 2);
    } else if (kind < 0) {
      ctx.fillRect(x + 8, y + 7, 2, 8);
      ctx.fillRect(x + 3, y + 5, 7, 2);
      ctx.fillRect(x + 5, y + 3, 2, 6);
      ctx.fillRect(x + 3, y + 4, 2, 4);
    } else {
      ctx.fillRect(x + 4, y + 7, 2, 8);
      ctx.fillRect(x + 4, y + 5, 7, 2);
      ctx.fillRect(x + 7, y + 3, 2, 6);
      ctx.fillRect(x + 9, y + 4, 2, 4);
    }
  }

  function drawWeatherMiniIcon(ctx, x, y, pIdx) {
    if (pIdx <= 1) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(x + 1, y + 1, 3, 3);
      ctx.fillRect(x + 2, y, 1, 5);
      ctx.fillRect(x, y + 2, 5, 1);
    } else if (pIdx === 2) {
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(x + 1, y + 1, 3, 2);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(x, y + 3, 5, 1);
    } else if (pIdx === 3) {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(x, y + 1, 5, 1);
      ctx.fillRect(x + 1, y + 3, 4, 1);
    } else if (pIdx === 4) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(x, y, 5, 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x + 1, y + 3, 1, 2);
      ctx.fillRect(x + 3, y + 3, 1, 2);
    } else {
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x + 1, y, 3, 4);
      ctx.fillStyle = '#0b111e';
      ctx.fillRect(x, y + 1, 2, 2);
    }
  }

  function renderHudToOffscreen(elapsed, cars) {
    if (!hudCtx || hudRenderedElapsed === elapsed) return;
    hudRenderedElapsed = elapsed;

    var ctx = hudCtx;
    ctx.clearRect(0, 0, HUD_W, HUD_H);

    var sim = world.rallySim || world.sim;
    var nCars = cars.length;
    if (focusedCarIdx >= nCars) focusedCarIdx = 0;
    var fCar = cars[focusedCarIdx] || FALLBACK_CARS[0];

    var heatNum = (sim && (sim.heatNumber || sim.heat)) || 1;
    if (heatNum < 1) heatNum = 1;
    if (heatNum > 99) heatNum = 99;

    var gripPct = Math.round(world.weatherGripMultiplier * 100);
    if (gripPct < 0) gripPct = 0;
    if (gripPct > 100) gripPct = 100;

    updateStandingsOrder(cars, elapsed);

    // =====================================================================
    // 1. TOP-LEFT PANEL (x:5, y:5, w:124, h:76) — Standings & Stage Header
    // =====================================================================
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = '#0b111e';
    ctx.fillRect(5, 5, 124, 76);
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#0f2942';
    ctx.fillRect(5, 5, 124, 10);
    ctx.fillStyle = '#00b8ff';
    ctx.fillRect(5, 5, 2, 10);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(5, 5, 124, 1);
    ctx.fillRect(5, 80, 124, 1);
    ctx.fillRect(5, 5, 1, 76);
    ctx.fillRect(128, 5, 1, 76);

    ctx.globalAlpha = 1;
    drawText3x5(ctx, 'MEDITERRANEAN RACING', 9, 8, '#f8fafc', 1, 17);
    drawText3x5Right(ctx, HEAT_STR[heatNum], 126, 8, '#38bdf8', 1);

    var zoneStr = inferZoneName(fCar.x, fCar.y);
    drawText3x5(ctx, zoneStr, 8, 17, '#cbd5e1', 1, 16);
    drawText3x5Right(
      ctx,
      GRIP_STR[gripPct],
      126,
      17,
      gripPct >= 90 ? '#4ade80' : gripPct >= 82 ? '#fbbf24' : '#38bdf8',
      1
    );

    drawWeatherMiniIcon(ctx, 8, 24, curPhaseIdx);
    drawText3x5(ctx, world.timePhaseName, 16, 24, '#94a3b8', 1, 16);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(7, 31, 120, 1);

    // 5-Car Live Standings (P1-P5)
    var leaderIdx = standingsOrder[0];
    var leaderTenths = standingsStageTenths[leaderIdx];
    var r, cIdx, carItem, ry, carNo, tColor, tName, gapTenths, splitGreen, deltaStr;

    for (r = 0; r < 5; r++) {
      cIdx = standingsOrder[r];
      carItem = cars[cIdx] || FALLBACK_CARS[cIdx];
      ry = 34 + r * 9;

      splitGreen =
        (carItem && carItem.splitFlashTimer > 0) ||
        (r > 0 && ((elapsed + cIdx * 3.7) % 19.0) < 0.85);

      if (cIdx === focusedCarIdx) {
        ctx.globalAlpha = 0.65;
        ctx.fillStyle = '#172554';
        ctx.fillRect(6, ry - 1, 122, 8);
      }
      if (splitGreen) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(84, ry - 1, 43, 8);
      }

      ctx.globalAlpha = 1;
      drawText3x5(ctx, RANK_STR[r], 8, ry, r === 0 ? '#fde047' : '#cbd5e1', 1, 2);

      tColor = (carItem && (carItem.primaryCol || carItem.color || carItem.teamColor)) || TEAM_COLORS[cIdx % 5];
      ctx.fillStyle = tColor;
      ctx.fillRect(18, ry, 2, 6);

      carNo = (carItem && (carItem.carNum || carItem.number)) || cIdx + 1;
      if (carNo < 1 || carNo > 9) carNo = (cIdx % 5) + 1;
      drawText3x5(ctx, CAR_BADGE_STR[carNo], 22, ry, '#e2e8f0', 1, 3);

      tName =
        (carItem && (carItem.shortTeam || carItem.teamName || carItem.name)) ||
        TEAM_SHORT_DEFAULT[cIdx % 5];
      drawText3x5(ctx, tName, 36, ry, cIdx === focusedCarIdx ? '#ffffff' : '#94a3b8', 1, 7);

      if (r === 0) {
        if (splitGreen && carItem && typeof carItem.splitDelta === 'number' && carItem.splitDelta < 0) {
          gapTenths = Math.min(999, Math.round(Math.abs(carItem.splitDelta) * 10));
          drawText3x5Right(ctx, DELTA_MINUS_STR[gapTenths], 126, ry, '#4ade80', 1);
        } else {
          drawText3x5Right(ctx, TIME_TENTHS_STR[leaderTenths], 126, ry, '#f8fafc', 1);
        }
      } else {
        if (carItem && typeof carItem.splitDelta === 'number' && carItem.splitDelta < 0 && splitGreen) {
          gapTenths = Math.min(999, Math.round(Math.abs(carItem.splitDelta) * 10));
          deltaStr = DELTA_MINUS_STR[gapTenths];
        } else {
          if (carItem && typeof carItem.deltaSec === 'number') {
            gapTenths = Math.round(Math.abs(carItem.deltaSec) * 10);
          } else if (carItem && typeof carItem.gap === 'number') {
            gapTenths = Math.round(Math.abs(carItem.gap) * 10);
          } else {
            gapTenths = Math.abs(standingsStageTenths[cIdx] - leaderTenths);
            if (gapTenths === 0) gapTenths = r * 11;
          }
          if (gapTenths >= 3000) gapTenths = 2999;
          deltaStr = DELTA_PLUS_STR[gapTenths];
        }
        drawText3x5Right(
          ctx,
          deltaStr,
          126,
          ry,
          splitGreen ? '#4ade80' : '#fbbf24',
          1
        );
      }
    }

    // =====================================================================
    // 2. TOP-RIGHT PANEL (x:516, y:5, w:119, h:46) — Pace Notes & Cam Badge
    // =====================================================================
    computePaceNoteForCar(fCar);

    ctx.globalAlpha = 0.82;
    ctx.fillStyle = '#0b111e';
    ctx.fillRect(516, 5, 119, 46);
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(516, 5, 119, 1);
    ctx.fillRect(516, 50, 119, 1);
    ctx.fillRect(516, 5, 1, 46);
    ctx.fillRect(634, 5, 1, 46);

    // Co-driver Pace Note Severity Square (x: 519, y: 8, w: 19, h: 19)
    ctx.globalAlpha = 1;
    ctx.fillStyle = paceSevColor;
    ctx.fillRect(519, 8, 19, 19);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(519, 8, 19, 1);
    if (paceSevStr.length === 1) {
      drawText4x6(ctx, paceSevStr, 525, 12, '#ffffff', 2, 1);
    } else {
      drawText3x5(ctx, paceSevStr, 522, 13, '#ffffff', 2, 2);
    }

    drawPaceArrowIcon(ctx, 540, 9, paceArrowKind);

    drawText3x5(ctx, paceMainStr, 556, 9, '#f8fafc', 1, 19);
    drawText3x5(ctx, paceSubStr, 556, 17, '#38bdf8', 1, 19);

    // Stage Progress Bar + % + L1/2
    var rawProg = typeof fCar.progress === 'number' ? fCar.progress : fCar.lapProgress || 0;
    if (rawProg > 1.0 && rawProg <= 100.0) rawProg *= 0.01;
    if (rawProg < 0) rawProg = 0;
    if (rawProg > 1) rawProg = 1;
    var progPct = Math.round(rawProg * 100);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(519, 30, 66, 4);
    ctx.fillStyle = '#00b8ff';
    ctx.fillRect(519, 30, Math.round(66 * rawProg), 4);

    drawText3x5(ctx, PCT_STR[progPct], 588, 29, '#e2e8f0', 1, 4);
    var lapIdx = (sim && sim.podiumActive) ? 2 : ((fCar.lap || 1) >= 2 ? 1 : 0);
    drawText3x5Right(ctx, LAP_STR[lapIdx], 632, 29, '#fde047', 1);

    // Blinking Red LIVE Camera Mode Badge (or SLOW-MO 0.35X)
    var blinkLive = ((elapsed * 2.6) | 0) % 2 === 0;
    if (world.timeScale < 0.9) {
      ctx.fillStyle = blinkLive ? '#dc2626' : '#d97706';
      ctx.fillRect(519, 38, 60, 9);
      drawText3x5(ctx, 'SLOW-MO 0.35X', 522, 40, '#ffffff', 1, 13);
      drawText3x5Right(ctx, 'REPLAY', 632, 40, '#fde047', 1);
    } else {
      ctx.fillStyle = blinkLive ? '#ef4444' : '#7f1d1d';
      ctx.fillRect(520, 40, 4, 4);
      drawText3x5(ctx, 'LIVE', 526, 40, '#fca5a5', 1, 4);
      var camLabel =
        freeWalkYieldTimer > 0 ? 'FREE WALK' : CAM_MODE_LABELS[activeCamMode];
      drawText3x5Right(ctx, camLabel, 632, 40, '#94a3b8', 1);
    }

    // =====================================================================
    // 3. BOTTOM-LEFT PANEL (x:5, y:302, w:88, h:53) — Course Minimap
    // =====================================================================
    var mmX = 5;
    var mmY = 302;
    var mmW = 88;
    var mmH = 53;
    var inX = 8;
    var inY = 305;
    var inW = 82;
    var inH = 47;
    var scaleX = inW / WORLD_W;
    var scaleY = inH / WORLD_H;

    ctx.globalAlpha = 0.78;
    ctx.fillStyle = '#09111f';
    ctx.fillRect(mmX, mmY, mmW, mmH);
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(mmX, mmY, mmW, 1);
    ctx.fillRect(mmX, mmY + mmH - 1, mmW, 1);
    ctx.fillRect(mmX, mmY, 1, mmH);
    ctx.fillRect(mmX + mmW - 1, mmY, 1, mmH);

    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#132e1e';
    ctx.fillRect(inX + 8, inY + 6, inW - 8, inH - 9);

    // Circuit Outline (sim.trackOutlinePts or FALLBACK_TRACK_PTS)
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    var pts = sim && sim.trackOutlinePts;
    var k, px, py;
    if (pts && pts.length >= 6) {
      if (typeof pts[0] === 'number') {
        for (k = 0; k < pts.length; k += 2) {
          px = inX + pts[k] * scaleX;
          py = inY + pts[k + 1] * scaleY;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      } else {
        for (k = 0; k < pts.length; k++) {
          px = inX + pts[k].x * scaleX;
          py = inY + pts[k].y * scaleY;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
    } else {
      for (k = 0; k < 32; k++) {
        px = inX + FALLBACK_TRACK_PTS[k * 2] * scaleX;
        py = inY + FALLBACK_TRACK_PTS[k * 2 + 1] * scaleY;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    }
    ctx.closePath();
    ctx.stroke();

    // Finish Arch Marker on Minimap (530, 592)
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect((inX + 530 * scaleX) | 0, (inY + 592 * scaleY - 1) | 0, 2, 3);

    // Cyan Current Camera Viewport Rectangle
    var cam = PixelCity.Camera;
    var cvx = cam && typeof cam.x === 'number' ? cam.x : 0;
    var cvy = cam && typeof cam.y === 'number' ? cam.y : 0;
    var cvw = cam && typeof cam.viewW === 'number' ? cam.viewW : WORLD_W;
    var cvh = cam && typeof cam.viewH === 'number' ? cam.viewH : WORLD_H;
    var rx = Math.round(inX + cvx * scaleX);
    var ryRect = Math.round(inY + cvy * scaleY);
    var rw = Math.max(4, Math.round(cvw * scaleX));
    var rh = Math.max(3, Math.round(cvh * scaleY));
    if (rx < inX) rx = inX;
    if (ryRect < inY) ryRect = inY;
    if (rx + rw > inX + inW) rw = inX + inW - rx;
    if (ryRect + rh > inY + inH) rh = inY + inH - ryRect;

    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(rx, ryRect, rw, 1);
    ctx.fillRect(rx, ryRect + rh - 1, rw, 1);
    ctx.fillRect(rx, ryRect, 1, rh);
    ctx.fillRect(rx + rw - 1, ryRect, 1, rh);

    // 5 Color-Coded Live Car Dots
    for (k = 0; k < nCars && k < 5; k++) {
      carItem = cars[k];
      if (!carItem) continue;
      px = Math.round(inX + carItem.x * scaleX);
      py = Math.round(inY + carItem.y * scaleY);
      if (k === focusedCarIdx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px - 2, py - 2, 5, 5);
      }
      ctx.fillStyle = (carItem.color || carItem.teamColor) || TEAM_COLORS[k % 5];
      ctx.fillRect(px - 1, py - 1, 3, 3);
    }

    // =====================================================================
    // 4. BOTTOM-RIGHT PANEL (x:514, y:312, w:121, h:43) — Car Telemetry
    // =====================================================================
    var fColor = (fCar && (fCar.color || fCar.teamColor)) || TEAM_COLORS[focusedCarIdx % 5];
    var fNum = (fCar && (fCar.carNum || fCar.number)) || focusedCarIdx + 1;
    if (fNum < 1 || fNum > 9) fNum = (focusedCarIdx % 5) + 1;

    ctx.globalAlpha = 0.84;
    ctx.fillStyle = '#0b111e';
    ctx.fillRect(514, 312, 121, 43);
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(514, 312, 121, 1);
    ctx.fillRect(514, 354, 121, 1);
    ctx.fillRect(634, 312, 1, 43);
    ctx.fillStyle = fColor;
    ctx.fillRect(514, 312, 3, 43);

    // Top Row: Focused Car #01-#05 Badge + Surface Pill
    ctx.globalAlpha = 1;
    ctx.fillStyle = fColor;
    ctx.fillRect(520, 315, 16, 7);
    drawText3x5(ctx, CAR_BADGE_STR[fNum], 522, 316, '#020617', 1, 3);

    var fTeam =
      (fCar && (fCar.shortTeam || fCar.teamName || fCar.name)) ||
      TEAM_SHORT_DEFAULT[focusedCarIdx % 5];
    drawText3x5(ctx, fTeam, 539, 316, '#e2e8f0', 1, 7);

    var surfLabel = normalizeSurfaceLabel(fCar && fCar.surface, fCar.x, fCar.y);
    var surfBg =
      surfLabel === 'GRAVEL'
        ? '#b45309'
        : surfLabel === 'COBBLE'
        ? '#9a3412'
        : surfLabel === 'MUD'
        ? '#713f12'
        : '#1e3a8a';
    ctx.fillStyle = surfBg;
    ctx.fillRect(598, 315, 33, 7);
    drawText3x5(ctx, surfLabel, 603, 316, '#f8fafc', 1, 6);

    // Middle Row: Large Digital KMH Speed + G1-G6 Gear Box + 12-Segment LED RPM Bar
    var kmh = 0;
    if (fCar) {
      if (typeof fCar.speedKmh === 'number') {
        kmh = Math.round(fCar.speedKmh);
      } else if (typeof fCar.kmh === 'number') {
        kmh = Math.round(fCar.kmh);
      } else if (typeof fCar.speed === 'number') {
        kmh = fCar.speed > 40 ? Math.round(fCar.speed * 1.15) : Math.round(fCar.speed * 2.2);
      }
    }
    if (kmh < 0) kmh = 0;
    if (kmh > 999) kmh = 999;

    drawText4x6Right(ctx, INT_STR[kmh], 550, 325, '#ffffff', 2);
    drawText3x5(ctx, 'KMH', 553, 331, '#38bdf8', 1, 3);

    // Gear Box (G1-G6)
    var gear = fCar && typeof fCar.gear === 'number' ? (fCar.gear | 0) : kmh < 50 ? 2 : kmh < 95 ? 3 : kmh < 130 ? 4 : 5;
    if (gear < 0) gear = 7;
    if (gear > 7) gear = 6;
    ctx.fillStyle = '#172554';
    ctx.fillRect(568, 324, 15, 13);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(568, 324, 15, 1);
    drawText4x6(ctx, GEAR_STR[gear], 571, 328, '#fde047', 1, 2);

    // 12-Segment LED RPM Bar (x: 587..631, 12 crisp 3x11 segments)
    var rpmNorm = fCar && typeof fCar.rpm === 'number' ? fCar.rpm : 0.72;
    if (rpmNorm > 1.5) rpmNorm = rpmNorm / 8500;
    if (rpmNorm < 0.1) rpmNorm = 0.1;
    if (rpmNorm > 1.0) rpmNorm = 1.0;
    var litLeds = Math.round(rpmNorm * 12);
    var redBlink = litLeds >= 11 && (((elapsed * 16) | 0) % 2 === 0);
    var led;
    for (led = 0; led < 12; led++) {
      if (led < litLeds) {
        ctx.fillStyle =
          led < 7
            ? '#22c55e'
            : led < 10
            ? '#eab308'
            : redBlink
            ? '#ffffff'
            : '#ef4444';
      } else {
        ctx.fillStyle = '#1e293b';
      }
      ctx.fillRect(587 + led * 4, 325, 3, 11);
    }

    // Bottom Row: COND % & DIRT %
    var rawCond = fCar && typeof fCar.condition === 'number' ? fCar.condition : fCar && typeof fCar.cond === 'number' ? fCar.cond : 100;
    if (rawCond <= 1.0 && rawCond > 0) rawCond *= 100;
    var condPct = Math.round(rawCond);
    if (condPct < 0) condPct = 0;
    if (condPct > 100) condPct = 100;

    var rawDirt = fCar && typeof fCar.dirt === 'number' ? fCar.dirt : fCar && typeof fCar.mud === 'number' ? fCar.mud : Math.round(curWetness * 42);
    if (rawDirt <= 1.0 && rawDirt > 0) rawDirt *= 100;
    var dirtPct = Math.round(rawDirt);
    if (dirtPct < 0) dirtPct = 0;
    if (dirtPct > 100) dirtPct = 100;

    drawText3x5(
      ctx,
      COND_STR[condPct],
      520,
      345,
      condPct >= 75 ? '#4ade80' : condPct >= 45 ? '#fbbf24' : '#ef4444',
      1,
      9
    );
    drawText3x5Right(ctx, DIRT_STR[dirtPct], 631, 345, '#d6d3d1', 1);

    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // Pre-allocated Luminarie festival arch coordinates & LED palette (Strict Zero-GC)
  var LUMI_COUNT = 5;
  var LUMI_XYW = new Int16Array([622, 434, 28, 622, 514, 28, 626, 342, 28, 574, 616, 26, 682, 616, 26]);
  var LUMI_COLS = ['#ffd84d', '#ffffff', '#38bdf8', '#ff4d6d', '#4ade80'];

  // =========================================================================
  // NORTHERNMOST LAND 2.5x HIGH-DETAIL ITALIAN EXPRESS TRAIN (Frecciarossa-style)
  // 4 articulated 50x18px coaches with tapered bullet nose, panoramic windows,
  // sliding doors, roof HVAC pods, bogie wheels & sparkling diamond pantographs!
  // =========================================================================
  function drawRailwayTunnelPortal(ctx, px, isWest, trainApproaching, isNight) {
    // 3D Limestone Masonry Tunnel Portal Overlay & Cliff Cap for Northern Express Train
    // Covers y: 90..126 so the 2.5x train smoothly slides inside/outside behind the masonry arch!
    var baseX = isWest ? px - 16 : px;
    var mouthX = isWest ? px - 3 : px - 1;

    ctx.globalAlpha = 1;
    // Cliff rock / hillside shoulder behind & above portal
    ctx.fillStyle = '#181310';
    ctx.fillRect(baseX - 1, 91, 19, 34);
    ctx.fillStyle = '#6f6659';
    ctx.fillRect(baseX, 92, 17, 32);
    ctx.fillStyle = '#8c8171';
    ctx.fillRect(baseX + (isWest ? 1 : 2), 93, 12, 10);
    // Lush Mediterranean turf & hanging ivy cap on top of tunnel ridge
    ctx.fillStyle = '#3b6e35';
    ctx.fillRect(baseX - 1, 89, 19, 5);
    ctx.fillStyle = '#5ca349';
    ctx.fillRect(baseX + 1, 90, 14, 2);

    // Dressed travertine masonry portal facade + arch voussoirs
    ctx.fillStyle = '#181310';
    ctx.fillRect(isWest ? (px - 6) : (px - 2), 95, 8, 29);
    ctx.fillStyle = '#d9ccb6';
    ctx.fillRect(isWest ? (px - 5) : (px - 1), 96, 6, 27);
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(isWest ? (px - 5) : (px - 1), 96, 6, 2); // cornice lintel
    // Keystone highlight
    ctx.fillStyle = '#fff8eb';
    ctx.fillRect(isWest ? (px - 3) : (px + 1), 97, 2, 2);

    // Dark recessed tunnel mouth edge (train clips cleanly at px!)
    ctx.fillStyle = '#0e0c10';
    ctx.fillRect(mouthX, 99, 4, 22);
    // Warm headlight glow spilling from tunnel mouth just before train emerges
    if (trainApproaching) {
      ctx.globalAlpha = isNight ? 0.55 : 0.30;
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(isWest ? (px + 1) : (px - 11), 104, 10, 14);
      ctx.globalAlpha = 1;
    }

    // Trackside railway signal mast (green when clear, amber/red when train near portal)
    var sigX = isWest ? (px + 4) : (px - 6);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sigX, 95, 2, 16);
    ctx.fillStyle = trainApproaching ? '#f59e0b' : '#22c55e';
    ctx.fillRect(sigX, 96, 2, 2);
  }

  function renderNorthernExpressTrain(ctx, elapsed) {
    var trackStart = 128;
    var trackEnd = 1278;
    var span = trackEnd - trackStart;
    var speed = 92.0;
    var numCars = 4;
    var carLen = 50; // 2.5x larger than original 20px
    var carH = 17;   // 2.5x larger than original 7px
    var gap = 3;
    var totalLen = numCars * carLen + (numCars - 1) * gap;
    var cycle = span * 2 + totalLen * 2 + 120;
    var raw = (elapsed * speed) % cycle;
    var halfCycle = span + totalLen + 60;
    var dir = raw < halfCycle ? 1 : -1;
    var headX = dir > 0
      ? (trackStart - 10 + raw)
      : (trackEnd + 10 - (raw - halfCycle));
    var ty = 102; // rests wheels squarely on rails at y: 118..120
    var isNight = curNightAlpha > 0.18;
    var wheelTick = ((elapsed * 24) | 0) & 1;

    var portalWestX = 138;
    var portalEastX = 1264;
    var westApproach = (dir > 0 && headX > portalWestX - 60 && headX < portalWestX + totalLen + 20) ||
                       (dir < 0 && headX < portalWestX + 90 && headX > portalWestX - totalLen - 20);
    var eastApproach = (dir < 0 && headX < portalEastX + 60 && headX > portalEastX - totalLen - 20) ||
                       (dir > 0 && headX > portalEastX - 90 && headX < portalEastX + totalLen + 20);

    // Clip train strictly between West & East Tunnel Portals [138..1264]
    ctx.save();
    ctx.beginPath();
    ctx.rect(portalWestX, 86, portalEastX - portalWestX, 42);
    ctx.clip();

    ctx.globalAlpha = 1;

    // Ground/rail shadow beneath entire train
    for (var sc = 0; sc < numCars; sc++) {
      var sx = Math.round(dir > 0 ? (headX - sc * (carLen + gap) - carLen) : (headX + sc * (carLen + gap)));
      var sDrawX = Math.max(126, sx);
      var sDrawW = Math.min(1280, sx + carLen) - sDrawX;
      if (sDrawW > 2) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#181310';
        ctx.fillRect(sDrawX, ty + carH, sDrawW, 3);
        ctx.globalAlpha = 1;
      }
    }

    for (var c = 0; c < numCars; c++) {
      var cx = Math.round(dir > 0 ? (headX - c * (carLen + gap) - carLen) : (headX + c * (carLen + gap)));
      if (cx + carLen < 126 || cx > 1280) continue;

      var isFrontLoco = (c === 0);
      var isRearLoco = (c === numCars - 1);
      var drawX = Math.max(126, cx);
      var drawR = Math.min(1280, cx + carLen);
      var drawW = drawR - drawX;
      if (drawW <= 4) continue;

      // Helper to clip-safe fillRect within track bounds [126..1280]
      function cRect(x, y, w, h, col) {
        var x0 = x < portalWestX ? portalWestX : x;
        var x1 = (x + w) > portalEastX ? portalEastX : (x + w);
        if (x1 > x0) {
          ctx.fillStyle = col;
          ctx.fillRect(x0, y, x1 - x0, h);
        }
      }

      // 1. Crisp 1px #181310 outer silhouette (tapered aerodynamic nose on front/rear locomotives!)
      var noseTrimL = (isFrontLoco && dir < 0) || (isRearLoco && dir > 0);
      var noseTrimR = (isFrontLoco && dir > 0) || (isRearLoco && dir < 0);
      var topL = cx + (noseTrimL ? 7 : 0);
      var topR = cx + carLen - (noseTrimR ? 7 : 0);
      var midL = cx + (noseTrimL ? 3 : 0);
      var midR = cx + carLen - (noseTrimR ? 3 : 0);

      // Stepped aerodynamic hull outline
      cRect(topL, ty, topR - topL, 4, '#181310');
      cRect(midL, ty + 3, midR - midL, 5, '#181310');
      cRect(cx,   ty + 7, carLen, carH - 8, '#181310');

      // 2. Metallic Crimson & Pearl-Silver High-Speed Livery
      cRect(topL + 1, ty + 1, (topR - topL) - 2, 3, '#c81e1e');   // Crimson roof shroud
      cRect(topL + 2, ty + 1, (topR - topL) - 4, 1, '#f87171');   // Sunlit metallic roof specular highlight
      cRect(midL + 1, ty + 4, (midR - midL) - 2, 7, '#f1f5f9');   // Pearl-silver upper body
      cRect(cx + 1,   ty + 11, carLen - 2, 3, '#b91c1c');         // Bold crimson lower aero skirt
      cRect(cx + 1,   ty + 10, carLen - 2, 1, '#f59e0b');         // Gold Italian express pinstripe
      cRect(cx + 2,   ty + 14, carLen - 4, 2, '#1e242c');         // Recessed dark undercarriage

      // 3. Roof HVAC Air-Conditioning Pods
      cRect(cx + 14, ty - 1, 9, 2, '#475569');
      cRect(cx + 15, ty - 1, 7, 1, '#cbd5e1');
      cRect(cx + 30, ty - 1, 9, 2, '#475569');
      cRect(cx + 31, ty - 1, 7, 1, '#cbd5e1');

      // 4. Dark Continuous Panoramic Window Ribbon + Framed Windows + Sliding Doors
      cRect(midL + 3, ty + 4, (midR - midL) - 6, 6, '#1e293b');
      var winStart = cx + (noseTrimL ? 11 : 7);
      var winEnd   = cx + carLen - (noseTrimR ? 13 : 9);
      for (var wx = winStart; wx <= winEnd; wx += 7) {
        // Framed 5x4 panoramic passenger window
        cRect(wx, ty + 5, 5, 4, isNight ? '#ffd95e' : '#3b73a3');
        if (!isNight) {
          cRect(wx, ty + 5, 2, 1, '#bfe8ff'); // sky glint reflection
        } else {
          cRect(wx + 1, ty + 7, 2, 2, '#b45309'); // warm interior seat/passenger silhouette
        }
      }

      // Sliding boarding doors with silver trim & red safety strip (at coach ends)
      if (!noseTrimL) {
        cRect(cx + 2, ty + 4, 4, 10, '#cbd5e1');
        cRect(cx + 3, ty + 5, 2, 4, isNight ? '#ffe073' : '#4a85b5');
        cRect(cx + 3, ty + 10, 2, 1, '#dc2626');
      }
      if (!noseTrimR) {
        cRect(cx + carLen - 6, ty + 4, 4, 10, '#cbd5e1');
        cRect(cx + carLen - 5, ty + 5, 2, 4, isNight ? '#ffe073' : '#4a85b5');
        cRect(cx + carLen - 5, ty + 10, 2, 1, '#dc2626');
      }

      // 5. Aerodynamic Driver Cockpit Windshield + Twin LED Headlights / Red Taillights
      if (noseTrimR) {
        cRect(cx + carLen - 9, ty + 3, 5, 4, '#0f172a');
        cRect(cx + carLen - 8, ty + 4, 3, 2, '#7dd3fc'); // cockpit glass glint
        if (isFrontLoco) {
          cRect(cx + carLen - 3, ty + 9, 3, 2, '#fffbe0'); // twin LED headlights
          cRect(cx + carLen - 6, ty + 2, 2, 1, '#fffbe0'); // center top headlight
          if (isNight) {
            ctx.globalAlpha = 0.24;
            cRect(cx + carLen, ty + 7, 28, 7, '#fff3b0');
            ctx.globalAlpha = 1;
          }
        } else {
          cRect(cx + carLen - 2, ty + 9, 2, 2, '#ff2a2a'); // crimson taillights
        }
      }
      if (noseTrimL) {
        cRect(cx + 4, ty + 3, 5, 4, '#0f172a');
        cRect(cx + 5, ty + 4, 3, 2, '#7dd3fc');
        if (isFrontLoco) {
          cRect(cx, ty + 9, 3, 2, '#fffbe0');
          cRect(cx + 4, ty + 2, 2, 1, '#fffbe0');
          if (isNight) {
            ctx.globalAlpha = 0.24;
            cRect(cx - 28, ty + 7, 28, 7, '#fff3b0');
            ctx.globalAlpha = 1;
          }
        } else {
          cRect(cx, ty + 9, 2, 2, '#ff2a2a');
        }
      }

      // 6. Detailed Underbody Bogies & Rotating Metallic Wheelsets (2 bogies per coach)
      var bogieOffsets = [7, carLen - 16];
      for (var bi = 0; bi < 2; bi++) {
        var bx = cx + bogieOffsets[bi];
        cRect(bx, ty + 15, 9, 3, '#181a1f');
        // Twin wheel hubs with animated rotation highlight
        cRect(bx + 1, ty + 16, 2, 2, wheelTick ? '#cbd5e1' : '#64748b');
        cRect(bx + 6, ty + 16, 2, 2, wheelTick ? '#64748b' : '#cbd5e1');
      }

      // 7. Corrugated Articulated Vestibule Coupler between coaches
      if (c < numCars - 1) {
        var linkX = dir > 0 ? (cx - gap) : (cx + carLen);
        cRect(linkX, ty + 3, gap, 11, '#181310');
        cRect(linkX + 1, ty + 4, Math.max(1, gap - 2), 9, '#475569');
      }

      // 8. Detailed Diamond-Frame Overhead Pantographs touching catenary wire (cars 0 & 2) + electric spark!
      if (c === 0 || c === 2) {
        var pBaseX = cx + 23;
        cRect(pBaseX,     ty - 1, 6, 1, '#334155'); // base insulator
        cRect(pBaseX + 1, ty - 3, 1, 2, '#64748b'); // lower arm L
        cRect(pBaseX + 4, ty - 3, 1, 2, '#64748b'); // lower arm R
        cRect(pBaseX,     ty - 5, 1, 2, '#94a3b8'); // upper knee L
        cRect(pBaseX + 5, ty - 5, 1, 2, '#94a3b8'); // upper knee R
        cRect(pBaseX - 1, ty - 6, 8, 1, '#e2e8f0'); // carbon contact shoe touching wire at y=96
        // Occasional crisp cyan-white pantograph electric arc spark!
        if ((((elapsed * 14 + c * 5) | 0) % 19) === 0) {
          cRect(pBaseX + 2, ty - 7, 3, 2, '#38bdf8');
          cRect(pBaseX + 3, ty - 7, 1, 1, '#ffffff');
        }
      }
    }

    ctx.restore();

    // Overlay 3D limestone masonry tunnel portals over clipped railway ends
    drawRailwayTunnelPortal(ctx, portalWestX, true, westApproach, isNight);
    drawRailwayTunnelPortal(ctx, portalEastX, false, eastApproach, isNight);

    // Subtle twilight golden arch glow inside the NE Colosseum (cx: 1212, cy: 194)
    if (curNightAlpha > 0.12) {
      var glowA = Math.min(0.62, curNightAlpha * 0.78);
      ctx.globalAlpha = glowA;
      ctx.fillStyle = '#ff9c38';
      var glowPts = [
        [1168, 180], [1176, 184], [1184, 188], [1192, 190], [1234, 189], [1244, 185], [1252, 180],
        [1172, 169], [1180, 173], [1188, 176]
      ];
      for (var gi = 0; gi < glowPts.length; gi++) {
        ctx.fillRect(glowPts[gi][0], glowPts[gi][1], 3, 5);
      }
      // Warm sparkling twilight window lights across the Southeast Cliff Village!
      ctx.fillStyle = '#ffe073';
      var cliffLights = [
        [1180, 522], [1202, 520], [1250, 522], [1162, 542], [1182, 544],
        [1217, 545], [1236, 533], [1250, 544], [1154, 568], [1174, 570],
        [1194, 572], [1234, 572], [1254, 570], [1160, 596], [1180, 598],
        [1202, 596], [1224, 598], [1244, 596], [1264, 598], [1196, 620],
        [1218, 620], [1240, 620]
      ];
      for (var cl = 0; cl < cliffLights.length; cl++) {
        ctx.fillRect(cliffLights[cl][0], cliffLights[cl][1], 2, 2);
      }
      ctx.globalAlpha = 1;
    }
  }

  function renderSouthernIconsLive(ctx, elapsed) {
    // 1. Capri Blue Grotto pulsing electric-cyan cave glow (x: 82..100, y: 443..451)
    var grottoPulse = 0.5 + 0.5 * Math.sin(elapsed * 3.1);
    ctx.globalAlpha = (0.34 + 0.36 * grottoPulse) * (curNightAlpha > 0.2 ? 1.35 : 1.0);
    if (ctx.globalAlpha > 0.95) ctx.globalAlpha = 0.95;
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(83, 444, 15, 5);
    ctx.globalAlpha = 0.5 + 0.4 * grottoPulse;
    ctx.fillStyle = '#a5f3fc';
    ctx.fillRect(87, 446, 8, 2);

    // 2. Stromboli Distant Volcanic Island Intermittent Lava Eruption Sparks (884, 75)
    var eruptCycle = (elapsed * 0.42) % 1.0;
    if (eruptCycle < 0.32) {
      var eIntensity = Math.sin((eruptCycle / 0.32) * Math.PI);
      ctx.globalAlpha = eIntensity * (0.55 + curNightAlpha * 0.4);
      ctx.fillStyle = '#ff4d1a';
      ctx.fillRect(881, 72, 6, 4);
      ctx.fillStyle = '#fde047';
      ctx.fillRect((882 + Math.sin(elapsed * 19) * 3) | 0, (70 - eruptCycle * 18) | 0, 2, 2);
      ctx.fillRect((885 - Math.cos(elapsed * 15) * 3) | 0, (71 - eruptCycle * 14) | 0, 2, 2);
    }

    // 3. Polignano Grotta Palazzese warm candle flicker inside cliff cave (102, 129)
    var candleFlick = ((elapsed * 9) | 0) & 1;
    ctx.globalAlpha = 0.38 + candleFlick * 0.28 + curNightAlpha * 0.25;
    ctx.fillStyle = '#ffae42';
    ctx.fillRect(98, 128, 9, 4);

    // 4. Cruising Pastel Vespa Scooter along Autostrada Seaside Palm Promenade (x: 792..1110, y: 564)
    var vSpan = 310;
    var vRaw = (elapsed * 22.0) % (vSpan * 2);
    var vDir = vRaw < vSpan ? 1 : -1;
    var vx = (795 + (vDir > 0 ? vRaw : vSpan * 2 - vRaw)) | 0;
    var vy = 564;
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#181310';
    ctx.fillRect(vx - 3, vy, 7, 4);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(vx - 2, vy + 1, 5, 2);
    ctx.fillStyle = '#f5efe4';
    ctx.fillRect(vx, vy - 2, 2, 2); // Rider helmet
    if (curNightAlpha > 0.2) {
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(vDir > 0 ? vx + 4 : vx - 9, vy + 1, 6, 2);
    }

    // 4B. Valle delle Ferriere Spinning Watermill Wheel (1169, 452) & Sparkling Millpond (1208, 456)
    var wSpin = ((elapsed * 6.0) | 0) & 1;
    ctx.globalAlpha = 1;
    ctx.fillStyle = wSpin ? '#d4a36a' : '#8c5d38';
    ctx.fillRect(1165, 452, 9, 1);
    ctx.fillRect(1169, 448, 1, 9);
    ctx.fillStyle = wSpin ? '#8c5d38' : '#d4a36a';
    ctx.fillRect(1166, 449, 2, 2);
    ctx.fillRect(1171, 454, 2, 2);
    ctx.globalAlpha = 0.65 + 0.3 * Math.sin(elapsed * 5.0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(1164 + (wSpin ? 1 : 0), 457, 10, 2);
    ctx.fillRect((1198 + Math.sin(elapsed * 2.4) * 6) | 0, 452, 5, 1);
    ctx.fillRect((1210 - Math.cos(elapsed * 2.1) * 6) | 0, 460, 4, 1);

    // 7. Cruising Traditional Wooden Gozzo Fishing Boats & Lateen Sailboats (Zero-GC)
    var nightFactor = (typeof phaseNight !== 'undefined') ? phaseNight : 0;
    var gozzoPhase = elapsed * 10;
    for (var gb = 0; gb < 4; gb++) {
      var gx, gy, gdir, hullCol;
      if (gb < 2) {
        // Southern Gulf of Naples horizontal cruisers
        gdir = gb === 0 ? 1 : -1;
        gx = gb === 0
          ? 208 + (((gozzoPhase * 0.9 + 120) % 445) | 0)
          : 650 - (((gozzoPhase * 0.75 + 240) % 430) | 0);
        gy = gb === 0 ? 684 : 698;
        hullCol = gb === 0 ? '#d94b38' : '#1f64b5';
      } else {
        // Western Mediterranean coastal cruisers
        gdir = gb === 2 ? 1 : -1;
        gx = gb === 2 ? 16 : 26;
        gy = gb === 2
          ? 272 + (((gozzoPhase * 0.65 + 40) % 210) | 0)
          : 470 - (((gozzoPhase * 0.55 + 90) % 190) | 0);
        hullCol = gb === 2 ? '#e6a832' : '#2e8b57';
      }
      var bob = ((Math.sin(elapsed * 3.1 + gb * 1.9) * 1.1) | 0);
      var by = gy + bob;
      // Trailing white water wake
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#c8f0ff';
      if (gb < 2) {
        ctx.fillRect(gx - gdir * 9, by + 3, 7, 1);
        ctx.fillRect(gx - gdir * 14, by + 4, 4, 1);
      } else {
        ctx.fillRect(gx + 1, by - gdir * 8, 2, 5);
      }
      ctx.globalAlpha = 1;
      // Gozzo wooden hull + white stripe + triangular lateen sail
      ctx.fillStyle = '#181310';
      ctx.fillRect(gx - 6, by, 12, 5);
      ctx.fillStyle = hullCol;
      ctx.fillRect(gx - 5, by + 1, 10, 3);
      ctx.fillStyle = '#f7f3e8';
      ctx.fillRect(gx - 4, by + 1, 8, 1);
      // Mast & fluttering white lateen sail
      ctx.fillStyle = '#6e472b';
      ctx.fillRect(gx, by - 7, 1, 8);
      ctx.fillStyle = '#fff9ed';
      ctx.fillRect(gx + (gdir > 0 ? 1 : -5), by - 6, 4, 4);
      ctx.fillRect(gx + (gdir > 0 ? 1 : -3), by - 3, 3, 2);
      // Warm night fishing lantern reflection on the water
      ctx.globalAlpha = 0.55 + 0.35 * Math.sin(elapsed * 5 + gb);
      ctx.fillStyle = '#ffd966';
      ctx.fillRect(gx + gdir * 4, by - 1, 2, 2);
      ctx.globalAlpha = 1;
    }

    // 8. Lecce Baroque Square Live Tarantella Street Dancers (Zero-GC)
    var tBeat = Math.sin(elapsed * 7.5);
    var tJump = tBeat > 0.35 ? -1 : 0;
    var tJump2 = tBeat < -0.35 ? -1 : 0;
    // Dancer 1 (crimson skirt & raised tambourine)
    var d1x = 470 + ((Math.sin(elapsed * 2.2) * 2) | 0);
    var d1y = 442 + tJump;
    ctx.fillStyle = '#181310'; ctx.fillRect(d1x - 1, d1y - 1, 6, 10);
    ctx.fillStyle = '#f2c8a0'; ctx.fillRect(d1x + 1, d1y, 2, 2);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(d1x, d1y + 2, 4, 3);
    ctx.fillStyle = '#d93829'; ctx.fillRect(d1x - 1, d1y + 5, 6, 3);
    // Raised tambourine & waving crimson ribbon
    ctx.fillStyle = '#f5d442'; ctx.fillRect(d1x + 4, d1y - 1 + (tJump === 0 ? 1 : 0), 2, 2);
    ctx.fillStyle = '#e84335'; ctx.fillRect(d1x - 3, d1y + 1 - tJump, 2, 2);
    // Dancer 2 (cobalt/gold partner clapping in rhythm)
    var d2x = 482 - ((Math.sin(elapsed * 2.2) * 2) | 0);
    var d2y = 442 + tJump2;
    ctx.fillStyle = '#181310'; ctx.fillRect(d2x - 1, d2y - 1, 6, 10);
    ctx.fillStyle = '#e6b88e'; ctx.fillRect(d2x + 1, d2y, 2, 2);
    ctx.fillStyle = '#1f5fa8'; ctx.fillRect(d2x, d2y + 2, 4, 3);
    ctx.fillStyle = '#f2c94c'; ctx.fillRect(d2x, d2y + 5, 4, 3);
    ctx.fillStyle = '#f5d442'; ctx.fillRect(d2x - 2, d2y + (tJump2 === 0 ? 1 : 0), 2, 2);

    // 9. Coastal Surf Sparkles (Scala dei Turchi & Castello Aragonese) & Lecce Fountain Spray (Zero-GC)
    var surfShift = ((Math.sin(elapsed * 2.8) * 2) | 0);
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(39 + surfShift, 229, 3, 1);
    ctx.fillRect(42 - surfShift, 249, 4, 1);
    ctx.fillRect(59 + surfShift, 260, 6, 1);
    ctx.fillRect(732 + surfShift, 699, 5, 1);
    ctx.fillRect(786 - surfShift, 698, 5, 1);
    var fJet = ((elapsed * 8) | 0) & 1;
    ctx.fillStyle = '#c8f5ff';
    ctx.fillRect(494, 443 - fJet, 1, 2);
    ctx.fillRect(492, 445 + fJet, 1, 1);
    ctx.fillRect(496, 445 + fJet, 1, 1);
    ctx.globalAlpha = 1;

    // 5. Puglian / Southern Luminarie Festival Light Arches twinkling at Sunset & Night!
    var lumiAlpha = curNightAlpha > 0.12 ? 0.95 : (curSunsetAlpha > 0.15 ? 0.72 : 0.32);
    var step = (elapsed * 4.5) | 0;
    for (var i = 0; i < LUMI_COUNT; i++) {
      var lx = LUMI_XYW[i * 3];
      var ly = LUMI_XYW[i * 3 + 1];
      var lw = LUMI_XYW[i * 3 + 2];
      // Warm festival ambient halo at night
      if (curNightAlpha > 0.18 || curSunsetAlpha > 0.25) {
        ctx.globalAlpha = (curNightAlpha * 0.24 + curSunsetAlpha * 0.14);
        ctx.fillStyle = '#ffd859';
        ctx.fillRect(lx - 2, ly - 5, lw + 4, 14);
      }
      // Twinkling multi-color pixel bulbs along arch crown & pillars
      ctx.globalAlpha = lumiAlpha;
      for (var bx = 2; bx < lw - 2; bx += 4) {
        ctx.fillStyle = LUMI_COLS[(bx + step + i) % 5];
        ctx.fillRect(lx + bx, ly - 2, 2, 2);
      }
      ctx.fillStyle = LUMI_COLS[(step + i) % 5];
      ctx.fillRect(lx + 1, ly + 3, 1, 2);
      ctx.fillRect(lx + lw - 2, ly + 3, 1, 2);
      ctx.fillRect(lx + 1, ly + 7, 1, 2);
      ctx.fillRect(lx + lw - 2, ly + 7, 1, 2);
    }
    ctx.globalAlpha = 1;
  }

  // 13. ENGINE HOOKS: renderBehindEntities, renderAboveEntities, ScreenOverlay
  // =========================================================================
  world.renderBehindEntities = function (bctx, elapsed, cfg, MathUtils, SpriteAtlas) {
    if (!bctx) return;
    lockCamera1To1();
    var dt = lastBehindElapsed >= 0 ? elapsed - lastBehindElapsed : 0.016;
    if (dt <= 0 || dt > 0.25) dt = 0.016;
    lastBehindElapsed = elapsed;
    frameDt = dt;

    updateWeatherAndTime(elapsed, dt);

    var cars = getActiveCars();
    if (cars === FALLBACK_CARS) {
      stepFallbackCars(dt);
    }

    renderSeaAndHydrofoil(bctx, elapsed);
    renderMonteFaitoWaterfall(bctx, elapsed);
    renderWetSheenAndPuddles(bctx, elapsed);
    updateAndRenderSheep(bctx, elapsed, dt, cars);
    renderPompeiiArchaeologistsAndSteam(bctx, elapsed);
    renderCentroStoricoMicroStories(bctx, elapsed);
    renderServiceParkAndTracksideCrew(bctx, elapsed, dt, cars);

    bctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (bctx, elapsed, cfg, MathUtils, isCustomMap) {
    if (!bctx) return;
    var dt = frameDt;
    if (lastBehindElapsed !== elapsed) {
      dt = lastAboveElapsed >= 0 ? elapsed - lastAboveElapsed : 0.016;
      if (dt <= 0 || dt > 0.25) dt = 0.016;
      updateWeatherAndTime(elapsed, dt);
    }
    lastAboveElapsed = elapsed;

    var cars = getActiveCars();
    if (focusedCarIdx >= cars.length) focusedCarIdx = 0;
    var fCar = cars[focusedCarIdx] || cars[0];

    renderWindmillAndCanopies(bctx, elapsed, dt);
    renderLaundryFlagsAndBanners(bctx, elapsed);
    renderLivingSkyPanorama(bctx, elapsed, dt, fCar);
    renderPodiumConfetti(bctx, dt);
    renderWeatherAndNightAtmosphere(bctx, elapsed, dt, cars);
    renderSouthernIconsLive(bctx, elapsed);
    renderNorthernExpressTrain(bctx, elapsed);

    updateCameraDirector(dt, cars);

    // In-screen HUD removed

    bctx.globalAlpha = 1;
  };

  world.renderScreenOverlay = null;
})();
