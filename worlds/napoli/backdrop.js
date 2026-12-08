(function (global) {
  'use strict';

  var PixelCity = global.PixelCity = global.PixelCity || {};
  if (!PixelCity.SceneComposer || typeof PixelCity.SceneComposer.defineBackdrop !== 'function') {
    PixelCity.SceneComposer = PixelCity.SceneComposer || {};
    PixelCity.SceneComposer._defs = PixelCity.SceneComposer._defs || {};
    PixelCity.SceneComposer.defineBackdrop = PixelCity.SceneComposer.defineBackdrop || function (id, fn) {
      PixelCity.SceneComposer._defs[id] = fn;
    };
  }

  // Deterministic integer hash for crisp, repeatable 16-bit pixel dithering & stone textures
  function hash2i(x, y) {
    var h = (x * 374761393 + y * 668265263) | 0;
    h = ((h ^ (h >>> 13)) * 1274126177) | 0;
    return (h ^ (h >>> 16)) >>> 0;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  // Crisp integer rectangle fill
  function rect(ctx, x, y, w, h, color) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = color;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  // Crisp integer rectangle with 1px #181310 pixel-art outline
  function outlinedBox(ctx, x, y, w, h, fill, outline) {
    x |= 0; y |= 0; w |= 0; h |= 0;
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = outline || '#181310';
    ctx.fillRect(x, y, w, h);
    if (w > 2 && h > 2) {
      ctx.fillStyle = fill;
      ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    }
  }

  // Scanline-rasterized integer polygon fill (zero anti-aliased subpixel blur)
  function fillPolyInt(ctx, pts, color) {
    if (!pts || pts.length < 3) return;
    var minY = 9999, maxY = -9999;
    var i, n = pts.length;
    for (i = 0; i < n; i++) {
      var py = pts[i][1] | 0;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    minY = clamp(minY, 0, 719);
    maxY = clamp(maxY, 0, 719);
    ctx.fillStyle = color;
    var nodes = [];
    for (var y = minY; y <= maxY; y++) {
      nodes.length = 0;
      var j = n - 1;
      for (i = 0; i < n; i++) {
        var xi = pts[i][0], yi = pts[i][1];
        var xj = pts[j][0], yj = pts[j][1];
        if ((yi < y + 0.5 && yj >= y + 0.5) || (yj < y + 0.5 && yi >= y + 0.5)) {
          nodes.push((xi + ((y + 0.5 - yi) / (yj - yi)) * (xj - xi)) | 0);
        }
        j = i;
      }
      nodes.sort(function (a, b) { return a - b; });
      for (i = 0; i < nodes.length - 1; i += 2) {
        var x0 = clamp(nodes[i], 0, 1280);
        var x1 = clamp(nodes[i + 1], 0, 1280);
        if (x1 > x0) ctx.fillRect(x0, y, x1 - x0, 1);
      }
    }
  }

  // Bresenham 1px integer pixel line
  function pixelLine(ctx, x0, y0, x1, y1, color, thickness) {
    x0 |= 0; y0 |= 0; x1 |= 0; y1 |= 0;
    var t = thickness || 1;
    var off = -(t >> 1);
    var dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
    var dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
    var err = dx + dy;
    ctx.fillStyle = color;
    for (var guard = 0; guard < 2500; guard++) {
      ctx.fillRect(x0 + off, y0 + off, t, t);
      if (x0 === x1 && y0 === y1) break;
      var e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  }

  function strokePolyInt(ctx, pts, color, closed) {
    if (!pts || pts.length < 2) return;
    for (var i = 0; i < pts.length - 1; i++) {
      pixelLine(ctx, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], color, 1);
    }
    if (closed !== false && pts.length > 2) {
      pixelLine(ctx, pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1], color, 1);
    }
  }

  // Pixel circle fill + optional 1px #181310 outline
  function pixelCircle(ctx, cx, cy, r, fill, outline) {
    cx |= 0; cy |= 0; r |= 0;
    if (r <= 0) return;
    var rOut2 = r * r;
    var rIn2 = (r - 1) * (r - 1);
    for (var dy = -r; dy <= r; dy++) {
      for (var dx = -r; dx <= r; dx++) {
        var d2 = dx * dx + dy * dy;
        if (d2 <= rOut2) {
          if (outline && d2 > rIn2) {
            ctx.fillStyle = outline;
          } else {
            ctx.fillStyle = fill;
          }
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        }
      }
    }
  }

  // Horizontal 2-color Bayer checkerboard dithering band
  function ditherBand(ctx, x, y, w, h, colA, colB, density) {
    x |= 0; y |= 0; w |= 0; h |= 0;
    rect(ctx, x, y, w, h, colA);
    ctx.fillStyle = colB;
    for (var py = y; py < y + h; py++) {
      for (var px = x; px < x + w; px++) {
        var bayer = (((px & 1) << 1) | ((px ^ py) & 1)); // 0..3
        if (bayer < density) {
          ctx.fillRect(px, py, 1, 1);
        }
      }
    }
  }

  // Razor-sharp 5x7 pixel bitmap font for crystal-clear 720p monument plaques & signage
  var FONT_5X7 = {
    'A': [14,17,17,31,17,17,17], 'B': [30,17,17,30,17,17,30], 'C': [14,17,16,16,16,17,14],
    'D': [28,18,17,17,17,18,28], 'E': [31,16,16,30,16,16,31], 'F': [31,16,16,30,16,16,16],
    'G': [14,17,16,23,17,17,14], 'H': [17,17,17,31,17,17,17], 'I': [14, 4, 4, 4, 4, 4,14],
    'J': [ 7, 2, 2, 2,18,18,12], 'K': [17,18,20,24,20,18,17], 'L': [16,16,16,16,16,16,31],
    'M': [17,27,21,21,17,17,17], 'N': [17,25,21,19,17,17,17], 'O': [14,17,17,17,17,17,14],
    'P': [30,17,17,30,16,16,16], 'Q': [14,17,17,17,21,18,13], 'R': [30,17,17,30,20,18,17],
    'S': [15,16,16,14, 1, 1,30], 'T': [31, 4, 4, 4, 4, 4, 4], 'U': [17,17,17,17,17,17,14],
    'V': [17,17,17,17,17,10, 4], 'W': [17,17,17,21,21,27,17], 'X': [17,17,10, 4,10,17,17],
    'Y': [17,17,10, 4, 4, 4, 4], 'Z': [31, 1, 2, 4, 8,16,31],
    '0': [14,17,19,21,25,17,14], '1': [ 4,12, 4, 4, 4, 4,14], '2': [14,17, 1, 6, 8,16,31],
    '3': [30, 1, 1,14, 1, 1,30], '4': [ 2, 6,10,18,31, 2, 2], '5': [31,16,30, 1, 1,17,14],
    '6': [14,16,30,17,17,17,14], '7': [31, 1, 2, 4, 8, 8, 8], '8': [14,17,17,14,17,17,14],
    '9': [14,17,17,15, 1, 2,12], '-': [ 0, 0, 0,31, 0, 0, 0], '.': [ 0, 0, 0, 0, 0,12,12],
    ' ': [ 0, 0, 0, 0, 0, 0, 0]
  };

  function drawMicroText(ctx, text, cx, y, fg, shadowCol) {
    var str = String(text || '').toUpperCase();
    var totalW = str.length * 6 - 1;
    var startX = (cx - (totalW >> 1)) | 0;
    y |= 0;
    var sh = shadowCol === undefined ? '#0d0907' : shadowCol;
    for (var i = 0; i < str.length; i++) {
      var g = FONT_5X7[str.charAt(i)] || FONT_5X7[' '];
      var gx = startX + i * 6;
      for (var row = 0; row < 7; row++) {
        var bits = g[row];
        if (!bits) continue;
        for (var col = 0; col < 5; col++) {
          if ((bits >> (4 - col)) & 1) {
            if (sh) {
              ctx.fillStyle = sh;
              ctx.fillRect(gx + col + 1, y + row + 1, 1, 1);
            }
            ctx.fillStyle = fg || '#fff4d4';
            ctx.fillRect(gx + col, y + row, 1, 1);
          }
        }
      }
    }
  }

  function drawMicroPlaque(ctx, text, cx, y, bg, border, fg) {
    var str = String(text || '').toUpperCase();
    var tw = str.length * 6 - 1;
    var pw = tw + 8;
    var px = clamp((cx - (pw >> 1)) | 0, 2, 1278 - pw);
    var py = clamp(y | 0, 2, 706);
    rect(ctx, px - 1, py - 1, pw + 2, 13, '#120e0b');
    rect(ctx, px,     py,     pw,     11, border || '#c9a060');
    rect(ctx, px + 1, py + 1, pw - 2,  9, bg || '#1f1814');
    rect(ctx, px + 1, py + 1, pw - 2,  1, '#362a22');
  }

  // Catmull-Rom closed-loop spline evaluator (12 sub-steps per segment)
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

  function buildSplineSamples(track, subSteps) {
    var n = track.length;
    var samples = [];
    for (var i = 0; i < n; i++) {
      var p0 = track[(i - 1 + n) % n];
      var p1 = track[i];
      var p2 = track[(i + 1) % n];
      var p3 = track[(i + 2) % n];
      for (var s = 0; s < subSteps; s++) {
        var t = s / subSteps;
        var x = catmullRom(p0[0], p1[0], p2[0], p3[0], t);
        var y = catmullRom(p0[1], p1[1], p2[1], p3[1], t);
        var hw = p1[3] + (p2[3] - p1[3]) * t;
        var surf = t < 0.55 ? p1[2] : p2[2];
        var tag = (s < 3 ? p1[6] : (s > subSteps - 3 ? p2[6] : '')) || '';
        samples.push({
          x: x,
          y: y,
          hw: hw,
          surface: surf,
          segIndex: i,
          subIndex: s,
          tag: tag
        });
      }
    }
    var m = samples.length;
    for (var k = 0; k < m; k++) {
      var prev = samples[(k - 1 + m) % m];
      var next = samples[(k + 1) % m];
      var dx = next.x - prev.x;
      var dy = next.y - prev.y;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      samples[k].tx = dx / len;
      samples[k].ty = dy / len;
      samples[k].nx = -dy / len;
      samples[k].ny = dx / len;

      // Signed curvature estimate for FIA apex kerb placement
      var prev2 = samples[(k - 3 + m) % m];
      var next2 = samples[(k + 3) % m];
      var ax = (next2.x - samples[k].x) - (samples[k].x - prev2.x);
      var ay = (next2.y - samples[k].y) - (samples[k].y - prev2.y);
      samples[k].curv = (samples[k].nx * ax + samples[k].ny * ay);
    }
    return samples;
  }

  // Fallback RegionMask if SceneComposer invokes pass without one in isolated tests
  function createFallbackMask() {
    var rects = [];
    var bboxes = [];
    return {
      addRect: function (tag, x, y, w, h) {
        rects.push({ tag: tag, x: x, y: y, w: w, h: h });
      },
      addPoly: function (tag, pts) {
        if (!pts || !pts.length) return;
        var x0 = 9999, y0 = 9999, x1 = -9999, y1 = -9999;
        for (var i = 0; i < pts.length; i++) {
          if (pts[i][0] < x0) x0 = pts[i][0];
          if (pts[i][1] < y0) y0 = pts[i][1];
          if (pts[i][0] > x1) x1 = pts[i][0];
          if (pts[i][1] > y1) y1 = pts[i][1];
        }
        bboxes.push({ tag: tag, x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
      },
      hasTagAt: function (x, y, tag) {
        var i, r;
        for (i = 0; i < rects.length; i++) {
          r = rects[i];
          if (r.tag === tag && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return true;
        }
        for (i = 0; i < bboxes.length; i++) {
          r = bboxes[i];
          if (r.tag === tag && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return true;
        }
        return false;
      },
      isBlocked: function (x, y, tags) {
        for (var i = 0; i < tags.length; i++) {
          if (this.hasTagAt(x, y, tags[i])) return true;
        }
        return false;
      }
    };
  }

  // =========================================================================
  // Reusable 16-Bit Pixel-Art Architectural & Botanical Primitives
  // =========================================================================

  function drawUmbrellaPine(ctx, x, y, scale) {
    x |= 0; y |= 0;
    var h = (12 * (scale || 1)) | 0;
    var rx = (9 * (scale || 1)) | 0;
    var ry = (4 * (scale || 1)) | 0;
    // Ground shadow
    rect(ctx, x - (rx >> 1), y - 1, rx + 2, 3, '#1a2b1c');
    // Trunk & branches
    rect(ctx, x - 2, y - h + 2, 4, h - 1, '#181310');
    rect(ctx, x - 1, y - h + 2, 2, h - 2, '#5e3e29');
    rect(ctx, x, y - h + 3, 1, h - 4, '#855a3c');
    pixelLine(ctx, x, y - h + 4, x - 4, y - h + 1, '#4f3524', 1);
    pixelLine(ctx, x, y - h + 4, x + 4, y - h + 1, '#4f3524', 1);
    // Flat-bottomed Mediterranean umbrella crown
    var cy = y - h;
    for (var dy = -ry - 1; dy <= 2; dy++) {
      var span = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / ((ry + 2) * (ry + 2)))));
      rect(ctx, x - span - 1, cy + dy, span * 2 + 2, 1, '#181310');
      if (span > 1) {
        var col = dy < -1 ? '#598f4b' : (dy <= 0 ? '#366638' : '#214227');
        rect(ctx, x - span, cy + dy, span * 2, 1, col);
        if (dy < 0 && span > 3) {
          rect(ctx, x - span + 2, cy + dy, Math.max(2, span - 2), 1, '#7aad58');
        }
      }
    }
    rect(ctx, x - rx, cy + 2, rx * 2, 1, '#181310');
  }

  function drawCypress(ctx, x, y, h) {
    x |= 0; y |= 0; h = (h || 16) | 0;
    rect(ctx, x - 2, y - 1, 6, 2, '#1b2b1d');
    rect(ctx, x - 1, y - 3, 3, 3, '#4f3524');
    for (var dy = 3; dy < h; dy++) {
      var t = (dy - 3) / (h - 3);
      var half = t < 0.7 ? 2 : (t < 0.9 ? 1 : 0);
      rect(ctx, x - half - 1, y - dy, half * 2 + 3, 1, '#181310');
      rect(ctx, x - half, y - dy, half * 2 + 1, 1, '#23452b');
      if (half >= 1) {
        rect(ctx, x - half, y - dy, 1, 1, '#4c7d48');
      }
    }
    rect(ctx, x, y - h - 1, 1, 2, '#181310');
  }

  function drawDatePalm(ctx, x, y) {
    x |= 0; y |= 0;
    rect(ctx, x - 3, y - 1, 7, 2, '#8a7a64');
    // Curved segmented palm trunk
    for (var i = 0; i < 11; i++) {
      var ox = (i > 5 ? 1 : 0);
      rect(ctx, x - 1 + ox, y - 2 - i, 3, 1, '#181310');
      rect(ctx, x + ox, y - 2 - i, 1, 1, (i & 1) ? '#855e3c' : '#66462b');
    }
    var tx = x + 1, ty = y - 13;
    // Drooping palm fronds
    var fronds = [[-7, -2], [-6, 2], [7, -2], [6, 2], [-3, -5], [4, -5], [0, 4]];
    for (var f = 0; f < fronds.length; f++) {
      pixelLine(ctx, tx, ty, tx + fronds[f][0], ty + fronds[f][1], '#181310', 2);
      pixelLine(ctx, tx, ty, tx + fronds[f][0], ty + fronds[f][1], f < 4 ? '#4d8a42' : '#6eb054', 1);
    }
    rect(ctx, tx - 1, ty, 3, 2, '#c98b32');
  }

  /* PHASE2_ARCH_CITY_FX_BACKDROP_V1 */
  // Parametric 50+ Southern Italian / Neapolitan Architectural Variations
  // Driven deterministically by (x, y) hash:
  //   - 4 Roof types: Terracotta Hipped/Gabled, Flat Rooftop Terrace (railing/parasol/tank/laundry),
  //                   Mono-pitch Shed Roof, Small Arch Dome / Bell-Gable Roof
  //   - 6 Wall styles: Terracotta, Ivory, Sand Beige, Peach, Ochre, Weathered Limestone Ashlar
  //   - Accessories: 3 Shutter states (open/half-ajar/closed), Exterior Stone Staircase,
  //                  Ground-Floor Arched Loggia, Striped Awning, Bougainvillea & Lemon Pots,
  //                  Consistent 45-degree cast shadow.
  var NAPOLI_WALL_PALETTE = [
    { base: '#d98462', hi: '#f2b191', sh: '#a85a3d', trim: '#f4e8d3', isStone: false }, // 0: Terracotta
    { base: '#f3ead8', hi: '#fffaf0', sh: '#cfc3ae', trim: '#e5d8c3', isStone: false }, // 1: Ivory
    { base: '#e3cfa9', hi: '#f5e7cb', sh: '#baa47d', trim: '#f2e6cf', isStone: false }, // 2: Sand Beige
    { base: '#f0b394', hi: '#ffd4bd', sh: '#c78567', trim: '#f7ece0', isStone: false }, // 3: Peach
    { base: '#e6bc6e', hi: '#f7d897', sh: '#ba9047', trim: '#f2e5cb', isStone: false }, // 4: Ochre
    { base: '#cfc5b4', hi: '#e6dfd1', sh: '#9c9281', trim: '#ebe4d6', isStone: true  }  // 5: Weathered Limestone Ashlar
  ];

  var NAPOLI_SHUTTER_COLORS = ['#295e3a', '#2b6b78', '#6b442a', '#356648'];
  var NAPOLI_AWNING_COLORS = ['#c93b2b', '#2a6cb0', '#25824b', '#d4872a'];

  function drawNeapolitanHouse(ctx, x, y, w, h, wallCol, roofCol, opts) {
    x |= 0; y |= 0; w |= 0; h |= 0;
    opts = opts || {};

    // Deterministic multi-channel position hashes for 50+ distinct combinations
    var h0 = hash2i(x * 3 + 7, y * 5 + 11);
    var h1 = hash2i(x * 11 + 29, y * 7 + 17);
    var h2 = hash2i(x * 17 + 43, y * 13 + 31);
    var h3 = hash2i(x * 23 + 59, y * 19 + 47);

    var wallIdx = opts.wallStyle != null ? (opts.wallStyle % 6) : (h0 % 6);
    var wStyle = NAPOLI_WALL_PALETTE[wallIdx];
    var useWallCol = (opts.usePalette || !wallCol) ? wStyle.base : wallCol;
    var isLimestone = (wallIdx === 5) || !!opts.limestone;

    // 4 Roof types: 0=Terracotta Gable/Hip, 1=Flat Terrace, 2=Mono-pitch Shed, 3=Arch Dome/Bell-Gable
    var roofType;
    if (opts.roofType != null) {
      roofType = opts.roofType % 4;
    } else if (w < 15) {
      roofType = (h1 % 3); // compact houses: gable, flat terrace, or shed
    } else {
      roofType = (h1 % 4);
    }

    var roofH = opts.roofH != null ? opts.roofH : (roofType === 1 ? 4 : (roofType === 2 ? 5 : 6));
    var wallTop = y + roofH - 1;
    var wallH = h - roofH + 1;
    var bodyRoofCol = roofCol || ((h0 & 1) ? '#b84c30' : '#c45435');

    // 1. Consistent 45-degree cast shadow (bottom-right projection proportional to height)
    var shOff = Math.max(2, Math.min(5, (h >> 3) + 1));
    ctx.globalAlpha = 0.28;
    fillPolyInt(ctx, [
      [x + w, y + roofH],
      [x + w + shOff, y + roofH + shOff],
      [x + w + shOff, y + h + shOff],
      [x + shOff, y + h + shOff],
      [x, y + h],
      [x + w, y + h]
    ], '#181310');
    ctx.globalAlpha = 1;

    // 2. Main masonry wall box
    outlinedBox(ctx, x, wallTop, w, wallH, useWallCol, '#181310');

    // Sunlit left edge (45-deg light from top-left) & shaded right edge
    rect(ctx, x + 1, wallTop + 1, 2, Math.max(1, wallH - 2), wStyle.hi);
    ctx.globalAlpha = 0.18;
    rect(ctx, x + w - 3, wallTop + 1, 2, Math.max(1, wallH - 2), '#181310');
    ctx.globalAlpha = 1;

    // 6-Style Wall Materiality & Surface Weathering
    if (isLimestone) {
      // Coursed weathered limestone ashlar masonry blocks & mortar seams
      for (var ly = wallTop + 3; ly < y + h - 3; ly += 3) {
        ctx.globalAlpha = 0.22;
        rect(ctx, x + 1, ly, w - 2, 1, '#5e5548');
        ctx.globalAlpha = 1;
        var rowOff = ((ly / 3) | 0) & 1 ? 2 : 0;
        for (var lx = x + 3 + rowOff; lx < x + w - 3; lx += 5) {
          ctx.globalAlpha = 0.18;
          rect(ctx, lx, ly - 2, 1, 2, '#695f52');
          if (((lx + ly) % 7) === 0) {
            rect(ctx, lx + 1, ly - 2, 2, 2, '#ece5d8');
          }
          ctx.globalAlpha = 1;
        }
      }
    } else {
      // Subtle Mediterranean plaster wash / weathered stucco patches
      if (w >= 16 && wallH >= 10) {
        ctx.globalAlpha = 0.16;
        var px1 = x + 3 + (h2 % Math.max(1, w - 8));
        var py1 = wallTop + 3 + (h3 % Math.max(1, wallH - 7));
        rect(ctx, px1, py1, 4, 2, wStyle.sh);
        rect(ctx, x + 2 + ((h2 >> 3) % Math.max(1, w - 6)), wallTop + 2, 3, 1, wStyle.hi);
        ctx.globalAlpha = 1;
      }
    }

    // Sunlit top cornice overhang & stone plinth base
    rect(ctx, x + 1, wallTop + 1, w - 2, 1, '#fff6e4');
    rect(ctx, x + 1, wallTop + 2, w - 2, 1, '#7a6554');
    rect(ctx, x + 1, y + h - 3, w - 2, 2, isLimestone ? '#877c6b' : '#948370');

    // Alternating corner stone quoins on taller buildings
    if (wallH >= 10) {
      for (var qy = wallTop + 3; qy < y + h - 4; qy += 4) {
        rect(ctx, x + 1, qy, 2, 2, wStyle.trim);
        rect(ctx, x + w - 3, qy + 1, 2, 2, '#a89680');
      }
    }

    // 3. Four Parametric Roof Styles
    if (roofType === 0) {
      // ROOF 0: Terracotta Hipped/Gabled Tile Roof with fluted tile channels & ridge cap
      for (var r = 0; r < roofH; r++) {
        var inset = Math.min((w >> 2), ((roofH - 1 - r) >> 1));
        rect(ctx, x + inset - 1, y + r, w - inset * 2 + 2, 1, '#181310');
        rect(ctx, x + inset, y + r, w - inset * 2, 1, (r & 1) ? bodyRoofCol : '#9e3e25');
        for (var tx = x + inset + 2; tx < x + w - inset - 1; tx += 3) {
          rect(ctx, tx, y + r, 1, 1, (r & 1) ? '#e88b64' : '#752b18');
        }
      }
      rect(ctx, x + 2, y + 1, Math.max(2, w - 5), 1, '#f29c74');
      if (w >= 18) {
        outlinedBox(ctx, x + w - 6, y - 2, 4, 4, '#c7b8a3', '#181310');
        rect(ctx, x + w - 5, y - 2, 2, 1, '#6e3422');
      }
    } else if (roofType === 1) {
      // ROOF 1: Flat Rooftop Terrace (Sunlit stone parapet + railing + parasol / water tank / laundry)
      outlinedBox(ctx, x, y + 1, w, roofH, '#d9cbb3', '#181310');
      rect(ctx, x + 1, y + 2, w - 2, roofH - 2, '#c9b79c'); // Sunlit terrace paving
      // Parapet crenellation / wrought-iron railing posts
      rect(ctx, x, y, w, 1, '#181310');
      for (var rx = x + 1; rx < x + w - 1; rx += 3) {
        rect(ctx, rx, y, 2, 1, '#f5ebd8');
      }
      var terraceProp = (h2 >> 2) % 3;
      if (terraceProp === 0 && w >= 16) {
        // Rooftop striped terrace parasol
        var pcx = x + (w >> 1);
        rect(ctx, pcx, y - 2, 1, 4, '#4a3828');
        rect(ctx, pcx - 3, y - 3, 7, 2, '#181310');
        rect(ctx, pcx - 2, y - 3, 5, 1, (h3 & 1) ? '#d63629' : '#2a6cb0');
        rect(ctx, pcx - 1, y - 3, 1, 1, '#fff8eb');
        rect(ctx, pcx + 1, y - 3, 1, 1, '#fff8eb');
      } else if (terraceProp === 1 && w >= 14) {
        // Terracotta / galvanized rooftop water tank + potted plant
        outlinedBox(ctx, x + w - 7, y - 3, 5, 5, '#8c96a3', '#181310');
        rect(ctx, x + w - 6, y - 2, 2, 3, '#cbd5e1');
        rect(ctx, x + 3, y - 1, 3, 2, '#2e7d32');
        rect(ctx, x + 4, y - 1, 1, 1, '#ffe033');
      } else if (w >= 16) {
        // Rooftop drying laundry line with colorful garments
        rect(ctx, x + 2, y - 3, 1, 4, '#4a3b2c');
        rect(ctx, x + w - 3, y - 3, 1, 4, '#4a3b2c');
        rect(ctx, x + 3, y - 2, w - 6, 1, '#cbd5e1');
        var lCols = ['#f8fafc', '#e63946', '#38bdf8', '#fde047'];
        for (var lx2 = x + 4, li = 0; lx2 < x + w - 5; lx2 += 4, li++) {
          rect(ctx, lx2, y - 1, 2, 2, lCols[(h3 + li) % 4]);
        }
      }
    } else if (roofType === 2) {
      // ROOF 2: Mono-Pitch Shed Roof (Sloped single-plane terracotta roof with exposed eaves)
      var slopeRight = (h2 & 1) === 0;
      for (var sr = 0; sr < roofH; sr++) {
        var stepW = Math.max(4, w - ((roofH - 1 - sr) * 2));
        var sx0 = slopeRight ? x : (x + w - stepW);
        rect(ctx, sx0 - 1, y + sr, stepW + 2, 1, '#181310');
        rect(ctx, sx0, y + sr, stepW, 1, (sr & 1) ? bodyRoofCol : '#a64126');
        for (var stx = sx0 + 2; stx < sx0 + stepW - 1; stx += 3) {
          rect(ctx, stx, y + sr, 1, 1, '#e88b64');
        }
      }
      // Exposed timber rafter tails along lower eaves
      for (var ex = x + 2; ex < x + w - 2; ex += 4) {
        rect(ctx, ex, y + roofH - 1, 1, 2, '#5c3924');
      }
    } else {
      // ROOF 3: Small Arch Dome (Amalfi Majolica Cupola) or Bell-Gable Roof
      // Flat tiled base terrace
      outlinedBox(ctx, x, y + 2, w, roofH - 1, bodyRoofCol, '#181310');
      rect(ctx, x + 1, y + 3, w - 2, 1, '#eb8b65');
      var dcx = x + (w >> 1);
      if ((h2 & 1) === 0) {
        // Amalfi small arched cupola dome (majolica green/gold or whitewashed)
        var domeR = Math.min(5, Math.max(3, (w >> 2)));
        var domeCol = (h3 & 1) ? '#3b8c6e' : '#f2ece1';
        pixelCircle(ctx, dcx, y + 2, domeR, domeCol, '#181310');
        rect(ctx, dcx - domeR + 1, y + 2, domeR * 2 - 2, 2, domeCol);
        rect(ctx, dcx - 1, y + 2 - domeR + 1, 2, 2, (h3 & 1) ? '#f0c85b' : '#ffffff');
        rect(ctx, dcx, y - domeR, 1, 2, '#f2c641'); // Finial
      } else {
        // Miniature stone bell-gable (campanile a vela) with bronze bell
        outlinedBox(ctx, dcx - 4, y - 3, 9, 7, '#ebe2d1', '#181310');
        rect(ctx, dcx - 2, y - 1, 5, 4, '#2b231c');
        rect(ctx, dcx - 1, y, 3, 2, '#f2c94c'); // Bronze bell
        rect(ctx, dcx, y - 4, 1, 1, '#181310');
      }
    }

    // 4. Ground-floor feature selection: Arched Loggia vs Standard Doorway + Awning
    var hasLoggia = (opts.loggia != null) ? !!opts.loggia : (w >= 20 && wallH >= 13 && (h2 % 4) === 0);
    var hasExtStair = (opts.extStair != null) ? !!opts.extStair : (w >= 18 && wallH >= 14 && !hasLoggia && (h2 % 5) === 1);
    var shutterCol = NAPOLI_SHUTTER_COLORS[h3 % NAPOLI_SHUTTER_COLORS.length];

    // 5. Detailed Windows with 3 Shutter States (open / half-ajar / closed)
    var cols = Math.max(1, ((w - 4) / 7) | 0);
    var rows = (wallH >= 14 && !hasLoggia) ? 2 : 1;
    for (var ry = 0; ry < rows; ry++) {
      var wy = wallTop + 4 + ry * 6;
      for (var cx = 0; cx < cols; cx++) {
        var wx = x + 3 + cx * 7;
        if (wx + 4 >= x + w - 1) continue;
        // Skip window if exterior staircase occupies left side of lower row
        if (hasExtStair && ry === 1 && cx === 0) continue;

        var winHash = hash2i(wx * 5 + ry, wy * 7 + cx);
        var shutterState = winHash % 3; // 0=open, 1=half-ajar, 2=closed

        // Stone lintel & sill
        rect(ctx, wx - 1, wy - 1, 5, 1, '#f5ebd8');
        rect(ctx, wx - 1, wy + 4, 5, 1, '#dfd2bc');

        if (shutterState === 0) {
          // Open shutters flanking glazed sky-blue window
          rect(ctx, wx - 1, wy, 1, 4, shutterCol);
          rect(ctx, wx + 3, wy, 1, 4, shutterCol);
          rect(ctx, wx, wy, 3, 4, '#1b2430');
          rect(ctx, wx, wy, 2, 2, '#6ca2c2');
          rect(ctx, wx, wy, 1, 1, '#bce3f5');
        } else if (shutterState === 1) {
          // Half-ajar: left shutter folded over glass, right open
          rect(ctx, wx, wy, 3, 4, '#1b2430');
          rect(ctx, wx, wy, 2, 4, shutterCol);
          rect(ctx, wx + 2, wy, 1, 2, '#6ca2c2');
          rect(ctx, wx + 3, wy, 1, 4, shutterCol);
        } else {
          // Closed louvered shutters
          rect(ctx, wx, wy, 3, 4, shutterCol);
          rect(ctx, wx, wy + 1, 3, 1, '#1c4028');
          rect(ctx, wx, wy + 3, 3, 1, '#1c4028');
        }

        if (opts.balcony && ry === 0) {
          rect(ctx, wx - 1, wy + 3, 5, 2, '#181310');
          rect(ctx, wx, wy + 3, 1, 1, '#68707d');
          rect(ctx, wx + 2, wy + 3, 1, 1, '#68707d');
          // Geranium flower box (red or magenta)
          rect(ctx, wx + 1, wy + 2, 2, 1, (winHash & 1) ? '#e63c2e' : '#e04398');
        }
      }
    }

    // Mid-floor travertine stringcourse molding on taller houses
    if (wallH >= 13) {
      rect(ctx, x + 2, wallTop + 9, w - 4, 1, '#efe3cf');
      rect(ctx, x + 2, wallTop + 10, w - 4, 1, '#9c8a76');
    }

    // 6. Ground Floor: Arched Loggia Arcade OR Doorway + Striped Awning + Exterior Stone Staircase
    var dx = x + ((w >> 1) - 2);
    if (hasLoggia) {
      // 1st-Floor Arched Loggia (2 or 3 recessed stone arches with travertine piers)
      var numArch = w >= 26 ? 3 : 2;
      var archSpan = Math.floor((w - 4) / numArch);
      for (var ai = 0; ai < numArch; ai++) {
        var ax0 = x + 2 + ai * archSpan;
        var aw = Math.max(4, archSpan - 1);
        rect(ctx, ax0, y + h - 7, aw, 6, '#dfd3be');
        rect(ctx, ax0 + 1, y + h - 6, Math.max(2, aw - 2), 5, '#2b221c');
        rect(ctx, ax0 + 1, y + h - 6, Math.max(2, aw - 2), 1, '#4a3a2f');
        if (ai === 1 || numArch === 2) {
          // Warm interior arch lantern
          rect(ctx, ax0 + (aw >> 1), y + h - 5, 1, 1, '#ffd978');
        }
      }
    } else {
      // Striped Mediterranean shop/door awning on wider buildings
      if (w >= 16 && wallH >= 11 && ((h1 % 3) !== 0 || opts.awning)) {
        var awnCol = NAPOLI_AWNING_COLORS[(h0 + h3) % NAPOLI_AWNING_COLORS.length];
        rect(ctx, dx - 3, y + h - 8, 10, 2, '#181310');
        for (var ax = dx - 2; ax < dx + 6; ax += 2) {
          rect(ctx, ax, y + h - 8, 1, 2, awnCol);
          rect(ctx, ax + 1, y + h - 8, 1, 2, '#f7f2e8');
        }
      }

      // Stone-framed arched doorway with fanlight transom & warm wrought-iron lantern
      rect(ctx, dx - 1, y + h - 6, 6, 5, '#dfd3be');
      rect(ctx, dx, y + h - 5, 4, 4, '#181310');
      rect(ctx, dx + 1, y + h - 4, 2, 3, '#5c3924');
      rect(ctx, dx + 1, y + h - 4, 2, 1, '#f2d388');
      if (w >= 15) {
        rect(ctx, dx + 5, y + h - 6, 1, 2, '#181310');
        rect(ctx, dx + 5, y + h - 5, 1, 1, '#ffd978');
      }

      // Exterior Stone Staircase on selected houses
      if (hasExtStair) {
        for (var st = 0; st < 4; st++) {
          var stX = x + 1 + st;
          var stY = y + h - 2 - st;
          rect(ctx, stX, stY, 4 - (st >> 1), 2, '#e6dac5');
          rect(ctx, stX, stY - 1, 2, 1, '#3b3530'); // iron handrail
        }
      }
    }

    // 7. Bougainvillea Cascade & Terracotta Lemon Pots
    if (w >= 14 && (h3 % 3) === 0) {
      var vineX = (h2 & 1) ? (x + 1) : (x + w - 4);
      rect(ctx, vineX, wallTop + 2, 3, 5, '#2d6e36');
      rect(ctx, vineX + 1, wallTop + 3, 2, 3, (h0 & 1) ? '#d93698' : '#e64266');
    }
    if (w >= 15 && (h1 % 2) === 0) {
      // Terracotta potted Sorrento lemon tree flanking entrance
      var potX = (h3 & 1) ? (x + 2) : (x + w - 5);
      rect(ctx, potX, y + h - 3, 3, 2, '#b8502e'); // terracotta pot
      rect(ctx, potX, y + h - 5, 3, 2, '#3c8539'); // foliage
      rect(ctx, potX + 1, y + h - 5, 1, 1, '#ffe033'); // lemon
    }

    // Optional Italian Tricolore flag
    if (opts.flag) {
      rect(ctx, x + w - 3, wallTop + 3, 1, 3, '#258f49');
      rect(ctx, x + w - 2, wallTop + 3, 1, 3, '#f7f3eb');
      rect(ctx, x + w - 1, wallTop + 3, 1, 3, '#d63426');
    }
  }

  function drawParasol(ctx, cx, cy, colA, colB) {
    cx |= 0; cy |= 0;
    rect(ctx, cx - 3, cy + 1, 7, 3, '#261e19');
    pixelCircle(ctx, cx, cy, 4, colA, '#181310');
    rect(ctx, cx - 3, cy, 7, 1, colB);
    rect(ctx, cx, cy - 3, 1, 7, colB);
    rect(ctx, cx, cy, 1, 1, '#181310');
  }

  function drawGozzoBoat(ctx, x, y, hullCol, horiz) {
    x |= 0; y |= 0;
    if (horiz !== false) {
      // Water reflection
      rect(ctx, x + 1, y + 5, 14, 2, '#17426b');
      // Pointed double-ended wooden hull
      rect(ctx, x + 2, y, 12, 5, '#181310');
      rect(ctx, x, y + 1, 16, 3, '#181310');
      rect(ctx, x + 2, y + 1, 12, 3, hullCol);
      rect(ctx, x + 1, y + 2, 14, 1, '#f5efe4');
      rect(ctx, x + 4, y + 1, 7, 2, '#c9935b');
      rect(ctx, x + 6, y - 1, 4, 2, '#ffffff');
    } else {
      rect(ctx, x, y + 2, 5, 11, '#181310');
      rect(ctx, x + 1, y, 3, 15, '#181310');
      rect(ctx, x + 1, y + 2, 3, 11, hullCol);
      rect(ctx, x + 2, y + 4, 1, 7, '#f5efe4');
    }
  }

  // =========================================================================
  // PASS 1A: Sky, Dithering, Clouds, Horizon Islands, Twin-Peaked Mount Vesuvius
  //          & Distant Neapolitan Skyline (y: 0..115 — ZERO black/white gaps!)
  // =========================================================================

  // Phase 2 Helpers: Classic Fiat 500, Vespa Scooter, Cafe Table, Market Stall, Connecting Alley Arch
  function drawFiat500(ctx, x, y, bodyCol, facingRight) {
    x |= 0; y |= 0;
    // Soft ground shadow
    ctx.globalAlpha = 0.28;
    rect(ctx, x + 1, y + 6, 11, 2, '#181310');
    ctx.globalAlpha = 1;
    // Rounded iconic Fiat 500 body
    outlinedBox(ctx, x, y + 2, 11, 4, bodyCol, '#181310');
    outlinedBox(ctx, x + 2, y, 6, 3, bodyCol, '#181310');
    // Windshield & rear glass
    rect(ctx, x + 3, y + 1, 4, 1, '#8fd3f4');
    // Chrome bumper & headlight/taillight
    rect(ctx, facingRight ? (x + 10) : x, y + 3, 1, 1, '#fff6b3');
    rect(ctx, facingRight ? x : (x + 10), y + 3, 1, 1, '#e63946');
    // Tires with whitewall hubcaps
    rect(ctx, x + 1, y + 5, 2, 2, '#181310');
    rect(ctx, x + 8, y + 5, 2, 2, '#181310');
    rect(ctx, x + 2, y + 5, 1, 1, '#e2e8f0');
    rect(ctx, x + 8, y + 5, 1, 1, '#e2e8f0');
  }

  function drawVespaScooter(ctx, x, y, col) {
    x |= 0; y |= 0;
    ctx.globalAlpha = 0.25;
    rect(ctx, x + 1, y + 5, 6, 1, '#181310');
    ctx.globalAlpha = 1;
    // Rear rounded cowl + leg shield + handlebar
    rect(ctx, x, y + 2, 6, 3, '#181310');
    rect(ctx, x + 1, y + 2, 4, 2, col);
    rect(ctx, x + 4, y, 2, 3, col);      // front leg shield & stem
    rect(ctx, x + 4, y, 2, 1, '#fff6c2'); // round headlamp
    rect(ctx, x + 1, y + 1, 2, 1, '#3b2b20'); // leather saddle
    rect(ctx, x + 1, y + 4, 1, 1, '#181310'); // rear wheel
    rect(ctx, x + 4, y + 4, 1, 1, '#181310'); // front wheel
  }

  function drawCafeTableSet(ctx, cx, cy, colA, colB) {
    cx |= 0; cy |= 0;
    // Flanking bistro chairs
    rect(ctx, cx - 5, cy + 1, 2, 2, '#5c3b24');
    rect(ctx, cx + 4, cy + 1, 2, 2, '#5c3b24');
    // Small round marble table + espresso cups
    rect(ctx, cx - 2, cy + 1, 5, 2, '#f5efe4');
    rect(ctx, cx - 1, cy + 1, 1, 1, '#3b2416');
    // Striped umbrella overhead
    drawParasol(ctx, cx, cy - 1, colA, colB);
  }

  function drawMarketCanopyStall(ctx, x, y, w, h, stripeA, stripeB, goodsCol1, goodsCol2) {
    x |= 0; y |= 0; w |= 0; h |= 0;
    ctx.globalAlpha = 0.24;
    rect(ctx, x + 2, y + 2, w, h, '#181310');
    ctx.globalAlpha = 1;
    outlinedBox(ctx, x, y, w, h, stripeA, '#181310');
    for (var sx = x + 2; sx < x + w - 2; sx += 4) {
      rect(ctx, sx, y + 1, 2, h - 4, stripeB);
    }
    // Lower wooden counter with colorful produce/ceramics crates
    rect(ctx, x + 1, y + h - 3, w - 2, 2, '#7d5233');
    for (var gx = x + 2; gx < x + w - 4; gx += 4) {
      rect(ctx, gx, y + h - 3, 3, 2, ((gx >> 2) & 1) ? goodsCol1 : goodsCol2);
    }
  }

  function drawAlleyConnectingArch(ctx, x, y, w) {
    x |= 0; y |= 0; w |= 0;
    // Narrow cobble alley floor + overhead stone connecting bridge arch (arco rampante)
    rect(ctx, x, y + 3, w, 10, '#8f8476');
    rect(ctx, x + 1, y + 5, w - 2, 1, '#b0a494');
    rect(ctx, x + 1, y + 9, w - 2, 1, '#6e6458');
    // Shadow cast under arch
    ctx.globalAlpha = 0.32;
    rect(ctx, x, y + 4, w, 3, '#181310');
    ctx.globalAlpha = 1;
    // Masonry bridge arch spanning between neighboring townhouses
    outlinedBox(ctx, x - 1, y, w + 2, 5, '#dfd3be', '#181310');
    rect(ctx, x, y + 1, w, 1, '#f7efe0');
    rect(ctx, x + 1, y + 3, w - 2, 2, '#3a3028'); // arched soffit cutout
  }

  function drawDryStoneWall(ctx, x, y, len, horizontal) {
    x |= 0; y |= 0; len |= 0;
    if (horizontal) {
      rect(ctx, x, y, len, 4, '#181310');
      rect(ctx, x + 1, y + 1, len - 2, 2, '#b5a894');
      for (var sx = x + 2; sx < x + len - 2; sx += 4) {
        rect(ctx, sx, y + 1, 2, 1, '#dfd4c2');
        rect(ctx, sx + 2, y + 2, 1, 1, '#7a7060');
      }
    } else {
      rect(ctx, x, y, 4, len, '#181310');
      rect(ctx, x + 1, y + 1, 2, len - 2, '#b5a894');
      for (var sy = y + 2; sy < y + len - 2; sy += 4) {
        rect(ctx, x + 1, sy, 1, 2, '#dfd4c2');
        rect(ctx, x + 2, sy + 2, 1, 1, '#7a7060');
      }
    }
  }

  function renderSkyAndVesuviusHorizon(ctx) {
    // Solid safety fill across entire y: 0..120 band first so 0 pixels can ever gap
    rect(ctx, 0, 0, 1280, 120, '#62a8de');

    // Stepped 16-bit Mediterranean sky bands with Bayer dithering transitions
    rect(ctx, 0, 0,  1280, 14, '#2b67ad');
    ditherBand(ctx, 0, 12, 1280, 4, '#2b67ad', '#3d7ec2', 2);
    rect(ctx, 0, 16, 1280, 16, '#3d7ec2');
    ditherBand(ctx, 0, 30, 1280, 4, '#3d7ec2', '#5599d6', 2);
    rect(ctx, 0, 34, 1280, 18, '#5599d6');
    ditherBand(ctx, 0, 50, 1280, 4, '#5599d6', '#76b4e6', 2);
    rect(ctx, 0, 54, 1280, 16, '#76b4e6');
    ditherBand(ctx, 0, 68, 1280, 4, '#76b4e6', '#9ccdf0', 2);
    rect(ctx, 0, 72, 1280, 14, '#9ccdf0');
    ditherBand(ctx, 0, 84, 1280, 4, '#9ccdf0', '#cde3ee', 2);
    rect(ctx, 0, 88, 1280, 10, '#e8dec8');
    ditherBand(ctx, 0, 88, 1280, 3, '#cde3ee', '#e8dec8', 2);
    rect(ctx, 0, 96, 1280, 20, '#24669c'); // Distant Gulf of Naples sea horizon band (y:96..116)

    // Warm golden Mediterranean sun glow in upper-left sky
    pixelCircle(ctx, 184, 28, 15, '#99ccf0', null);
    pixelCircle(ctx, 184, 28, 10, '#f5e4b8', null);
    pixelCircle(ctx, 184, 28, 6,  '#fff8dc', null);

    // Multi-layered fluffy 16-bit cumulus clouds
    var clouds = [
      [78,  34, 62, 14],
      [285, 24, 84, 16],
      [455, 38, 72, 13],
      [760, 22, 92, 17],
      [965, 34, 78, 15],
      [1155,26, 86, 16]
    ];
    for (var c = 0; c < clouds.length; c++) {
      var cx = clouds[c][0], cy = clouds[c][1], cw = clouds[c][2], ch = clouds[c][3];
      // Flat shadowed cloud base
      rect(ctx, cx - (cw >> 1), cy + 3, cw, ch - 6, '#b4c8dc');
      rect(ctx, cx - (cw >> 1) + 4, cy + 1, cw - 8, ch - 5, '#dce6ef');
      // Fluffy multi-lobe sunlit tops
      pixelCircle(ctx, cx - (cw >> 2), cy + 1, (ch >> 1), '#f2ece1', null);
      pixelCircle(ctx, cx + (cw >> 2) - 2, cy + 2, (ch >> 1) - 1, '#f2ece1', null);
      pixelCircle(ctx, cx - 3, cy - 2, (ch >> 1) + 2, '#fffaf0', null);
      pixelCircle(ctx, cx + 10, cy - 1, (ch >> 1), '#fffaf0', null);
      rect(ctx, cx - (cw >> 1) + 2, cy + (ch >> 1) + 1, cw - 4, 2, '#9eb5cc');
    }

    // Distant Gulf of Naples water bands & glints (y: 95..115)
    rect(ctx, 0, 95, 1280, 4, '#3a82b5');
    rect(ctx, 0, 99, 1280, 7, '#296da1');
    rect(ctx, 0, 106, 1280, 10, '#1f588a');
    for (var gx = 8; gx < 1272; gx += 19) {
      var gy = 97 + (hash2i(gx, 11) % 14);
      rect(ctx, gx, gy, 4 + (gx % 5), 1, gy < 102 ? '#8fd0eb' : '#4b95c4');
    }

    // Distant Isle of Capri & Faraglioni twin sea stacks on left horizon (x: 34..148)
    fillPolyInt(ctx, [
      [34, 98], [48, 86], [68, 80], [88, 83], [112, 79], [132, 87], [146, 98]
    ], '#587294');
    fillPolyInt(ctx, [
      [68, 80], [84, 83], [112, 79], [122, 89], [76, 92]
    ], '#748eab');
    // Iconic Faraglioni rock needles off Capri
    fillPolyInt(ctx, [[150, 98], [153, 89], [156, 98]], '#465d7d');
    fillPolyInt(ctx, [[158, 98], [160, 91], [163, 98]], '#587294');
    rect(ctx, 32, 98, 134, 1, '#9fd4e8');

    // Distant Ischia & Procida volcanic island silhouettes (x: 185..286)
    fillPolyInt(ctx, [
      [186, 97], [206, 86], [228, 83], [248, 89], [284, 97]
    ], '#6782a1');
    rect(ctx, 212, 93, 38, 3, '#d9c6ab'); // Pastel Procida Marina Corricella speckling

    // Distant Sorrento Peninsula & Monti Lattari mountain ridge (x: 905..1280, y: 68..114)
    fillPolyInt(ctx, [
      [900, 104], [945, 86], [995, 76], [1055, 70], [1118, 74], [1185, 66], [1245, 72], [1280, 68], [1280, 115], [900, 115]
    ], '#4d647d');
    fillPolyInt(ctx, [
      [945, 86], [995, 76], [1040, 88], [1055, 70], [1095, 86], [1185, 66], [1225, 88], [1280, 68], [1280, 96], [945, 96]
    ], '#677f96');
    fillPolyInt(ctx, [
      [920, 115], [965, 95], [1065, 91], [1175, 88], [1280, 90], [1280, 115]
    ], '#486349');

    // =====================================================================
    // Towering Twin-Peaked MOUNT VESUVIUS (x: 560..690, peak y: 45..114)
    // =====================================================================
    // Fumarole crater steam wisps rising gently from Gran Cono (y: 25..46)
    pixelCircle(ctx, 638, 42, 5, '#e8e4dc', null);
    pixelCircle(ctx, 644, 37, 6, '#f2efe8', null);
    pixelCircle(ctx, 652, 32, 5, '#e3e8ee', null);
    pixelCircle(ctx, 661, 28, 4, '#cbe0f0', null);

    // Ancient jagged Monte Somma northern caldera ridge (x: 556..622, peak y: 53..114)
    fillPolyInt(ctx, [
      [548, 114], [562, 88], [576, 68], [588, 54], [598, 61], [608, 57], [624, 74], [634, 114]
    ], '#483e54');
    // Sunlit western facet of Monte Somma
    fillPolyInt(ctx, [
      [554, 114], [566, 88], [578, 68], [588, 54], [593, 66], [584, 92], [576, 114]
    ], '#7c697d');
    pixelLine(ctx, 562, 88, 588, 54, '#181310', 1);
    pixelLine(ctx, 588, 54, 608, 57, '#181310', 1);

    // Main Gran Cono volcanic cone & truncated fumarole crater (x: 584..698, peak y: 45..114)
    fillPolyInt(ctx, [
      [578, 114], [602, 82], [624, 54], [631, 45], [647, 45], [656, 53], [676, 82], [702, 114]
    ], '#3d3347');
    // Sunlit western scree slope & ash ribs
    fillPolyInt(ctx, [
      [582, 114], [604, 82], [624, 54], [631, 45], [639, 47], [635, 68], [624, 92], [614, 114]
    ], '#9c8084');
    fillPolyInt(ctx, [
      [624, 54], [631, 45], [637, 46], [631, 62], [616, 84]
    ], '#c4a49c');
    // Mid-shadow volcanic lava gullies
    fillPolyInt(ctx, [
      [637, 47], [647, 45], [653, 55], [660, 88], [644, 114], [624, 114], [634, 72]
    ], '#594a61');
    // Recessed crater rim lip
    rect(ctx, 631, 45, 16, 2, '#181310');
    rect(ctx, 632, 46, 14, 2, '#735a5e');
    rect(ctx, 635, 45, 8,  1, '#d9bfb4');
    // Crisp 1px dark volcanic silhouette outline
    pixelLine(ctx, 602, 82, 631, 45, '#181310', 1);
    pixelLine(ctx, 647, 45, 676, 82, '#181310', 1);
    pixelLine(ctx, 676, 82, 700, 112, '#181310', 1);

    // Green-olive Vesuvian foothills & vineyards skirt (x: 545..712, y: 92..115)
    fillPolyInt(ctx, [
      [542, 115], [568, 96], [610, 91], [652, 92], [688, 98], [716, 115]
    ], '#466142');
    ditherBand(ctx, 566, 98, 126, 6, '#466142', '#638052', 2);

    // =====================================================================
    // Distant Neapolitan Bayfront Skyline & Vomero / Castel Sant'Elmo (y: 74..115)
    // =====================================================================
    // Vomero Hill & star-fortress Castel Sant'Elmo (x: 412..545)
    fillPolyInt(ctx, [
      [330, 115], [375, 98], [428, 84], [468, 82], [512, 92], [555, 104], [555, 115]
    ], '#4b5e47');
    // Castel Sant'Elmo golden tufa ramparts crowning Vomero
    outlinedBox(ctx, 442, 75, 28, 10, '#c9ab7e', '#181310');
    rect(ctx, 444, 76, 10, 3, '#e3c89b');
    outlinedBox(ctx, 472, 78, 16, 8, '#dfd4c3', '#181310'); // Certosa di San Martino

    // Dense miniature Neapolitan bayfront palazzi, domes & bell towers
    var skylineSpans = [[335, 556], [692, 905]];
    var palCols = ['#d49b6a', '#c96c4b', '#e0c69f', '#b85c44', '#d1b08a'];
    for (var sp = 0; sp < skylineSpans.length; sp++) {
      var sx0 = skylineSpans[sp][0], sx1 = skylineSpans[sp][1];
      for (var bx = sx0; bx < sx1; bx += 7) {
        var bh = 6 + (hash2i(bx, 31) % 8);
        var by = 107 - bh;
        var col = palCols[hash2i(bx, 7) % palCols.length];
        rect(ctx, bx, by, 7, bh + 3, '#181310');
        rect(ctx, bx + 1, by + 1, 5, bh + 1, col);
        rect(ctx, bx + 1, by, 5, 1, '#a64329');
        if ((bx % 28) === 0) {
          // Distant church dome
          pixelCircle(ctx, bx + 3, by - 2, 3, '#5c8c7a', '#181310');
        }
      }
      // Shoreline seawall & shimmering water reflection at y: 108..115
      rect(ctx, sx0, 108, sx1 - sx0, 2, '#8a7b6a');
      ditherBand(ctx, sx0, 110, sx1 - sx0, 5, '#235e91', '#9c866e', 1);
    }
  }

  // =========================================================================
  // PASS 1B: RegionMask Registration, Sea Basins, 10+ Biome Terrains & Road Spline
  // =========================================================================

  function registerMasks(mask, cfg, trackSamples) {
    // 1. Sea water basins (exact required rectangles + cove/surf pockets)
    mask.addRect('water', 0, 110, 118, 610);
    mask.addRect('water', 230, 605, 268, 115);
    mask.addRect('water', 0, 674, 1280, 46);
    mask.addRect('water', 36, 452, 60, 56);
    mask.addRect('water', 785, 642, 495, 34);
    mask.addRect('water', 993, 116, 24, 84);

    // 2. All 13 researched Southern Italian tourist landmark boxes
    var mBoxes = (cfg && cfg.monumentBoxes) || [];
    for (var i = 0; i < mBoxes.length; i++) {
      var b = mBoxes[i].box;
      mask.addRect('building', b[0] - 8, b[1] - 6, b[2] + 16, b[3] + 22);
    }

    // 3. All 8+ Pompeii-style archaeological ruin boxes
    var ruinBoxes = [
      [718, 122, 48, 32], // Temple of Apollo
      [658, 154, 62, 30], // Roman Stone Aqueduct
      [584, 164, 46, 40], // Roman Amphitheater
      [570, 208, 52, 34], // Domus of the Faun
      [732, 204, 56, 34], // Via dell'Abbondanza & Thermopolium
      [908, 332, 58, 36], // Terme Stabiane Baths
      [1066,438, 48, 28], // Villa dei Misteri
      [400, 340, 52, 62], // Caltagirone Majolica Ceramic Staircase
      [346, 358, 50, 38], // Vietri Ceramic Terrace & Teste di Moro
      [580, 106, 64, 52], // Cefalu Arab-Norman Cathedral
      [1090,182, 52, 46], // Cattolica di Stilo Byzantine Basilica
      [400, 418, 52, 42], // Riace Bronzes Marble Pavilion
      [452, 418, 56, 42], // Lecce Baroque Balcony & Tarantella Square
      [168, 452, 48, 34], // Sea-Cliff Temple of Venus
      [566, 454, 56, 36], // South-Central Mosaic Garden W
      [652, 454, 50, 36]  // South-Central Column & Lararium Garden E
    ];
    for (i = 0; i < ruinBoxes.length; i++) {
      mask.addRect('building', ruinBoxes[i][0] - 5, ruinBoxes[i][1] - 4, ruinBoxes[i][2] + 10, ruinBoxes[i][3] + 14);
    }

    // 4. Key biome plazas, paddocks, harbor docks, agricultural plots & quarry benches
    var structBoxes = [
      [505, 525, 285, 148], // Racing Service Park & Finish Piazza
      [230, 505, 272, 105], // Porto Pescatori Docks & Warehouses
      [572, 290, 136, 108], // Piazza del Duomo & Baroque Cathedral
      [255, 122, 242, 142], // Campania Cultivated Vineyards, Windmill, Cantina & Sheep Farm
      [1010,346, 132, 52],  // Certosa Cloister Sanctuary
      [1128,428, 136, 48],  // Valle delle Ferriere Watermill & Millpond
      [1004,500, 152, 42],  // Sorrento Limonaia & Masseria
      [1234,480, 38,  48],  // Norman Coastal Watchtower
      [790, 542, 340, 38],  // Seaside Palm Promenade
      [872, 194, 146, 132], // Lago d'Averno Waterfall Lake
      [782, 278, 88,  84],  // Benevento Arch of Trajan
      [782, 368, 114, 88],  // Pozzuoli/Capua Flavian Amphitheater
      [782, 460, 124, 78],  // Agrigento Sanctuary & Fallen Telamone
      [218, 452, 96,  54],  // Saline di Trapani Pink Salt Pans
      [80,  118, 56,  48],  // Polignano a Mare Cliff-Cave Cove
      [1144, 120, 136, 114], // Northeast Colosseum Amphitheater & Plaza (zero trees!)
      [1134, 504, 146, 168], // Southeast Signature Coastal Cliff Village
      [124, 112, 1156, 12], // Northernmost Coastal Railway Corridor
      [72,  420, 50,  38],  // Capri Grotta Azzurra Cliff Cavern
      [92,  556, 32,  46]   // Faro Lighthouse Compound
    ];
    for (i = 0; i < structBoxes.length; i++) {
      mask.addRect('building', structBoxes[i][0], structBoxes[i][1], structBoxes[i][2], structBoxes[i][3]);
    }

    // 5. Register closed-loop road spline quads with +13px safety margin
    var n = trackSamples.length;
    for (i = 0; i < n; i += 2) {
      var s0 = trackSamples[i];
      var s1 = trackSamples[(i + 2) % n];
      var m0 = s0.hw + 13;
      var m1 = s1.hw + 13;
      mask.addPoly('road', [
        [(s0.x + s0.nx * m0) | 0, (s0.y + s0.ny * m0) | 0],
        [(s1.x + s1.nx * m1) | 0, (s1.y + s1.ny * m1) | 0],
        [(s1.x - s1.nx * m1) | 0, (s1.y - s1.ny * m1) | 0],
        [(s0.x - s0.nx * m0) | 0, (s0.y - s0.ny * m0) | 0]
      ]);
    }
  }

  /* === PHASE1_TERRAIN_PALETTE_V2 === */
  // =========================================================================
  // PHASE 1A: 3~5-Tier Limestone Elevation, Stratified Cliffs, Retaining Walls
  //           & Consistent 45-Degree Top-Left (NW -> SE) Cast Shadows (V2)
  // =========================================================================

  function drawCastShadow45(ctx, x0, y0, w, depth, alpha) {
    if (w <= 0 || depth <= 0) return;
    var a = (alpha != null) ? alpha : 0.30;
    // Layered 2-step umbra + penumbra 45-degree SE parallelogram (crisp, non-muddy)
    ctx.globalAlpha = a;
    fillPolyInt(ctx, [
      [x0, y0],
      [x0 + w, y0],
      [x0 + w + depth, y0 + depth],
      [x0 + depth, y0 + depth]
    ], '#181310');
    if (depth >= 8) {
      ctx.globalAlpha = Math.max(0.16, a - 0.10);
      var d2 = depth + 3;
      fillPolyInt(ctx, [
        [x0 + depth, y0 + depth],
        [x0 + w + depth, y0 + depth],
        [x0 + w + d2, y0 + d2],
        [x0 + d2, y0 + d2]
      ], '#181310');
    }
    ctx.globalAlpha = 1;
  }

  function drawVerticalCastShadow45(ctx, x0, y0, h, depth, alpha) {
    if (h <= 0 || depth <= 0) return;
    ctx.globalAlpha = (alpha != null) ? alpha : 0.28;
    fillPolyInt(ctx, [
      [x0, y0],
      [x0 + depth, y0 + depth],
      [x0 + depth, y0 + h + depth],
      [x0, y0 + h]
    ], '#181310');
    ctx.globalAlpha = 1;
  }

  function drawStratifiedCliffBand(ctx, x0, y0, w, h, opts) {
    opts = opts || {};
    var topCol   = opts.topCol   || '#dfd4be';
    var lightCol = opts.lightCol || '#c7b89e';
    var midCol   = opts.midCol   || '#a8987e';
    var darkCol  = opts.darkCol  || '#7a6b57';
    var deepCol  = opts.deepCol  || '#54483a';
    var shadowH  = opts.shadowH != null ? opts.shadowH : 12;
    var shadowA  = opts.shadowA != null ? opts.shadowA : 0.32;
    var stepOff  = opts.stepOff != null ? opts.stepOff : 3;

    // Consistent 45-degree NW -> SE projected ground shadow beneath cliff base
    if (shadowH > 0) {
      drawCastShadow45(ctx, x0 + 1, y0 + h, w, shadowH, shadowA);
    }

    // Main vertical limestone cliff cross-section body
    rect(ctx, x0, y0, w, h, midCol);
    // Crisp dark top rim and bottom toe outline
    rect(ctx, x0, y0, w, 1, '#181310');
    rect(ctx, x0, y0 + h - 1, w, 1, '#181310');
    // Sunlit upper limestone lip (NW light source)
    rect(ctx, x0, y0 + 1, w, 2, topCol);

    // Horizontal sedimentary limestone bedding strata
    for (var sy = y0 + 3; sy < y0 + h - 1; sy += 3) {
      var bandIdx = ((sy - y0) / 3) | 0;
      var col = (bandIdx % 3 === 0) ? lightCol : ((bandIdx % 3 === 1) ? midCol : darkCol);
      rect(ctx, x0, sy, w, Math.min(2, y0 + h - 1 - sy), col);
      if (sy + 2 < y0 + h - 1) {
        rect(ctx, x0, sy + 2, w, 1, deepCol);
      }
    }

    // Vertical karst joints, fissures & sunlit facet steps
    for (var fx = x0 + 6; fx < x0 + w - 4; fx += 9) {
      var hVal = hash2i(fx, y0);
      var jx = fx + (hVal % 4);
      var jh = Math.max(3, h - 2 - (hVal % 3));
      rect(ctx, jx, y0 + 2, 1, jh, deepCol);
      rect(ctx, jx + 1, y0 + 2, 1, Math.max(2, jh - 1), topCol);
      if ((hVal & 3) === 0 && stepOff > 0) {
        rect(ctx, jx - 2, y0 + 1, 3, 1, '#efe7d6');
      }
    }
  }

  function drawStoneRetainingWall(ctx, x0, y0, len, h, vertical, shadowDepth, shadowAlpha) {
    h = h || 5;
    var sd = shadowDepth != null ? shadowDepth : 8;
    var sa = shadowAlpha != null ? shadowAlpha : 0.28;
    if (!vertical) {
      // 45-degree SE projected shadow band beneath terrace wall
      drawCastShadow45(ctx, x0 + 1, y0 + h, len, sd, sa);
      // Ashlar dry-stone terrace wall
      outlinedBox(ctx, x0, y0, len, h, '#bfb096', '#181310');
      rect(ctx, x0 + 1, y0 + 1, len - 2, 1, '#e3d8c3'); // sunlit coping stone
      for (var bx = x0 + 4; bx < x0 + len - 2; bx += 6) {
        rect(ctx, bx, y0 + 2, 1, h - 3, '#7a6c58');
        if (h >= 5) {
          rect(ctx, bx + 3, y0 + 3, 1, h - 4, '#665947');
        }
      }
      // Subtle stone buttresses every 22px
      for (var bt = x0 + 10; bt < x0 + len - 8; bt += 22) {
        rect(ctx, bt, y0 + 1, 3, h, '#a8987e');
        rect(ctx, bt, y0 + 1, 1, h - 1, '#dfd4be');
        rect(ctx, bt + 3, y0 + 2, 1, h - 1, '#4f4437');
      }
    } else {
      drawVerticalCastShadow45(ctx, x0 + h, y0 + 1, len, sd, sa);
      outlinedBox(ctx, x0, y0, h, len, '#bfb096', '#181310');
      rect(ctx, x0 + 1, y0 + 1, 1, len - 2, '#e3d8c3');
      for (var by = y0 + 4; by < y0 + len - 2; by += 6) {
        rect(ctx, x0 + 2, by, h - 3, 1, '#7a6c58');
      }
    }
  }

  function renderPhase1TerrainElevationAndCliffs(ctx) {
    // -----------------------------------------------------------------------
    // A. WEST AMALFI COAST 4-TIER LIMESTONE CLIFFS & TERRACES (x: 95..255, y: 145..455)
    // -----------------------------------------------------------------------
    // Tier 4 (Inland Upper Cornice shelf, x: 204..254, y: 148..452)
    fillPolyInt(ctx, [
      [204, 148], [254, 148], [252, 452], [202, 450]
    ], '#c7b89e');
    ditherBand(ctx, 206, 152, 44, 294, '#c7b89e', '#b5a387', 1);

    // Tier 3 (Mid-Upper Amalfi Shelf, x: 162..208, y: 150..450)
    fillPolyInt(ctx, [
      [162, 150], [208, 150], [206, 450], [160, 448]
    ], '#b5a489');
    ditherBand(ctx, 164, 154, 40, 290, '#b5a489', '#a8987e', 1);

    // Tier 2 (Lower Sea-Cliff Rock Face, x: 112..164, y: 152..448)
    fillPolyInt(ctx, [
      [114, 152], [164, 152], [162, 448], [114, 446]
    ], '#9c8c74');

    // Vertical stratified limestone escarpment bands stepping down toward the sea
    var amalfiEscarpments = [
      [116, 156, 134, 9],
      [120, 198, 130, 10],
      [118, 250, 132, 10],
      [124, 306, 126, 9],
      [118, 360, 132, 10],
      [116, 416, 134, 11]
    ];
    for (var ae = 0; ae < amalfiEscarpments.length; ae++) {
      var a = amalfiEscarpments[ae];
      drawStratifiedCliffBand(ctx, a[0], a[1], a[2], a[3], {
        topCol: '#e3d7c1', lightCol: '#c7b89e', midCol: '#a8987e',
        darkCol: '#7d6e59', deepCol: '#524638', shadowH: 12, shadowA: 0.30
      });
    }

    // Stepped dry-stone lemon-terrace retaining walls + olive-maquis pockets on Amalfi slopes
    var amalfiTerraces = [
      [194, 168, 52, 5], [176, 224, 62, 5], [186, 282, 58, 5],
      [172, 344, 66, 5], [182, 396, 62, 5], [122, 444, 122, 6]
    ];
    for (var at = 0; at < amalfiTerraces.length; at++) {
      var t = amalfiTerraces[at];
      drawStoneRetainingWall(ctx, t[0], t[1], t[2], t[3], false, 8, 0.27);
      // Olive & Mediterranean maquis scrub hugging sunlit terrace top
      rect(ctx, t[0] + 2, t[1] - 3, t[2] - 4, 3, '#667d42');
      ditherBand(ctx, t[0] + 3, t[1] - 3, t[2] - 6, 2, '#667d42', '#7e9450', 2);
    }

    // Vertical N-S cliff step faces between Tier 4 -> 3 -> 2 -> 1 (NW light -> bright W rim, 45° SE drop shadow)
    drawStoneRetainingWall(ctx, 203, 152, 294, 4, true, 10, 0.28);
    drawStoneRetainingWall(ctx, 161, 156, 286, 4, true, 10, 0.28);
    // Eastern inland rim of Amalfi cliff plateau casting 45° SE shadow into Campania foothills
    drawVerticalCastShadow45(ctx, 252, 150, 296, 11, 0.26);

    // -----------------------------------------------------------------------
    // B. EAST MOUNTAIN & CANYON 5-TIER KARST MASSIF (x: 820..1275, y: 130..360)
    //    (Strictly preserves Northeast Colosseum footprint x: 1158..1268, y: 122..222)
    // -----------------------------------------------------------------------
    // Elevation Tier 5: High Monte Faito Karst Crest (x: 824..1152, y: 128..196)
    fillPolyInt(ctx, [
      [824, 128], [1152, 128], [1148, 198], [834, 202]
    ], '#b5a58a');
    ditherBand(ctx, 830, 130, 314, 64, '#b5a58a', '#c7b89e', 1);
    // Maquis & alpine pine scrub pockets on crest
    fillPolyInt(ctx, [[856, 130], [976, 130], [968, 152], [862, 150]], '#566e39');
    ditherBand(ctx, 862, 132, 106, 16, '#566e39', '#667d42', 2);
    fillPolyInt(ctx, [[1034, 130], [1144, 130], [1138, 152], [1038, 150]], '#566e39');

    // Elevation Tier 4: Mid Mountain Karst Bench (x: 822..1274, y: 196..272)
    // Split cleanly around Colosseum lower rim so Colosseum sits on its own travertine plinth
    fillPolyInt(ctx, [
      [822, 196], [1154, 196], [1156, 274], [830, 272]
    ], '#a8987e');
    ditherBand(ctx, 828, 200, 322, 68, '#a8987e', '#667d42', 1);
    fillPolyInt(ctx, [
      [1154, 224], [1274, 224], [1274, 278], [1154, 274]
    ], '#a8987e');
    ditherBand(ctx, 1158, 228, 112, 46, '#a8987e', '#7e9450', 1);

    // Elevation Tier 3: Lower Canyon & Valle Rim Escarpment (x: 830..1274, y: 272..358)
    fillPolyInt(ctx, [
      [832, 272], [1274, 276], [1274, 358], [990, 358], [832, 304]
    ], '#8f8468');
    ditherBand(ctx, 840, 278, 428, 74, '#8f8468', '#667d42', 1);

    // Dramatic vertical limestone cliff cross-sections across Monte Faito & Canyon
    var eastCliffs = [
      [826, 192, 152, 10],   // West of Waterfall Gorge (Tier 5 -> 4)
      [1032, 192, 120, 10],  // East of Waterfall Gorge (Tier 5 -> 4, stops cleanly before Colosseum)
      [836, 266, 180, 11],   // Mid-West Mountain Escarpment (Tier 4 -> 3)
      [1048, 268, 224, 11],  // Mid-East Mountain Escarpment (Tier 4 -> 3)
      [996, 342, 276, 12]    // Southern Canyon Rim overlooking Valle Ferriere (Tier 3 -> 2)
    ];
    for (var ec = 0; ec < eastCliffs.length; ec++) {
      var c = eastCliffs[ec];
      drawStratifiedCliffBand(ctx, c[0], c[1], c[2], c[3], {
        topCol: '#dfd4be', lightCol: '#c7b89e', midCol: '#a8987e',
        darkCol: '#756653', deepCol: '#4c4134', shadowH: 14, shadowA: 0.34
      });
    }

    // Stepped Gorge Walls flanking the 3-Tier Waterfall Ravine (x: 972..990 & 1022..1040, y: 124..204)
    drawStoneRetainingWall(ctx, 976, 124, 78, 5, true, 12, 0.34);
    drawStoneRetainingWall(ctx, 1025, 124, 78, 5, true, 10, 0.30);
    // Sunlit limestone ledges stepping into the gorge
    for (var gy = 132; gy < 198; gy += 16) {
      outlinedBox(ctx, 972, gy, 12, 6, '#c7b89e', '#181310');
      rect(ctx, 973, gy + 1, 10, 2, '#e3d7c1');
      outlinedBox(ctx, 1024, gy + 4, 12, 6, '#a8987e', '#181310');
      rect(ctx, 1025, gy + 5, 10, 2, '#c7b89e');
    }

    // Terraced stone retaining walls on Eastern Mountain slopes (with bold 45° SE drop shadows)
    drawStoneRetainingWall(ctx, 858, 226, 98, 5, false, 9, 0.28);
    drawStoneRetainingWall(ctx, 1082, 228, 70, 5, false, 9, 0.28);
    drawStoneRetainingWall(ctx, 1040, 308, 130, 5, false, 10, 0.30);
    drawStoneRetainingWall(ctx, 1182, 312, 88, 5, false, 10, 0.30);

    // -----------------------------------------------------------------------
    // C. CENTRAL HIGHLAND, INLAND HILL & TERRACE BOUNDARY SHADOWS (V2 Enhanced)
    // -----------------------------------------------------------------------
    // 1. Via Antica Roman Plateau -> Centro Storico South Escarpment (x: 498..814, y: 254..266)
    drawStratifiedCliffBand(ctx, 502, 254, 160, 8, {
      topCol: '#e3d7c1', lightCol: '#c7b89e', midCol: '#a8987e',
      darkCol: '#7d6e5a', deepCol: '#54483a', shadowH: 12, shadowA: 0.30
    });
    drawStratifiedCliffBand(ctx, 702, 254, 112, 8, {
      topCol: '#e3d7c1', lightCol: '#c7b89e', midCol: '#a8987e',
      darkCol: '#7d6e5a', deepCol: '#54483a', shadowH: 12, shadowA: 0.30
    });

    // 2. Campania Hills -> Southern Magna Graecia Stepped Limestone Terraces & Inland Hill Shadow
    drawStoneRetainingWall(ctx, 258, 318, 96, 5, false, 10, 0.28);
    drawStoneRetainingWall(ctx, 362, 322, 86, 5, false, 10, 0.28);
    drawCastShadow45(ctx, 252, 212, 146, 10, 0.24); // Campania upper olive ridge contour shadow
    drawCastShadow45(ctx, 246, 444, 198, 10, 0.25); // Magna Graecia southern foothill step shadow

    // 3. Centro Storico -> Via Toledo & Plebiscito Terrace Retaining Wall (x: 498..792, y: 434..444)
    drawStoneRetainingWall(ctx, 504, 435, 112, 5, false, 10, 0.28);
    drawStoneRetainingWall(ctx, 654, 435, 134, 5, false, 10, 0.28);
    // Lower Via Toledo / Archaeological Gardens south terrace step into Service Park
    drawCastShadow45(ctx, 508, 524, 276, 9, 0.26);

    // 4. Sassi di Matera Tufa Highland Cliff Rim (x: 794..988, y: 334..346 & y: 528..540)
    drawStratifiedCliffBand(ctx, 796, 334, 188, 9, {
      topCol: '#e6dbc5', lightCol: '#c7b89e', midCol: '#b09e82',
      darkCol: '#85745d', deepCol: '#594c3c', shadowH: 13, shadowA: 0.32
    });
    drawStratifiedCliffBand(ctx, 796, 528, 186, 9, {
      topCol: '#e3d7c1', lightCol: '#c7b89e', midCol: '#a8987e',
      darkCol: '#7d6e5a', deepCol: '#54483a', shadowH: 12, shadowA: 0.30
    });
    // Mid-slope Matera terraced rock shelf shadow
    drawCastShadow45(ctx, 804, 424, 168, 10, 0.26);
    // East edge of Matera plateau stepping into Eastern Valley
    drawVerticalCastShadow45(ctx, 988, 344, 186, 11, 0.28);

    // 5. Eastern Valley Botanical Terrace Steps (45° SE shadows beneath all 3 eco-terraces)
    drawCastShadow45(ctx, 1002, 396, 178, 11, 0.28);
    drawCastShadow45(ctx, 1060, 478, 210, 11, 0.28);
    drawCastShadow45(ctx, 1002, 544, 168, 10, 0.28);
  }

  // =========================================================================
  // PHASE 1B: Organic Road-Terrain Integration (Pre-Pass Crags & Embankments,
  //           Post-Pass Crenellated Stone Parapets & Cliff Guardstones)
  // =========================================================================

  function drawLimestoneOutcrop(ctx, cx, cy, rx, ry) {
    // 45-degree SE shadow
    ctx.globalAlpha = 0.30;
    fillPolyInt(ctx, [
      [cx - rx + 3, cy + 2],
      [cx + rx + 4, cy + 2],
      [cx + rx + 8, cy + ry + 7],
      [cx - rx + 7, cy + ry + 6]
    ], '#181310');
    ctx.globalAlpha = 1;

    // Jagged stratified rock silhouette
    fillPolyInt(ctx, [
      [cx - rx, cy + ry],
      [cx - rx + 2, cy - ry + 3],
      [cx - (rx >> 1), cy - ry],
      [cx + (rx >> 1), cy - ry + 1],
      [cx + rx, cy - ry + 4],
      [cx + rx + 1, cy + ry]
    ], '#181310');
    fillPolyInt(ctx, [
      [cx - rx + 1, cy + ry - 1],
      [cx - rx + 3, cy - ry + 4],
      [cx - (rx >> 1), cy - ry + 1],
      [cx + (rx >> 1), cy - ry + 2],
      [cx + rx - 1, cy - ry + 5],
      [cx + rx, cy + ry - 1]
    ], '#a8987e');
    // Sunlit NW upper rock facet
    fillPolyInt(ctx, [
      [cx - rx + 2, cy + 1],
      [cx - rx + 3, cy - ry + 4],
      [cx - (rx >> 1), cy - ry + 1],
      [cx + 2, cy - ry + 2],
      [cx, cy + 1]
    ], '#c7b89e');
    rect(ctx, cx - (rx >> 1), cy - ry + 2, Math.max(3, rx - 2), 2, '#e3d7c1');
    // Stratified fracture line
    rect(ctx, cx - rx + 3, cy + 1, rx * 2 - 5, 1, '#5e5142');
    // Olive-maquis tuft perched on top
    rect(ctx, cx - (rx >> 1), cy - ry - 1, Math.max(4, rx >> 1), 2, '#667d42');
    rect(ctx, cx - (rx >> 1) + 1, cy - ry - 2, Math.max(2, (rx >> 1) - 2), 1, '#7e9450');
  }

  function renderPhase1RoadTerrainPrePass(ctx, samples) {
    var n = samples.length;

    // 1. Left S-Curve Amalfi Cliff Road: Inner-bend limestone rock spurs & outer cliff retaining walls
    var amalfiRockSpurs = [
      [194, 198, 12, 7],
      [176, 260, 13, 8],
      [192, 326, 12, 7],
      [176, 392, 13, 8]
    ];
    for (var ar = 0; ar < amalfiRockSpurs.length; ar++) {
      var r = amalfiRockSpurs[ar];
      drawLimestoneOutcrop(ctx, r[0], r[1], r[2], r[3]);
    }

    // 2. Right Mountain Hairpin Zone: Karst rock promontories justifying every switchback!
    var mountainRockSpurs = [
      [1082, 448, 14, 8], // Watermill Hairpin core
      [1146, 376, 14, 8], // Cypress Hairpin inner crag
      [1152, 292, 13, 7], // Monte Faito switchback spur
      [1112, 232, 13, 8], // Pine Switchback limestone spur
      [1036, 168, 11, 6]  // Ravine approach crag
    ];
    for (var mr = 0; mr < mountainRockSpurs.length; mr++) {
      var m = mountainRockSpurs[mr];
      drawLimestoneOutcrop(ctx, m[0], m[1], m[2], m[3]);
    }

    // 3. Roadbed stone retaining embankments under outer cliff/mountain edges
    for (var i = 0; i < n; i += 2) {
      var s = samples[i];
      // Amalfi seaward embankment (x: 118..236, y: 168..446)
      if (s.x > 118 && s.x < 238 && s.y > 168 && s.y < 446 && s.surface !== 'tunnel') {
        var ex = (s.x - (s.hw + 3)) | 0;
        var ey = (s.y + 2) | 0;
        rect(ctx, ex - 2, ey, 6, 8, '#181310');
        rect(ctx, ex - 1, ey, 4, 7, '#a8987e');
        rect(ctx, ex - 1, ey, 2, 6, '#c7b89e');
        // Arched stone culvert buttress every 6th sample
        if ((i % 6) === 0) {
          rect(ctx, ex, ey + 3, 2, 4, '#4d4236');
        }
      }
      // East Mountain downhill retaining embankment (x: 1010..1225, y: 146..518)
      if (s.x > 1010 && s.x < 1225 && s.y > 146 && s.y < 518 && s.surface !== 'wood_bridge') {
        var mx = (s.x + (s.hw + 1)) | 0;
        var my = (s.y + 3) | 0;
        rect(ctx, mx - 1, my, 5, 7, '#181310');
        rect(ctx, mx, my, 3, 6, '#a8987e');
        rect(ctx, mx, my, 1, 5, '#dfd4be');
      }
    }
  }

  function renderPhase1RoadTerrainPostPass(ctx, samples) {
    var n = samples.length;

    // Crenellated stone cliff parapets & Italian mountain guardstones (paracarri)
    for (var i = 0; i < n; i += 3) {
      var s = samples[i];
      // Amalfi Cliff Road seaward crenellated parapet (x: 118..234, y: 168..446)
      if (s.x > 118 && s.x < 234 && s.y > 168 && s.y < 446 && s.surface !== 'tunnel') {
        var px = (s.x - (s.hw + 4)) | 0;
        var py = (s.y - 2) | 0;
        // Continuous low stone wall base + merlon crenellations
        outlinedBox(ctx, px - 1, py, 5, 5, '#c7b89e', '#181310');
        rect(ctx, px, py + 1, 3, 1, '#efe7d6'); // sunlit top capstone
        if ((i % 6) === 0) {
          // Raised merlon block + 45-degree cast shadow onto road shoulder
          outlinedBox(ctx, px - 1, py - 2, 4, 3, '#dfd4be', '#181310');
          ctx.globalAlpha = 0.24;
          rect(ctx, px + 4, py + 1, 2, 3, '#181310');
          ctx.globalAlpha = 1;
        }
      }

      // East Mountain Hairpin outer crenellated stone parapet & white/red paracarri bollards
      if (s.x > 1015 && s.x < 1224 && s.y > 148 && s.y < 515 && s.surface !== 'wood_bridge') {
        if (Math.abs(s.curv) > 0.55 || (i % 6) === 0) {
          var ox = (s.x + s.nx * (s.hw + 3)) | 0;
          var oy = (s.y + s.ny * (s.hw + 3)) | 0;
          if (ox > 1005 && ox < 1265 && oy > 136 && oy < 528) {
            outlinedBox(ctx, ox - 2, oy - 2, 5, 5, '#c7b89e', '#181310');
            rect(ctx, ox - 1, oy - 1, 3, 1, '#efe7d6');
            if (Math.abs(s.curv) > 0.95) {
              // Classic Italian hairpin white-and-red stone paracarro marker
              rect(ctx, ox - 1, oy, 3, 1, '#d9382e');
            }
          }
        }
      }
    }
  }

  // =========================================================================
  // PHASE 1C: Coastline Diversification (Reefs, Coves, Breakwaters, Buoys,
  //           Moored Yachts & Gozzo Boats + SE Cliff Village Base Shadow)
  // =========================================================================

  function drawSeaReefCluster(ctx, cx, cy, size) {
    size = size || 1;
    var rShoal = (6 * size) | 0;
    // Turquoise shallow reef halo
    pixelCircle(ctx, cx, cy, rShoal + 3, '#2d8db0', null);
    pixelCircle(ctx, cx, cy, rShoal, '#58c4cc', null);
    // White breaking surf foam ring
    rect(ctx, cx - rShoal - 1, cy + 2, rShoal * 2 + 2, 1, '#eff9fa');
    rect(ctx, cx - rShoal + 1, cy - 2, rShoal, 1, '#ffffff');
    // Dark wet rock base + sunlit limestone sea stack
    var rw = (5 * size) | 0;
    var rh = (4 * size) | 0;
    fillPolyInt(ctx, [
      [cx - rw, cy + 2], [cx - rw + 2, cy - rh], [cx + 1, cy - rh - 1],
      [cx + rw, cy - 1], [cx + rw - 1, cy + 2]
    ], '#181310');
    fillPolyInt(ctx, [
      [cx - rw + 1, cy + 1], [cx - rw + 2, cy - rh + 1], [cx + 1, cy - rh],
      [cx + rw - 1, cy - 1], [cx + rw - 2, cy + 1]
    ], '#8c7e6a');
    rect(ctx, cx - rw + 2, cy - rh + 1, Math.max(2, rw), 2, '#c7b89e');
    // Companion smaller skerry rock
    outlinedBox(ctx, cx + rw + 1, cy, 4, 3, '#9e8f7a', '#181310');
    rect(ctx, cx + rw + 2, cy, 2, 1, '#dfd4be');
  }

  function drawNavigationBuoy(ctx, x, y, col) {
    // Rippling water ring
    rect(ctx, x - 3, y + 2, 7, 1, '#7fdbe6');
    rect(ctx, x - 2, y + 3, 5, 1, '#123b68');
    // Floating buoy base & top beacon
    rect(ctx, x - 1, y - 2, 3, 4, '#181310');
    rect(ctx, x, y - 1, 1, 2, col);
    rect(ctx, x, y - 3, 1, 1, '#ffffff');
  }

  function drawMooredYacht(ctx, x, y, horiz, trimCol) {
    trimCol = trimCol || '#1f5fa6';
    if (horiz) {
      // Water shadow & gentle reflection
      ctx.globalAlpha = 0.30;
      rect(ctx, x + 1, y + 6, 17, 2, '#102d52');
      ctx.globalAlpha = 1;
      // Sleek white hull pointed east
      fillPolyInt(ctx, [
        [x, y + 2], [x + 13, y + 1], [x + 18, y + 3], [x + 14, y + 6], [x, y + 5]
      ], '#181310');
      fillPolyInt(ctx, [
        [x + 1, y + 3], [x + 13, y + 2], [x + 16, y + 3], [x + 13, y + 5], [x + 1, y + 4]
      ], '#f5f7fa');
      rect(ctx, x + 2, y + 4, 11, 1, trimCol); // hull stripe
      // Teak foredeck & tinted cabin windshield
      rect(ctx, x + 4, y + 2, 6, 2, '#d8c29a');
      rect(ctx, x + 7, y + 1, 4, 2, '#2d4b69');
      rect(ctx, x + 8, y + 1, 2, 1, '#8fd3f0');
      // Slender mast + furled sail
      rect(ctx, x + 6, y - 5, 1, 7, '#cfd8e3');
      rect(ctx, x + 7, y - 4, 3, 4, '#ffffff');
    } else {
      ctx.globalAlpha = 0.30;
      rect(ctx, x + 6, y + 2, 2, 14, '#102d52');
      ctx.globalAlpha = 1;
      outlinedBox(ctx, x, y + 2, 6, 13, '#f5f7fa', '#181310');
      fillPolyInt(ctx, [[x, y + 3], [x + 3, y - 1], [x + 6, y + 3]], '#181310');
      fillPolyInt(ctx, [[x + 1, y + 3], [x + 3, y], [x + 5, y + 3]], '#f5f7fa');
      rect(ctx, x + 1, y + 5, 4, 4, '#2d4b69');
      rect(ctx, x + 2, y + 6, 2, 2, '#8fd3f0');
      rect(ctx, x + 1, y + 11, 4, 2, trimCol);
    }
  }

  function renderPhase1CoastlineDetails(ctx) {
    // 0. 45-degree SE Cast Shadows below Southeast Cliff Village & Southern Harbor Seawall (V2)
    drawCastShadow45(ctx, 1142, 650, 136, 14, 0.34); // SE Cliff Village base shadow into turquoise surf
    drawCastShadow45(ctx, 504, 674, 214, 9, 0.28);   // Service Park seawall balustrade shadow onto Gulf
    drawCastShadow45(ctx, 250, 617, 224, 7, 0.26);   // Porto Pescatori quay shadow onto harbor water

    // 1. Western & Southern Offshore Reefs / Sea Stacks (zero overlap with Marina beach, Scala, Tropea, Castels)
    var reefs = [
      [20, 168, 1.2], [18, 286, 1.1], [24, 372, 1.2],
      [16, 444, 1.0], [22, 548, 1.2], [46, 668, 1.3],
      [166, 696, 1.2], [556, 698, 1.1], [684, 700, 1.2],
      [982, 694, 1.2], [1092, 688, 1.1], [1214, 694, 1.2]
    ];
    for (var rf = 0; rf < reefs.length; rf++) {
      drawSeaReefCluster(ctx, reefs[rf][0], reefs[rf][1], reefs[rf][2]);
    }

    // 2. Small Rocky Cove Headlands & Pocket Coves along Western Coast
    // North cove rock spur (between Polignano y:162 and Scala dei Turchi y:211)
    fillPolyInt(ctx, [[64, 186], [92, 182], [96, 198], [68, 196]], '#181310');
    fillPolyInt(ctx, [[66, 187], [91, 183], [94, 196], [69, 195]], '#a8987e');
    rect(ctx, 68, 186, 20, 3, '#c7b89e');
    rect(ctx, 62, 196, 24, 2, '#eff9fa'); // surf foam
    // Mid-south cove rock spur (north of Capri Blue Grotto y:422)
    fillPolyInt(ctx, [[54, 396], [82, 392], [84, 408], [58, 406]], '#181310');
    fillPolyInt(ctx, [[56, 397], [81, 393], [82, 406], [59, 405]], '#a8987e');
    rect(ctx, 58, 396, 18, 3, '#c7b89e');
    rect(ctx, 52, 406, 22, 2, '#eff9fa');

    // 3. Stone Breakwaters & Harbor Entrance Moles with Navigation Lanterns
    // Western Marina protective L-shaped stone breakwater (x: 42..58, y: 312..354)
    outlinedBox(ctx, 42, 312, 7, 42, '#9e907c', '#181310');
    outlinedBox(ctx, 42, 312, 18, 7, '#a8987e', '#181310');
    rect(ctx, 43, 313, 16, 2, '#dfd4be');
    rect(ctx, 43, 313, 2, 39, '#dfd4be');
    rect(ctx, 39, 314, 3, 40, '#eff9fa'); // breaking wave foam on seaward face
    // Breakwater tip lighthouse beacon
    outlinedBox(ctx, 56, 307, 5, 7, '#f5f0e4', '#181310');
    rect(ctx, 57, 308, 3, 2, '#d9382e');

    // Southern Porto Pescatori Outer Breakwater Moles (West & East enclosing harbor channel x: 328..416)
    outlinedBox(ctx, 244, 678, 84, 9, '#948673', '#181310');
    rect(ctx, 246, 679, 80, 2, '#d6c8b2');
    for (var bwx = 250; bwx < 324; bwx += 10) {
      rect(ctx, bwx, 681, 1, 5, '#594e40');
    }
    rect(ctx, 244, 687, 84, 2, '#eff9fa'); // surf on outer Gulf face
    outlinedBox(ctx, 323, 673, 5, 8, '#f5f0e4', '#181310');
    rect(ctx, 324, 674, 3, 2, '#e03c31'); // Port red lantern

    outlinedBox(ctx, 416, 678, 74, 9, '#948673', '#181310');
    rect(ctx, 418, 679, 70, 2, '#d6c8b2');
    for (var bwx2 = 422; bwx2 < 486; bwx2 += 10) {
      rect(ctx, bwx2, 681, 1, 5, '#594e40');
    }
    rect(ctx, 416, 687, 74, 2, '#eff9fa');
    outlinedBox(ctx, 416, 673, 5, 8, '#f5f0e4', '#181310');
    rect(ctx, 417, 674, 3, 2, '#2eb865'); // Starboard green lantern

    // Service Park Southern Stone Jetty Spur (x: 590..616, y: 674..690)
    outlinedBox(ctx, 594, 674, 14, 16, '#b5a48c', '#181310');
    rect(ctx, 596, 675, 10, 14, '#d8cab2');
    rect(ctx, 596, 678, 2, 2, '#3b322a'); // iron mooring bollards
    rect(ctx, 604, 678, 2, 2, '#3b322a');
    rect(ctx, 596, 685, 2, 2, '#3b322a');
    rect(ctx, 604, 685, 2, 2, '#3b322a');

    // 4. Navigation & Swimming-Zone Buoys
    var buoys = [
      [38, 198, '#f5c731'], [34, 344, '#e03c31'], [36, 408, '#f5c731'], [30, 520, '#2eb865'],
      [340, 684, '#e03c31'], [404, 684, '#2eb865'], [536, 688, '#f5c731'],
      [656, 686, '#f5c731'], [958, 682, '#e03c31'], [1062, 678, '#2eb865']
    ];
    for (var bi = 0; bi < buoys.length; bi++) {
      drawNavigationBuoy(ctx, buoys[bi][0], buoys[bi][1], buoys[bi][2]);
    }

    // 5. Moored Yachts & Traditional Gozzo Fishing Boats with Mooring Lines
    // Inside Porto Pescatori Harbor Basin (moored beside wooden piers at x: 282, 356, 428)
    drawGozzoBoat(ctx, 266, 632, '#d9483b', false);
    pixelLine(ctx, 272, 632, 282, 630, '#d8cab2', 1);
    drawGozzoBoat(ctx, 300, 638, '#2d7ec4', false);
    pixelLine(ctx, 300, 638, 295, 636, '#d8cab2', 1);
    drawGozzoBoat(ctx, 374, 630, '#e69d28', false);
    pixelLine(ctx, 374, 630, 369, 628, '#d8cab2', 1);
    drawGozzoBoat(ctx, 446, 634, '#2e9468', false);
    pixelLine(ctx, 446, 634, 441, 632, '#d8cab2', 1);

    // Sleek moored Mediterranean yachts in harbor, western coves & southern Gulf
    drawMooredYacht(ctx, 336, 630, false, '#1f5fa6');
    drawMooredYacht(ctx, 408, 632, false, '#c9382b');
    drawMooredYacht(ctx, 48, 290, true, '#1f5fa6');
    drawMooredYacht(ctx, 44, 364, true, '#2e8c68');
    drawMooredYacht(ctx, 46, 536, true, '#c9382b');
    drawMooredYacht(ctx, 548, 684, true, '#1f5fa6');
    drawMooredYacht(ctx, 624, 684, true, '#d49a2a');
    drawMooredYacht(ctx, 1018, 684, true, '#1f5fa6');
  }

  function renderSeaAndBiomeGrounds(ctx) {
    // 1. Southern Italian Sun-Baked Limestone, Terracotta-Sand & Olive-Maquis Base (y: 114..720)
    rect(ctx, 0, 114, 1280, 606, '#b5a387');
    ditherBand(ctx, 0, 114, 1280, 14, '#7d735c', '#b5a387', 2);
    // Subtle sun-warmed Mediterranean soil & olive-scrub mottling across base terrain
    ditherBand(ctx, 120, 128, 1150, 520, '#b5a387', '#a8987e', 1);

    // Regional ground tinting for each of the 10+ Mediterranean biomes (Southern Italy Palette)
    // Campania golden terracotta-sand & olive agricultural hills (x: 235..515, y: 116..325)
    fillPolyInt(ctx, [
      [235, 116], [515, 116], [500, 290], [430, 330], [250, 315], [225, 200]
    ], '#b89f74');
    ditherBand(ctx, 250, 122, 245, 165, '#b89f74', '#7e9450', 1);
    fillPolyInt(ctx, [
      [262, 134], [408, 134], [398, 224], [258, 214]
    ], '#667d42');
    ditherBand(ctx, 266, 138, 132, 78, '#667d42', '#7e9450', 2);

    // Roman Via Antica sun-bleached travertine & limestone plateau (x: 515..820, y: 116..265)
    fillPolyInt(ctx, [
      [515, 116], [825, 116], [815, 265], [505, 265]
    ], '#bfb096');
    ditherBand(ctx, 540, 124, 270, 130, '#bfb096', '#c7b89e', 1);

    // Monte Faito limestone mountain & maquis-pine ridge (x: 805..1280, y: 115..352)
    fillPolyInt(ctx, [
      [805, 115], [1280, 115], [1280, 352], [995, 352], [825, 290]
    ], '#8f846b');
    ditherBand(ctx, 825, 120, 450, 220, '#8f846b', '#667d42', 1);

    // Centro Storico warm basalt, terracotta & tufa urban district (x: 445..795, y: 255..448)
    fillPolyInt(ctx, [
      [450, 258], [790, 258], [795, 442], [442, 438]
    ], '#a38d76');
    ditherBand(ctx, 458, 264, 328, 168, '#a38d76', '#b89f84', 1);

    // Via Toledo, Archaeological Gardens & Piazza del Plebiscito warm travertine terrace (x: 500..800, y: 438..532)
    rect(ctx, 500, 438, 300, 94, '#b8a586');
    ditherBand(ctx, 512, 446, 276, 78, '#b8a586', '#7e9450', 1);

    // Eastern Mediterranean Olive-Maquis Valley & Terraced Limestone Hillsides (x: 985..1280, y: 340..578)
    fillPolyInt(ctx, [
      [992, 340], [1280, 340], [1280, 578], [1140, 578], [988, 540], [985, 410]
    ], '#667d42');
    ditherBand(ctx, 995, 344, 282, 224, '#667d42', '#7e9450', 1);
    // Sunlit terraced olive-meadow bands with crisp limestone dry-stone retaining walls
    var ecoTerraces = [
      [1002, 348, 175, 48, '#748c4a', '#8aa15a'],
      [1060, 424, 210, 54, '#667d42', '#7e9450'],
      [1002, 496, 165, 48, '#788f4c', '#91a65e']
    ];
    for (var et = 0; et < ecoTerraces.length; et++) {
      var ex = ecoTerraces[et][0], ey = ecoTerraces[et][1], ew = ecoTerraces[et][2], eh = ecoTerraces[et][3];
      rect(ctx, ex, ey, ew, eh, ecoTerraces[et][4]);
      ditherBand(ctx, ex + 4, ey + 4, ew - 8, eh - 8, ecoTerraces[et][4], ecoTerraces[et][5], 1);
      // Natural stone retaining wall along south edge of terrace with 45-degree cast shadow
      for (var wx = ex; wx < ex + ew; wx += 8) {
        rect(ctx, wx, ey + eh - 3, 7, 3, '#c7b89e');
        rect(ctx, wx, ey + eh - 3, 7, 1, '#e3d7c1');
        rect(ctx, wx + 2, ey + eh, 6, 2, '#3d4d2a');
      }
    }

    // Sassi di Matera & Eastern Hillside sun-bleached tufa slopes (x: 792..1005, y: 300..538)
    fillPolyInt(ctx, [
      [792, 300], [1002, 342], [995, 538], [790, 538]
    ], '#bfa988');
    ditherBand(ctx, 800, 340, 195, 190, '#bfa988', '#c7b89e', 1);

    // Southern Magna Graecia & Sicilian Heritage Terracotta-Sand & Olive Foothills (x: 225..505, y: 320..522)
    fillPolyInt(ctx, [
      [225, 320], [455, 320], [505, 445], [505, 522], [225, 522]
    ], '#b39b74');
    ditherBand(ctx, 232, 328, 250, 184, '#b39b74', '#7e9450', 1);

    // 1B. Multi-Tier Elevation, Stratified Limestone Cliffs & Terraced Retaining Walls
    renderPhase1TerrainElevationAndCliffs(ctx);

    // =====================================================================
    // 2. Deep Cobalt-to-Turquoise Tyrrhenian Sea, Coves, Harbor & Surf Waves
    // =====================================================================
    // Western Tyrrhenian Sea 5-band bathymetric depth gradient (x: 0..124, y: 114..720)
    rect(ctx, 0, 114, 42, 606, '#123b68');
    ditherBand(ctx, 34, 114, 16, 606, '#123b68', '#1a4f82', 2);
    rect(ctx, 48, 114, 34, 606, '#1a4f82');
    ditherBand(ctx, 74, 114, 18, 606, '#1a4f82', '#2470a3', 2);
    rect(ctx, 90, 114, 22, 606, '#3296b5');
    rect(ctx, 110, 114, 12, 560, '#5ec9cf');

    // Irregular rocky Amalfi & National Park western coastline (y: 116..664)
    for (var cy = 116; cy < 664; cy += 4) {
      var coastX = 114;
      if (cy < 170) coastX = 126 - ((cy - 116) >> 2);
      else if (cy < 290) coastX = 112 + ((hash2i(13, cy) % 10) - 4);
      else if (cy < 362) coastX = 104 + ((hash2i(29, cy) % 8)); // Fiordo cove inlet
      else if (cy < 452) coastX = 112 + ((hash2i(41, cy) % 9) - 4);
      else if (cy < 512) coastX = 96  + ((hash2i(53, cy) % 7)); // Tropea bay
      else if (cy < 585) coastX = 88  + ((hash2i(67, cy) % 8)); // Sea arch & Parco cape
      else {
        // Smooth sea fill below southwest sandy headland (rounded beach drawn cleanly in Marina pass)
        rect(ctx, 0, cy, 48, 4, '#123b68');
        rect(ctx, 48, cy, 184, 4, '#1a4f82');
        continue;
      }

      rect(ctx, 0, cy, Math.max(0, coastX - 42), 4, '#123b68');
      rect(ctx, Math.max(0, coastX - 42), cy, 22, 4, '#1a4f82');
      rect(ctx, Math.max(0, coastX - 20), cy, 11, 4, '#277ba8');
      rect(ctx, Math.max(0, coastX - 9),  cy, 7,  4, '#58c6ce');
      rect(ctx, Math.max(0, coastX - 2),  cy, 2,  4, '#eff9fa'); // White surf foam
      rect(ctx, coastX, cy, 2, 4, '#181310');
    }

    // Fiordo Cove Golden Sandy Beach (x: 102..134, y: 322..354)
    fillPolyInt(ctx, [
      [102, 324], [132, 320], [136, 354], [102, 352]
    ], '#ebd09a');
    ditherBand(ctx, 102, 324, 10, 28, '#66d1d6', '#ebd09a', 2);
    rect(ctx, 101, 324, 2, 28, '#ffffff');
    drawParasol(ctx, 118, 330, '#e04838', '#ffffff');
    drawParasol(ctx, 121, 344, '#2d7ec4', '#ffe46b');

    // Coastal National Park Maquis Headland (inland maquis stopping smoothly before SW sandy beach)
    fillPolyInt(ctx, [
      [90, 450], [228, 450], [231, 616], [198, 628], [156, 630], [116, 618], [94, 588]
    ], '#667d42');
    ditherBand(ctx, 96, 456, 124, 152, '#667d42', '#7e9450', 1);
    // Sunlit limestone rock outcrops on the coastal headland
    drawStratifiedCliffBand(ctx, 106, 454, 114, 7, {
      topCol: '#dfd4be', lightCol: '#c7b89e', midCol: '#a8987e',
      darkCol: '#7a6b57', deepCol: '#4f4437', shadowH: 10, shadowA: 0.28
    });

    // Porto Pescatori Sheltered Fishing Harbor Basin (x: 230..498, y: 615..720)
    rect(ctx, 230, 616, 268, 104, '#184e7d');
    ditherBand(ctx, 234, 630, 260, 22, '#184e7d', '#246c9e', 2);
    rect(ctx, 234, 616, 260, 14, '#2f8db0');
    rect(ctx, 234, 616, 260, 4, '#62ccd4');
    rect(ctx, 230, 615, 268, 2, '#181310');

    // Autostrada A3 Turquoise Surf Zone under Seafront Viaduct (x: 785..1280, y: 636..720)
    rect(ctx, 785, 636, 495, 84, '#1f6496');
    ditherBand(ctx, 785, 646, 495, 16, '#2a85b0', '#1f6496', 2);
    rect(ctx, 785, 636, 495, 10, '#4ec0cc');
    ditherBand(ctx, 785, 634, 495, 4, '#c7b89e', '#eff9fa', 2);

    // Southern Open Gulf of Naples Deep Cobalt Sea Band (smooth clean gradient, zero dot-grid clutter)
    rect(ctx, 0, 674, 1280, 46, '#123b68');
    rect(ctx, 0, 674, 1280, 7, '#1a5285');
    rect(ctx, 0, 696, 1280, 24, '#0f3259');

    // Sparse, occasional sunlit sea glints (very rare & natural — no repeating dash grid)
    for (var wy = 160; wy < 708; wy += 52) {
      for (var wx = 34; wx < 1250; wx += 155) {
        if ((hash2i(wx, wy) % 3) !== 0) continue;
        var jx = wx + (hash2i(wx, wy) % 28);
        var inWestSea = (jx < 64 && wy > 140);
        var inSouthSea = (wy > 684);
        if (inWestSea || inSouthSea) {
          rect(ctx, jx, wy, 5, 1, '#3b88b5');
          rect(ctx, jx + 2, wy, 1, 1, '#cfeef7');
        }
      }
    }

    // =====================================================================
    // 3. Paved Plazas, Service Park Tarmac/Tiles, Promenades & Walkways
    // =====================================================================
    // Racing Service Park North Team Paddock Asphalt (x: 512..778, y: 528..578)
    outlinedBox(ctx, 512, 528, 266, 50, '#464b57', '#181310');
    for (var bay = 0; bay < 5; bay++) {
      var bayX = 520 + bay * 51;
      rect(ctx, bayX, 532, 46, 42, '#525866');
      rect(ctx, bayX, 532, 1, 42, '#e8d458');
      rect(ctx, bayX + 45, 532, 1, 42, '#e8d458');
    }

    // Racing Service Park Waterfront Promenade & Championship Piazza (x: 506..782, y: 606..672)
    outlinedBox(ctx, 506, 606, 276, 66, '#d8c9b2', '#181310');
    // Isometric / checkerboard Mediterranean travertine paving pattern
    for (var ty = 608; ty < 668; ty += 6) {
      for (var tx = 508; tx < 780; tx += 8) {
        var checker = (((tx >> 3) + (ty / 6 | 0)) & 1);
        rect(ctx, tx, ty, 7, 5, checker ? '#e6dac5' : '#c9b89e');
        rect(ctx, tx + 7, ty, 1, 6, '#9e8e78');
      }
      rect(ctx, 508, ty + 5, 272, 1, '#9e8e78');
    }
    // Decorative compass medallion inlaid in front of Championship Podium (around spawn 640,632)
    pixelCircle(ctx, 645, 636, 13, '#b59e82', '#7a6853');
    pixelCircle(ctx, 645, 636, 9,  '#ebe1cf', '#8c4330');
    rect(ctx, 645, 626, 1, 21, '#8c4330');
    rect(ctx, 635, 636, 21, 1, '#8c4330');
    // Southern Harbor Seawall Balustrade along y: 668..674
    outlinedBox(ctx, 504, 668, 280, 6, '#b5a38c', '#181310');
    for (var balX = 508; balX < 780; balX += 6) {
      rect(ctx, balX, 669, 3, 3, '#dfd3c0');
      rect(ctx, balX + 3, 670, 2, 2, '#5c5044');
    }

    // Porto Pescatori Stone Quayside, Breakwaters & Wooden Fishing Piers (x: 232..506)
    // West & East stone breakwaters enclosing the harbor
    outlinedBox(ctx, 232, 596, 20, 72, '#7d7368', '#181310');
    outlinedBox(ctx, 474, 616, 18, 52, '#7d7368', '#181310');
    for (var my = 600; my < 666; my += 6) {
      rect(ctx, 234, my, 16, 1, '#574e45');
      if (my > 618) rect(ctx, 476, my, 14, 1, '#574e45');
    }
    // Harbor Quay Promenade (x: 250..508, y: 586..618)
    outlinedBox(ctx, 250, 586, 258, 32, '#bfb19e', '#181310');
    for (var qx = 254; qx < 504; qx += 8) {
      rect(ctx, qx, 588, 7, 28, (qx & 8) ? '#c9bca8' : '#b3a490');
      rect(ctx, qx, 615, 8, 2, '#756859');
    }
    // 3 Wooden fishing piers jutting south into harbor water
    var piers = [282, 356, 428];
    for (var pi = 0; pi < piers.length; pi++) {
      var px = piers[pi];
      outlinedBox(ctx, px, 617, 14, 34, '#7d5434', '#181310');
      for (var ply = 619; ply < 649; ply += 3) {
        rect(ctx, px + 1, ply, 12, 1, '#9c6c44');
        rect(ctx, px + 1, ply + 2, 12, 1, '#4f331e');
      }
    }

    // Autostrada A3 Seaside Palm Promenade (x: 782..1125, y: 546..576)
    outlinedBox(ctx, 782, 546, 284, 30, '#d9bfa3', '#181310');
    for (var apx = 786; apx < 1120; apx += 10) {
      rect(ctx, apx, 548, 9, 26, (apx % 20 === 0) ? '#e3cbb2' : '#cfa888');
    }

    // Centro Storico Paved Piazza del Duomo (x: 575..705, y: 315..395)
    outlinedBox(ctx, 575, 315, 130, 80, '#786e65', '#181310');
    for (var py2 = 338; py2 < 393; py2 += 6) {
      for (var px2 = 578; px2 < 702; px2 += 8) {
        rect(ctx, px2, py2, 7, 5, ((px2 + py2) & 8) ? '#8a7f74' : '#6e645b');
      }
    }
    // White travertine geometric star inlay bands inside Piazza del Duomo
    rect(ctx, 578, 344, 124, 1, '#cfc3b2');
    rect(ctx, 578, 388, 124, 1, '#cfc3b2');
    rect(ctx, 639, 340, 2, 50, '#cfc3b2');

    // Via Toledo Stepped Heritage Walkway & Plebiscito Belvedere Terrace
    outlinedBox(ctx, 623, 392, 26, 158, '#b8aa96', '#181310');
    for (var vty = 396; vty < 548; vty += 6) {
      rect(ctx, 625, vty, 22, 1, '#dfd3c0');
      rect(ctx, 625, vty + 4, 22, 1, '#857766');
    }
    outlinedBox(ctx, 615, 492, 136, 24, '#cfc1ac', '#181310');
    for (var btx = 618; btx < 748; btx += 8) {
      rect(ctx, btx, 494, 7, 20, (btx & 8) ? '#dfd2be' : '#c2b39d');
    }

    // Mountain 3-Tier Ravine Waterfall (x: 992..1018, y: 118..198) BEFORE timber bridge & road!
    // Carved dark wet gorge walls
    fillPolyInt(ctx, [
      [988, 118], [1022, 118], [1026, 200], [984, 200]
    ], '#3a3836');
    // 3 cascading foaming waterfall tiers + plunge pools
    var tiers = [
      [996, 118, 18, 22],
      [995, 144, 20, 24],
      [994, 172, 22, 22]
    ];
    for (var wf = 0; wf < tiers.length; wf++) {
      var wx0 = tiers[wf][0], wy0 = tiers[wf][1], ww = tiers[wf][2], wh = tiers[wf][3];
      rect(ctx, wx0 - 1, wy0, ww + 2, wh, '#181310');
      rect(ctx, wx0, wy0, ww, wh, '#369bb8');
      for (var fs = 2; fs < ww - 2; fs += 4) {
        rect(ctx, wx0 + fs, wy0, 2, wh, (fs & 4) ? '#effafa' : '#7fdbe6');
      }
      // Turquoise plunge basin lip between tiers
      pixelCircle(ctx, wx0 + (ww >> 1), wy0 + wh, (ww >> 1) + 2, '#4cc4cf', '#181310');
      rect(ctx, wx0 + 2, wy0 + wh - 2, ww - 4, 3, '#ffffff');
    }
  }

  // =========================================================================
  // PASS 1C: Catmull-Rom Closed-Loop 63-Point RALLY_TRACK & Trackside Furniture
  // =========================================================================

  function renderRallyTrack(ctx, track, samples) {
    var n = samples.length;
    var i, s0, s1;

    // 1. Autostrada A3 Concrete Viaduct Piers & Arches — dynamically bonded to exact road spline Y!
    function getViaductRoadY(qx) {
      var bestY = 622;
      var bestD = 9999;
      for (var si = 0; si < n; si++) {
        var sp = samples[si];
        if (sp.y > 572 && sp.x >= 770 && sp.x <= 1200) {
          var d = Math.abs(sp.x - qx);
          if (d < bestD) {
            bestD = d;
            bestY = sp.y;
          }
        }
      }
      return Math.round(bestY);
    }

    for (var vx = 804; vx <= 1066; vx += 26) {
      var roadY = getViaductRoadY(vx + 4);
      var pierTop = roadY + 1; // Tucked directly into road deck underside (zero gap!)
      var pierBot = 665;
      var pierH = Math.max(18, pierBot - pierTop);
      // Concrete pier column standing solidly in surf + white foam ring
      rect(ctx, vx - 1, pierTop, 10, pierH, '#181310');
      rect(ctx, vx, pierTop + 1, 8, pierH - 2, '#9aa1ab');
      rect(ctx, vx + 1, pierTop + 1, 3, pierH - 2, '#c5ccd4');
      // Concrete pier cap collar gripping road underside
      rect(ctx, vx - 2, pierTop + 4, 12, 3, '#6e7682');
      rect(ctx, vx - 3, pierBot - 2, 14, 2, '#eff9fa');
      // Shadowed viaduct girder span cleanly connecting consecutive piers along road curve
      if (vx + 26 <= 1066) {
        var nextRoadY = getViaductRoadY(vx + 30);
        var spanTop = Math.min(roadY, nextRoadY) + 4;
        var spanH = Math.max(6, Math.abs(nextRoadY - roadY) + 7);
        rect(ctx, vx + 8, spanTop, 18, spanH, '#58606b');
        rect(ctx, vx + 10, spanTop + spanH - 3, 14, 3, '#246c9e');
      }
    }

    // Fiordo Stone Arch Bridge substructure over cove gorge at (140, 338)
    outlinedBox(ctx, 126, 320, 26, 36, '#8f8272', '#181310');
    pixelCircle(ctx, 134, 338, 8, '#389eb8', '#181310');
    rect(ctx, 126, 338, 10, 12, '#58c4cc');

    // Phase 1B Pre-Pass: Limestone rock outcrops & cliff retaining embankments
    renderPhase1RoadTerrainPrePass(ctx, samples);

    // 2. Pass A — Outer #181310 1px dark outline & roadbed embankment (+2px)
    for (i = 0; i < n; i++) {
      s0 = samples[i];
      s1 = samples[(i + 1) % n];
      var ow0 = s0.hw + 2;
      var ow1 = s1.hw + 2;
      fillPolyInt(ctx, [
        [s0.x + s0.nx * ow0, s0.y + s0.ny * ow0],
        [s1.x + s1.nx * ow1, s1.y + s1.ny * ow1],
        [s1.x - s1.nx * ow1, s1.y - s1.ny * ow1],
        [s0.x - s0.nx * ow0, s0.y - s0.ny * ow0]
      ], '#181310');
    }

    // 3. Pass B — Shoulder / Kerb trim (+1px inside outline)
    for (i = 0; i < n; i++) {
      s0 = samples[i];
      s1 = samples[(i + 1) % n];
      var kw0 = s0.hw + 1;
      var kw1 = s1.hw + 1;
      var shoulderCol = '#6e655c';
      if (s0.surface === 'tarmac') {
        if (Math.abs(s0.curv) > 1.15) {
          shoulderCol = ((i >> 1) & 1) ? '#d93628' : '#f5f0e6'; // FIA Red/White Apex Kerbs!
        } else {
          shoulderCol = '#b8bec7';
        }
      } else if (s0.surface === 'cobble') {
        shoulderCol = '#9e9284';
      } else if (s0.surface === 'dirt') {
        shoulderCol = '#7d4427';
      } else if (s0.surface === 'gravel') {
        shoulderCol = '#7d7263';
      } else if (s0.surface === 'mud') {
        shoulderCol = '#36271d';
      } else if (s0.surface === 'wood_bridge') {
        shoulderCol = '#54351d';
      } else if (s0.surface === 'tunnel') {
        shoulderCol = '#4a4852';
      }
      fillPolyInt(ctx, [
        [s0.x + s0.nx * kw0, s0.y + s0.ny * kw0],
        [s1.x + s1.nx * kw1, s1.y + s1.ny * kw1],
        [s1.x - s1.nx * kw1, s1.y - s1.ny * kw1],
        [s0.x - s0.nx * kw0, s0.y - s0.ny * kw0]
      ], shoulderCol);
    }

    // 4. Pass C — Primary road surface body
    var surfBase = {
      tarmac:      '#383d47',
      cobble:      '#635952',
      gravel:      '#a69884',
      dirt:        '#a6603c',
      mud:         '#4d3a2c',
      wood_bridge: '#875a36',
      tunnel:      '#25242b'
    };
    for (i = 0; i < n; i++) {
      s0 = samples[i];
      s1 = samples[(i + 1) % n];
      var w0 = Math.max(4, s0.hw - 1);
      var w1 = Math.max(4, s1.hw - 1);
      fillPolyInt(ctx, [
        [s0.x + s0.nx * w0, s0.y + s0.ny * w0],
        [s1.x + s1.nx * w1, s1.y + s1.ny * w1],
        [s1.x - s1.nx * w1, s1.y - s1.ny * w1],
        [s0.x - s0.nx * w0, s0.y - s0.ny * w0]
      ], surfBase[s0.surface] || '#464b57');
    }

    // 5. Pass D — Rich surface-specific 16-bit pixel textures, ruts, pavers, planks & lane markings
    for (i = 0; i < n; i++) {
      var s = samples[i];
      var cx = s.x | 0, cy = s.y | 0;
      var surf = s.surface;

      if (surf === 'tarmac') {
        // Subtle asphalt grain + dashed white center line
        if ((i % 3) === 0) {
          var off = ((hash2i(i, 19) % 11) - 5);
          rect(ctx, (s.x + s.nx * off) | 0, (s.y + s.ny * off) | 0, 1, 1, '#484e5c');
        }
        if ((i % 8) < 4) {
          var sNext = samples[(i + 1) % n];
          pixelLine(ctx, cx, cy, sNext.x | 0, sNext.y | 0, '#e8e4da', 1);
        }
      } else if (surf === 'cobble') {
        // Staggered Old Town sanpietrini cobblestone pavers
        for (var cb = -s.hw + 3; cb <= s.hw - 3; cb += 3) {
          var px = (s.x + s.nx * cb) | 0;
          var py = (s.y + s.ny * cb) | 0;
          var h = hash2i(px >> 1, py >> 1) & 3;
          var cCol = h === 0 ? '#7a6f66' : (h === 1 ? '#524943' : (h === 2 ? '#8a7e73' : '#635952'));
          rect(ctx, px, py, 2, 1, cCol);
        }
      } else if (surf === 'gravel') {
        // Grey-tan crushed limestone aggregate speckle + lighter racing groove
        for (var gv = -s.hw + 2; gv <= s.hw - 2; gv += 4) {
          var gx = (s.x + s.nx * gv) | 0;
          var gy = (s.y + s.ny * gv) | 0;
          rect(ctx, gx, gy, 1, 1, ((gv + i) & 1) ? '#c4b6a0' : '#857867');
        }
        if ((i & 1) === 0) {
          rect(ctx, (s.x + s.nx * 3) | 0, (s.y + s.ny * 3) | 0, 2, 1, '#bfb19b');
          rect(ctx, (s.x - s.nx * 4) | 0, (s.y - s.ny * 4) | 0, 2, 1, '#bfb19b');
        }
      } else if (surf === 'dirt') {
        // Warm sienna clay with parallel darker dual tire ruts
        var sN = samples[(i + 1) % n];
        pixelLine(ctx,
          (s.x + s.nx * 4) | 0, (s.y + s.ny * 4) | 0,
          (sN.x + sN.nx * 4) | 0, (sN.y + sN.ny * 4) | 0, '#7d4326', 2);
        pixelLine(ctx,
          (s.x - s.nx * 4) | 0, (s.y - s.ny * 4) | 0,
          (sN.x - sN.nx * 4) | 0, (sN.y - sN.ny * 4) | 0, '#7d4326', 2);
        if ((i % 3) === 0) {
          rect(ctx, cx, cy, 2, 1, '#c4794f');
        }
      } else if (surf === 'mud') {
        // Deep mud ruts + sky-reflecting water puddles
        rect(ctx, (s.x + s.nx * 3) | 0, (s.y + s.ny * 3) | 0, 2, 2, '#332419');
        if ((i % 7) === 2) {
          var pudOff = ((i % 2) ? 3 : -3);
          pixelCircle(ctx, (s.x + s.nx * pudOff) | 0, (s.y + s.ny * pudOff) | 0, 4, '#4e8cb5', '#2e2118');
          rect(ctx, ((s.x + s.nx * pudOff) | 0) - 1, ((s.y + s.ny * pudOff) | 0) - 1, 3, 1, '#9ad0eb');
        }
      } else if (surf === 'wood_bridge') {
        // Timber cross-planks + dark plank seams + heavy log side rails over waterfall
        if ((i % 2) === 0) {
          pixelLine(ctx,
            (s.x + s.nx * (s.hw - 1)) | 0, (s.y + s.ny * (s.hw - 1)) | 0,
            (s.x - s.nx * (s.hw - 1)) | 0, (s.y - s.ny * (s.hw - 1)) | 0,
            (i % 4 === 0) ? '#181310' : '#a67449', 1);
        }
        rect(ctx, (s.x + s.nx * s.hw) | 0, (s.y + s.ny * s.hw) | 0, 2, 2, '#4a2e18');
        rect(ctx, (s.x - s.nx * s.hw) | 0, (s.y - s.ny * s.hw) | 0, 2, 2, '#4a2e18');
      } else if (surf === 'tunnel') {
        // Recessed tunnel guide strips & warm amber wall lamps
        if ((i % 6) === 0) {
          rect(ctx, (s.x + s.nx * (s.hw - 3)) | 0, (s.y + s.ny * (s.hw - 3)) | 0, 2, 2, '#ffb84d');
          rect(ctx, (s.x - s.nx * (s.hw - 3)) | 0, (s.y - s.ny * (s.hw - 3)) | 0, 2, 2, '#ffb84d');
        }
      }
    }

    // 6. Special Track Markings: Pedestrian Paddock Crosswalk, Start Line, Finish Checkers & Jump Ramp!
    // FIA Paddock Pedestrian Zebra Crosswalk at x: 620..632 across y: 576..608
    for (var zy = 578; zy <= 604; zy += 4) {
      rect(ctx, 620, zy, 12, 2, '#ebe5d8');
    }
    // START grid line at (605, 592)
    rect(ctx, 603, 576, 4, 32, '#181310');
    rect(ctx, 604, 577, 2, 30, '#f7f3eb');
    // FLYING FINISH checkered tarmac strip at (530, 592)
    rect(ctx, 527, 576, 6, 32, '#181310');
    for (var fy = 577; fy < 607; fy += 3) {
      rect(ctx, 528, fy, 2, 3, ((fy / 3 | 0) & 1) ? '#ffffff' : '#181310');
      rect(ctx, 530, fy, 2, 3, ((fy / 3 | 0) & 1) ? '#181310' : '#ffffff');
    }

    // Monte Faito Big Crest Jump Ramp & FIA Yellow/Black Chevron Boards at (918, 161)
    for (var jb = 0; jb < 3; jb++) {
      var jbx = 908 + jb * 12;
      outlinedBox(ctx, jbx, 139, 7, 5, '#f5c731', '#181310');
      rect(ctx, jbx + 2, 140, 2, 3, '#181310');
      outlinedBox(ctx, jbx, 177, 7, 5, '#f5c731', '#181310');
      rect(ctx, jbx + 2, 178, 2, 3, '#181310');
    }
    // Timber/earth crest lip across road at x: 917..920
    rect(ctx, 917, 148, 3, 26, '#c9ab82');
    rect(ctx, 916, 148, 1, 26, '#705e46');

    // 7. Trackside Safety Furniture: Stone Cliff Parapets, Rockfall Mesh & FIA Orange Safety Nets
    // Costiera Amalfitana Crenellated Stone Cliff Parapets along seaward outer edge
    for (i = 0; i < n; i += 4) {
      s0 = samples[i];
      if (s0.x < 185 && s0.y > 168 && s0.y < 448 && s0.surface !== 'tunnel') {
        var px0 = (s0.x - (s0.hw + 3)) | 0;
        var py0 = s0.y | 0;
        outlinedBox(ctx, px0 - 2, py0 - 2, 4, 5, '#d6c8b2', '#181310');
      }
      // Autostrada A3 Steel Motorway Guardrails
      if (s0.x > 788 && s0.x < 1185 && s0.y > 588) {
        var gx0 = (s0.x + s0.nx * (s0.hw + 2)) | 0;
        var gy0 = (s0.y + s0.ny * (s0.hw + 2)) | 0;
        rect(ctx, gx0, gy0, 3, 2, '#c8d0db');
        rect(ctx, gx0, gy0 + 2, 1, 2, '#181310');
      }
    }

    // Wire Rockfall Mesh pinned to Cava Rossa / Monte Faito rock cut (x: 1135..1185, y: 292..302 & x: 1055..1095, y: 126..134)
    var meshes = [[1138, 286, 42, 10], [1052, 125, 38, 9]];
    for (var rm = 0; rm < meshes.length; rm++) {
      var mx = meshes[rm][0], my = meshes[rm][1], mw = meshes[rm][2], mh = meshes[rm][3];
      outlinedBox(ctx, mx, my, mw, mh, '#7a7267', '#181310');
      for (var mdx = mx + 2; mdx < mx + mw - 2; mdx += 4) {
        rect(ctx, mdx, my + 2, 1, mh - 4, '#afb8c2');
        rect(ctx, mdx + 2, my + 3, 1, mh - 5, '#545b63');
      }
    }

    // FIA Bright Orange Spectator & Hairpin Safety Netting at key hairpins & crowd zones
    var netSpans = [
      [518, 608, 92,  true],  // Service Park West barrier
      [638, 608, 134, true],  // Service Park East barrier
      [1018,466, 20,  false], // Red Tuff Terrace hairpin
      [1210,392, 18,  false], // Excavator Bench hairpin
      [464, 354, 18,  false], // Vicolo Bucato hairpin
      [486, 146, 22,  true],  // Cantina Winery hairpin
      [148, 164, 22,  true],  // Positano Belvedere hairpin
      [590, 392, 32,  true],  // Duomo Piazza crowd barrier W
      [652, 392, 42,  true]   // Duomo Piazza crowd barrier E
    ];
    for (var ns = 0; ns < netSpans.length; ns++) {
      var nx0 = netSpans[ns][0], ny0 = netSpans[ns][1], nLen = netSpans[ns][2], horiz = netSpans[ns][3];
      if (horiz) {
        rect(ctx, nx0, ny0, nLen, 3, '#181310');
        for (var ox = 0; ox < nLen; ox += 4) {
          rect(ctx, nx0 + ox, ny0 + 1, 3, 1, '#ff6e1a');
          rect(ctx, nx0 + ox + 3, ny0, 1, 3, '#181310');
        }
      } else {
        rect(ctx, nx0, ny0, 3, nLen, '#181310');
        for (var oy = 0; oy < nLen; oy += 4) {
          rect(ctx, nx0 + 1, ny0 + oy, 1, 3, '#ff6e1a');
          rect(ctx, nx0, ny0 + oy + 3, 3, 1, '#181310');
        }
      }
    }

    // Phase 1B Post-Pass: Crenellated stone cliff parapets & mountain hairpin guardstones
    renderPhase1RoadTerrainPostPass(ctx, samples);
  }

  // =========================================================================
  // PASS 2A: All 13 Researched Southern Italian Tourist Landmark Pixel Models
  // =========================================================================

  function renderThirteenMonuments(ctx) {
    // 1. CASTEL NUOVO / MASCHIO ANGIOINO [453, 534, 46, 38]
    (function () {
      var x = 453, y = 534;
      rect(ctx, x + 2, y + 4, 44, 32, '#241e1a'); // Moat/shadow plinth
      outlinedBox(ctx, x + 4, y + 10, 38, 20, '#454852', '#181310'); // Curtain rampart
      // White Carrara marble double-tier Renaissance Triumphal Arch of Alfonso (between left towers)
      outlinedBox(ctx, x + 13, y + 9, 12, 21, '#f0ebe1', '#181310');
      rect(ctx, x + 15, y + 12, 8, 1, '#b8ada0');
      rect(ctx, x + 15, y + 18, 8, 1, '#b8ada0');
      rect(ctx, x + 17, y + 14, 4, 4, '#2b2d36'); // Upper triumphal arch niche
      rect(ctx, x + 16, y + 21, 6, 8, '#181310'); // Lower portal gate
      rect(ctx, x + 17, y + 22, 4, 7, '#3b2b20');
      fillPolyInt(ctx, [[x + 13, y + 9], [x + 19, y + 5], [x + 25, y + 9]], '#f5f1e8');
      strokePolyInt(ctx, [[x + 13, y + 9], [x + 19, y + 5], [x + 25, y + 9]], '#181310', true);
      // 5 Dark piperno cylindrical crenellated towers
      var towers = [x + 3, x + 24, x + 35, x + 9, x + 30];
      for (var t = 0; t < 5; t++) {
        var tx = towers[t], ty = t >= 3 ? y + 4 : y + 7, th = t >= 3 ? 16 : 24;
        outlinedBox(ctx, tx, ty, 9, th, '#3c3f47', '#181310');
        rect(ctx, tx + 1, ty + 1, 3, th - 2, '#595d69'); // Cylindrical highlight
        rect(ctx, tx + 6, ty + 1, 2, th - 2, '#282a30'); // Cylindrical shade
        // Crenellations & machicolation corbels
        rect(ctx, tx - 1, ty, 11, 3, '#181310');
        for (var cr = 0; cr < 10; cr += 3) {
          rect(ctx, tx + cr, ty + 1, 2, 2, '#595d69');
        }
      }
    })();

    // 2. PIAZZA DEL PLEBISCITO [705, 454, 68, 36]
    (function () {
      var x = 705, y = 454;
      // Paved radial fan piazza apron
      outlinedBox(ctx, x + 2, y + 12, 64, 17, '#c7b8a3', '#181310');
      for (var rx = x + 8; rx < x + 62; rx += 9) {
        pixelLine(ctx, x + 34, y + 13, rx, y + 27, '#ded2c1', 1);
      }
      // Basilica of San Francesco di Paola Pantheon drum, central dome & twin side cupolas
      pixelCircle(ctx, x + 21, y + 10, 4, '#8b9c96', '#181310');
      pixelCircle(ctx, x + 47, y + 10, 4, '#8b9c96', '#181310');
      outlinedBox(ctx, x + 26, y + 6, 16, 8, '#dfd4c3', '#181310');
      pixelCircle(ctx, x + 34, y + 6, 7, '#788f87', '#181310');
      rect(ctx, x + 33, y - 2, 2, 3, '#f0c85b'); // Lantern finial
      // Semicircular Neoclassical Doric colonnade hemicycle
      for (var ang = 0; ang <= 16; ang++) {
        var t = (ang / 16) * Math.PI;
        var hx = (x + 34 - Math.cos(t) * 28) | 0;
        var hy = (y + 22 - Math.sin(t) * 9) | 0;
        rect(ctx, hx - 1, hy - 4, 3, 6, '#181310');
        rect(ctx, hx, hy - 3, 1, 5, '#ede4d5');
      }
      // Central Neoclassical triangular temple portico
      outlinedBox(ctx, x + 28, y + 10, 12, 8, '#f0e7d8', '#181310');
      fillPolyInt(ctx, [[x + 27, y + 10], [x + 34, y + 6], [x + 41, y + 10]], '#ebe0cf');
      strokePolyInt(ctx, [[x + 27, y + 10], [x + 34, y + 6], [x + 41, y + 10]], '#181310', true);
      // Twin bronze equestrian statues
      outlinedBox(ctx, x + 24, y + 21, 4, 5, '#cfc3b0', '#181310');
      rect(ctx, x + 25, y + 19, 2, 3, '#3d594c');
      outlinedBox(ctx, x + 40, y + 21, 4, 5, '#cfc3b0', '#181310');
      rect(ctx, x + 41, y + 19, 2, 3, '#3d594c');
    })();

    // 3. REGGIA DI CASERTA & CASCADE [788, 224, 66, 46]
    (function () {
      var x = 788, y = 224;
      // Formal royal park parterres & axial turquoise cascade canal (north/bottom -> palace)
      outlinedBox(ctx, x + 2, y + 20, 62, 19, '#dfd4be', '#181310');
      // Left & right emerald manicured parterre lawns
      outlinedBox(ctx, x + 5,  y + 22, 20, 15, '#3e8f48', '#181310');
      outlinedBox(ctx, x + 41, y + 22, 20, 15, '#3e8f48', '#181310');
      rect(ctx, x + 8,  y + 25, 14, 1, '#6abf69');
      rect(ctx, x + 44, y + 25, 14, 1, '#6abf69');
      rect(ctx, x + 14, y + 23, 2, 13, '#dfd4be');
      rect(ctx, x + 50, y + 23, 2, 13, '#dfd4be');
      // Axial Turquoise Grand Cascade Canal & Fountain Basins
      outlinedBox(ctx, x + 28, y + 21, 10, 17, '#35a7bf', '#181310');
      rect(ctx, x + 30, y + 22, 6, 15, '#6ee0eb');
      rect(ctx, x + 31, y + 25, 4, 1, '#ffffff');
      rect(ctx, x + 31, y + 30, 4, 1, '#ffffff');
      rect(ctx, x + 31, y + 35, 4, 1, '#ffffff');
      // Vanvitelli's monumental rose-brick & white-travertine Royal Palace facade
      outlinedBox(ctx, x + 3, y + 3, 60, 18, '#cf7d69', '#181310');
      rect(ctx, x + 4, y + 4, 58, 3, '#ebe2d3'); // Travertine balustrade cornice
      rect(ctx, x + 4, y + 15, 58, 5, '#ded3c1'); // Rusticated travertine ground floor
      // Corner & central pavilions
      outlinedBox(ctx, x + 3,  y + 1, 9, 20, '#dfd4c3', '#181310');
      outlinedBox(ctx, x + 54, y + 1, 9, 20, '#dfd4c3', '#181310');
      outlinedBox(ctx, x + 26, y + 1, 14, 20, '#efe7d8', '#181310');
      fillPolyInt(ctx, [[x + 26, y + 4], [x + 33, y], [x + 40, y + 4]], '#fff8eb');
      strokePolyInt(ctx, [[x + 26, y + 4], [x + 33, y], [x + 40, y + 4]], '#181310', true);
      // Ordered rows of palace windows + 3-arch royal portal
      for (var wx = x + 14; wx < x + 52; wx += 4) {
        if (wx >= x + 26 && wx <= x + 38) continue;
        rect(ctx, wx, y + 8,  2, 2, '#2b2628');
        rect(ctx, wx, y + 12, 2, 2, '#2b2628');
      }
      rect(ctx, x + 29, y + 14, 2, 6, '#181310');
      rect(ctx, x + 32, y + 13, 2, 7, '#181310');
      rect(ctx, x + 35, y + 14, 2, 6, '#181310');
    })();

    // 4. TRULLI DI ALBEROBELLO [368, 276, 59, 43]
    (function () {
      var x = 368, y = 276;
      // Dry-stone Apulian lane base
      outlinedBox(ctx, x + 2, y + 18, 55, 18, '#c4b8a3', '#181310');
      // Cluster of 7 whitewashed round trulli huts with dark stepped conical chiancarelle roofs
      var trulli = [
        [x + 8,  y + 12, 11, 9],
        [x + 21, y + 9,  12, 10],
        [x + 35, y + 11, 11, 9],
        [x + 46, y + 14, 10, 8],
        [x + 5,  y + 20, 12, 9],
        [x + 19, y + 18, 14, 11], // Sovereign Trullo center
        [x + 36, y + 19, 13, 10]
      ];
      for (var i = 0; i < trulli.length; i++) {
        var tx = trulli[i][0], ty = trulli[i][1], tw = trulli[i][2], ch = trulli[i][3];
        // Whitewashed cylindrical wall
        outlinedBox(ctx, tx, ty + ch, tw, 9, '#f5f0e6', '#181310');
        rect(ctx, tx + tw - 3, ty + ch + 1, 2, 7, '#d9d0c1');
        rect(ctx, tx + (tw >> 1) - 1, ty + ch + 4, 3, 4, '#2b211a'); // Arched doorway
        // Stepped conical dark-grey slate roof
        for (var r = 0; r < ch; r++) {
          var rw = Math.max(2, Math.round(tw * (r + 1) / ch));
          var rx0 = tx + ((tw - rw) >> 1);
          rect(ctx, rx0 - 1, ty + r, rw + 2, 1, '#181310');
          rect(ctx, rx0, ty + r, rw, 1, (r & 1) ? '#454954' : '#5e6370');
        }
        // Whitewashed stone pinnacle + painted Apulian roof symbol
        rect(ctx, tx + (tw >> 1), ty - 2, 2, 2, '#ffffff');
        if ((i & 1) === 1) {
          rect(ctx, tx + (tw >> 1), ty + (ch >> 1), 2, 2, '#f5f0e6');
        }
      }
    })();

    // 5. CASTEL DEL MONTE [1023, 238, 49, 40]
    (function () {
      var x = 1023, y = 238;
      var cx = x + 24, cy = y + 16;
      // Ground shadow
      pixelCircle(ctx, cx + 1, cy + 2, 16, '#233622', null);
      // Pale-honey limestone octagonal curtain fortress
      var oct = [
        [cx - 8, cy - 13], [cx + 8, cy - 13],
        [cx + 16, cy - 5], [cx + 16, cy + 6],
        [cx + 8, cy + 14], [cx - 8, cy + 14],
        [cx - 16, cy + 6], [cx - 16, cy - 5]
      ];
      fillPolyInt(ctx, oct, '#dfd0b2');
      strokePolyInt(ctx, oct, '#181310', true);
      // Front sunlit wall drop (3/4 isometric depth)
      outlinedBox(ctx, cx - 15, cy + 4, 31, 11, '#c9b794', '#181310');
      rect(ctx, cx - 8, cy + 5, 17, 9, '#dfd0b2');
      // Coral-marble classical triumphal portal
      outlinedBox(ctx, cx - 3, cy + 7, 7, 7, '#c7886d', '#181310');
      rect(ctx, cx - 1, cy + 9, 3, 5, '#1f1916');
      // Shadowed octagonal inner courtyard
      var inner = [
        [cx - 4, cy - 7], [cx + 4, cy - 7],
        [cx + 8, cy - 3], [cx + 8, cy + 2],
        [cx + 4, cy + 5], [cx - 4, cy + 5],
        [cx - 8, cy + 2], [cx - 8, cy - 3]
      ];
      fillPolyInt(ctx, inner, '#635643');
      strokePolyInt(ctx, inner, '#181310', true);
      // 8 Projecting octagonal corner towers
      for (var t = 0; t < oct.length; t++) {
        var tx = oct[t][0], ty = oct[t][1];
        outlinedBox(ctx, tx - 3, ty - 2, 6, 7, '#efe2c6', '#181310');
        rect(ctx, tx + 1, ty - 1, 1, 5, '#b8a582');
      }
    })();

    // 6. SASSI DI MATERA [910, 431, 64, 48]
    (function () {
      var x = 910, y = 431;
      // Ravine tufa cliff backdrop
      outlinedBox(ctx, x + 2, y + 4, 60, 37, '#9e8562', '#181310');
      // Crowning rupestrian Santa Maria de Idris rock church & gold cross
      outlinedBox(ctx, x + 24, y + 2, 16, 10, '#e3cca6', '#181310');
      rect(ctx, x + 31, y - 1, 2, 4, '#f2c641');
      rect(ctx, x + 30, y, 4, 1, '#f2c641');
      // 4 Stacked honeycomb tiers of honey-tufa cave-house facades & dark grotto arches
      var tierY = [y + 9, y + 16, y + 23, y + 30];
      var shades = ['#e3cca6', '#d4ba90', '#c7ab80', '#baa075'];
      for (var tr = 0; tr < 4; tr++) {
        var ty = tierY[tr];
        var startX = x + 4 + (tr % 2) * 3;
        for (var hx = startX; hx < x + 54; hx += 9) {
          var hw = 8 + (hash2i(hx, tr) % 3);
          outlinedBox(ctx, hx, ty, hw, 8, shades[tr], '#181310');
          rect(ctx, hx + 1, ty, hw - 2, 1, '#b85c3c'); // Terracotta roof lip
          // Dark troglodyte grotto cave arch
          rect(ctx, hx + (hw >> 1) - 1, ty + 3, 3, 4, '#1f1813');
          rect(ctx, hx + 1, ty + 2, 1, 1, '#ffe08a');
        }
        // Tiny exterior tufa staircase linking tiers
        pixelLine(ctx, x + 16 + tr * 8, ty + 7, x + 20 + tr * 8, ty + 2, '#efe0c4', 1);
      }
    })();

    // 7. DUOMO DI SANT'ANDREA (AMALFI) [252, 276, 46, 43]
    (function () {
      var x = 252, y = 276;
      // Majolica-tiled bell tower cupola on left
      outlinedBox(ctx, x + 4, y + 3, 9, 20, '#d9ccb6', '#181310');
      pixelCircle(ctx, x + 8, y + 3, 4, '#2b9e56', '#181310');
      rect(ctx, x + 7, y + 1, 3, 2, '#f5d142');
      // Polychrome black-and-white striped Arab-Norman facade & atrium
      outlinedBox(ctx, x + 12, y + 8, 28, 16, '#f2ece1', '#181310');
      for (var sy = y + 9; sy < y + 23; sy += 2) {
        rect(ctx, x + 13, sy, 26, 1, '#2b2e36');
      }
      // Shimmering gold-mosaic triangular pediment
      fillPolyInt(ctx, [[x + 12, y + 8], [x + 26, y + 1], [x + 40, y + 8]], '#f0bf42');
      rect(ctx, x + 22, y + 4, 8, 3, '#d97528');
      strokePolyInt(ctx, [[x + 12, y + 8], [x + 26, y + 1], [x + 40, y + 8]], '#181310', true);
      // Pointed interlaced Arab-Norman atrium arches
      for (var ax = x + 15; ax <= x + 33; ax += 6) {
        rect(ctx, ax, y + 16, 4, 7, '#181310');
        rect(ctx, ax + 1, y + 17, 2, 6, '#4a382b');
      }
      // Monumental cascading stone staircase (62-step sweep)
      for (var st = 0; st < 6; st++) {
        var sw = 22 + st * 2;
        var sx = x + 26 - (sw >> 1);
        outlinedBox(ctx, sx, y + 23 + st * 2, sw, 3, (st & 1) ? '#dfd4c1' : '#c7baa4', '#181310');
      }
    })();

    // 8. VILLA RUFOLO (RAVELLO) [252, 340, 48, 41]
    (function () {
      var x = 252, y = 340;
      // Overhanging Ravello cliff terrace wall & stone balustrade
      outlinedBox(ctx, x + 3, y + 14, 42, 19, '#d6c7b0', '#181310');
      rect(ctx, x + 3, y + 30, 42, 3, '#8f7f6b');
      // Medieval stone Torre Maggiore watchtower
      outlinedBox(ctx, x + 4, y + 2, 13, 18, '#a6947c', '#181310');
      rect(ctx, x + 5, y + 3, 4, 15, '#c2b097');
      rect(ctx, x + 8, y + 7, 3, 4, '#241d18');
      // Moorish interlaced pointed cloister arches
      outlinedBox(ctx, x + 17, y + 7, 18, 11, '#cbb99e', '#181310');
      for (var ma = 0; ma < 3; ma++) {
        rect(ctx, x + 19 + ma * 5, y + 11, 3, 6, '#2b221c');
      }
      // 4 Colorful geometric flower parterres on the overhanging sea terrace
      outlinedBox(ctx, x + 7,  y + 20, 13, 4, '#367d3e', '#181310');
      rect(ctx, x + 9, y + 21, 9, 2, '#e63946'); // Crimson roses
      outlinedBox(ctx, x + 22, y + 20, 13, 4, '#367d3e', '#181310');
      rect(ctx, x + 24, y + 21, 9, 2, '#ffd13b'); // Marigold gold
      outlinedBox(ctx, x + 7,  y + 25, 13, 4, '#367d3e', '#181310');
      rect(ctx, x + 9, y + 26, 9, 2, '#d645a6'); // Bougainvillea magenta
      outlinedBox(ctx, x + 22, y + 25, 13, 4, '#367d3e', '#181310');
      rect(ctx, x + 24, y + 26, 9, 2, '#8e6ce6'); // Ravello lavender
      // Signature umbrella pine leaning over the sea belvedere
      drawUmbrellaPine(ctx, x + 40, y + 26, 0.9);
    })();

    // 9. SANTA MARIA DELL'ISOLA (TROPEA) [42, 457, 51, 48]
    (function () {
      var x = 42, y = 457;
      // Glowing turquoise reef halo around the sea-island crag
      pixelCircle(ctx, x + 24, y + 24, 21, '#3ab8c7', null);
      pixelCircle(ctx, x + 24, y + 24, 17, '#75e6e6', null);
      // Narrow golden sandy causeway connecting island crag to Calabria/Campania shore on right
      rect(ctx, x + 34, y + 24, 17, 7, '#ebd09a');
      rect(ctx, x + 34, y + 23, 17, 1, '#effafa');
      rect(ctx, x + 34, y + 31, 17, 1, '#effafa');
      // Sheer golden-sandstone sea-island crag + dark sea caves at waterline
      fillPolyInt(ctx, [
        [x + 7, y + 34], [x + 10, y + 16], [x + 20, y + 13], [x + 34, y + 15], [x + 38, y + 33], [x + 24, y + 36]
      ], '#c99b5e');
      fillPolyInt(ctx, [
        [x + 10, y + 16], [x + 20, y + 13], [x + 24, y + 35], [x + 7, y + 34]
      ], '#e3b97b');
      strokePolyInt(ctx, [
        [x + 7, y + 34], [x + 10, y + 16], [x + 20, y + 13], [x + 34, y + 15], [x + 38, y + 33], [x + 24, y + 36]
      ], '#181310', true);
      rect(ctx, x + 13, y + 30, 4, 4, '#241c15'); // Sea grotto arch
      rect(ctx, x + 26, y + 30, 5, 4, '#241c15');
      // Carved cliffside zig-zag staircase ascending crag
      pixelLine(ctx, x + 35, y + 27, x + 26, y + 21, '#f5ebd6', 2);
      pixelLine(ctx, x + 26, y + 21, x + 22, y + 15, '#f5ebd6', 2);
      // Hilltop 3-arch Benedictine Sanctuary Church with terracotta roof
      outlinedBox(ctx, x + 14, y + 5, 18, 10, '#f2e8d5', '#181310');
      fillPolyInt(ctx, [[x + 13, y + 5], [x + 23, y + 1], [x + 33, y + 5]], '#c45235');
      strokePolyInt(ctx, [[x + 13, y + 5], [x + 23, y + 1], [x + 33, y + 5]], '#181310', true);
      rect(ctx, x + 17, y + 9, 2, 5, '#2b211a');
      rect(ctx, x + 22, y + 8, 2, 6, '#2b211a');
      rect(ctx, x + 27, y + 9, 2, 5, '#2b211a');
    })();

    // 10. TEMPIO DI NETTUNO (PAESTUM) [252, 404, 54, 41]
    (function () {
      var x = 252, y = 404;
      // 3-step golden-travertine Greek crepidoma base
      outlinedBox(ctx, x + 3, y + 26, 48, 4, '#bfa06a', '#181310');
      outlinedBox(ctx, x + 5, y + 24, 44, 3, '#d4b27a', '#181310');
      outlinedBox(ctx, x + 7, y + 22, 40, 3, '#e8c992', '#181310');
      // Deep shadowed inner naos cella
      rect(ctx, x + 9, y + 11, 36, 12, '#3b2e21');
      // 8 Thick fluted Greek Doric columns with wide echinus capitals
      for (var c = 0; c < 8; c++) {
        var cx = x + 8 + c * 5;
        outlinedBox(ctx, cx, y + 11, 4, 12, '#e3c288', '#181310');
        rect(ctx, cx + 1, y + 12, 1, 10, '#f5dca8'); // Fluted highlight
        rect(ctx, cx - 1, y + 10, 6, 2, '#181310');  // Echinus/abacus capital
        rect(ctx, cx, y + 10, 4, 1, '#edd09a');
      }
      // Doric architrave & triglyph-metope frieze entablature
      outlinedBox(ctx, x + 6, y + 6, 42, 5, '#d8b67c', '#181310');
      for (var tg = x + 8; tg < x + 46; tg += 4) {
        rect(ctx, tg, y + 7, 2, 2, '#8f7246');
      }
      // Intact triangular Greek pediment
      fillPolyInt(ctx, [[x + 5, y + 6], [x + 27, y], [x + 49, y + 6]], '#edd09a');
      fillPolyInt(ctx, [[x + 10, y + 5], [x + 27, y + 2], [x + 44, y + 5]], '#bfa06a');
      strokePolyInt(ctx, [[x + 5, y + 6], [x + 27, y], [x + 49, y + 6]], '#181310', true);
    })();

    // 11. TEATRO ANTICO DI TAORMINA [760, 116, 56, 39]
    (function () {
      var x = 760, y = 116;
      var cx = x + 28, cy = y + 12;
      // Semicircular carved limestone cavea seating bowl (opening north toward sky/volcano!)
      for (var r = 22; r >= 8; r -= 3) {
        for (var a = 0; a <= 24; a++) {
          var t = (a / 24) * Math.PI;
          var sx = (cx - Math.cos(t) * r) | 0;
          var sy = (cy + Math.sin(t) * (r * 0.72)) | 0;
          rect(ctx, sx - 1, sy - 1, 3, 3, '#181310');
          rect(ctx, sx, sy, 2, 2, (r & 1) ? '#d6c6ad' : '#b5a38a');
        }
      }
      // Radial stone stairway aisles & semicircular orchestra pit
      pixelCircle(ctx, cx, cy + 3, 6, '#e3cfa8', '#181310');
      pixelLine(ctx, cx, cy + 8, cx, cy + 16, '#8c7b65', 1);
      pixelLine(ctx, cx - 5, cy + 6, cx - 14, cy + 13, '#8c7b65', 1);
      pixelLine(ctx, cx + 5, cy + 6, cx + 14, cy + 13, '#8c7b65', 1);
      // Breached Roman red-brick scaenae frons stage wall with Corinthian columns framing sky vista
      outlinedBox(ctx, x + 7,  y + 2, 14, 11, '#b85239', '#181310');
      outlinedBox(ctx, x + 35, y + 2, 14, 11, '#b85239', '#181310');
      // Central dramatic breach showing blue sky/horizon right through the stage!
      rect(ctx, x + 21, y + 3, 14, 7, '#76b4e6');
      rect(ctx, x + 21, y + 9, 14, 3, '#296da1');
      // Standing white marble Corinthian stage columns
      var cols = [x + 10, x + 17, x + 37, x + 44];
      for (var sc = 0; sc < cols.length; sc++) {
        rect(ctx, cols[sc], y + 4, 2, 8, '#f5efe4');
        rect(ctx, cols[sc] - 1, y + 4, 4, 1, '#dfd4c1');
      }
    })();

    // 12. SAN GIOVANNI DEGLI EREMITI (PALERMO) [368, 344, 49, 39]
    (function () {
      var x = 368, y = 344;
      // Lush Arab-Norman cloister garden quadrangle with citrus/palm courtyard
      outlinedBox(ctx, x + 3, y + 14, 20, 15, '#c9b38c', '#181310');
      outlinedBox(ctx, x + 6, y + 17, 14, 9, '#468c46', '#181310');
      rect(ctx, x + 12, y + 19, 3, 4, '#4ab8c4'); // Cloister wellhead
      // Golden tufa ashlar church body & bell tower
      outlinedBox(ctx, x + 21, y + 11, 24, 18, '#d4be96', '#181310');
      outlinedBox(ctx, x + 36, y + 4,  9,  16, '#dfd0ab', '#181310');
      rect(ctx, x + 25, y + 21, 3, 7, '#261e18');
      rect(ctx, x + 32, y + 21, 3, 7, '#261e18');
      // 5 Vivid vermilion-red hemispherical Arab-Norman domes on cylindrical drums!
      var domes = [
        [x + 25, y + 11, 4],
        [x + 33, y + 10, 5],
        [x + 40, y + 4,  4],
        [x + 25, y + 17, 4],
        [x + 33, y + 17, 4]
      ];
      for (var d = 0; d < domes.length; d++) {
        var dx = domes[d][0], dy = domes[d][1], dr = domes[d][2];
        outlinedBox(ctx, dx - dr, dy, dr * 2, 4, '#cbb48c', '#181310');
        pixelCircle(ctx, dx, dy - 1, dr, '#d93829', '#181310');
        rect(ctx, dx - dr + 2, dy - dr + 1, 2, 2, '#ff725c');
      }
    })();

    // 13. DUOMO NORMANNO & LA ROCCA (CEFALU) [146, 516, 46, 41]
    (function () {
      var x = 146, y = 516;
      // Sheer craggy limestone massif of La Rocca towering directly behind cathedral
      fillPolyInt(ctx, [
        [x + 3, y + 24], [x + 8, y + 6], [x + 19, y + 1], [x + 34, y + 3], [x + 43, y + 12], [x + 44, y + 24]
      ], '#7d776e');
      fillPolyInt(ctx, [
        [x + 8, y + 6], [x + 19, y + 1], [x + 26, y + 15], [x + 10, y + 20]
      ], '#a8a094');
      strokePolyInt(ctx, [
        [x + 3, y + 24], [x + 8, y + 6], [x + 19, y + 1], [x + 34, y + 3], [x + 43, y + 12], [x + 44, y + 24]
      ], '#181310', true);
      // Golden Norman Cathedral nave & 3-arch facade portico
      outlinedBox(ctx, x + 13, y + 15, 20, 16, '#dfd0ab', '#181310');
      fillPolyInt(ctx, [[x + 13, y + 15], [x + 23, y + 10], [x + 33, y + 15]], '#c45838');
      strokePolyInt(ctx, [[x + 13, y + 15], [x + 23, y + 10], [x + 33, y + 15]], '#181310', true);
      // 3-arch portico between the towers
      rect(ctx, x + 16, y + 24, 3, 6, '#241c16');
      rect(ctx, x + 21, y + 23, 4, 7, '#241c16');
      rect(ctx, x + 27, y + 24, 3, 6, '#241c16');
      // Twin square Norman crenellated bell-towers with pyramidal spires
      var tws = [x + 6, x + 32];
      for (var t = 0; t < 2; t++) {
        var tx = tws[t];
        outlinedBox(ctx, tx, y + 11, 8, 20, '#e8d9b5', '#181310');
        rect(ctx, tx + 3, y + 15, 2, 3, '#241c16');
        rect(ctx, tx + 3, y + 21, 2, 3, '#241c16');
        fillPolyInt(ctx, [[tx, y + 11], [tx + 4, y + 5], [tx + 8, y + 11]], '#c99355');
        strokePolyInt(ctx, [[tx, y + 11], [tx + 4, y + 5], [tx + 8, y + 11]], '#181310', true);
      }
    })();
  }

  // =========================================================================
  // PASS 2B: All 8+ Pompeii-Style Ancient Roman Archaeological Ruin Pockets
  // =========================================================================

  function renderPompeiiRuins(ctx) {
    // 1A. Forum Temple of Apollo (x: 720..764, y: 124..152)
    outlinedBox(ctx, 720, 126, 44, 24, '#cfc2ab', '#181310');
    outlinedBox(ctx, 725, 130, 34, 16, '#b5a48b', '#181310');
    for (var ac = 727; ac <= 755; ac += 5) {
      outlinedBox(ctx, ac, 128, 3, 7, '#f2eadc', '#181310');
      if ((ac % 10) !== 0) outlinedBox(ctx, ac, 140, 3, 5, '#f2eadc', '#181310');
    }
    // Bronze Apollo statue & Ionic sundial column
    rect(ctx, 741, 134, 3, 6, '#3d6654');
    rect(ctx, 751, 135, 2, 5, '#f5efe4');

    // 1B. Roman Amphitheater (x: 584..626, y: 166..202 — centered ~606..614, 184..186)
    pixelCircle(ctx, 605, 184, 18, '#b5a288', '#181310');
    pixelCircle(ctx, 605, 184, 14, '#8f7d66', '#181310');
    pixelCircle(ctx, 605, 184, 9,  '#dfc599', '#181310'); // Sandy arena floor
    for (var aa = -12; aa <= 12; aa += 6) {
      rect(ctx, 604 + aa, 198, 3, 4, '#29211b'); // Outer stone arena arches
    }

    // 1C. Roman Stone Aqueduct Lower Piers at (x: 660..718, y: 156..182) — upper span drawn in Pass 3!
    outlinedBox(ctx, 660, 158, 10, 22, '#bfb09a', '#181310');
    outlinedBox(ctx, 708, 158, 10, 22, '#bfb09a', '#181310');

    // 2. Domus of the Faun Peristyle Courtyard (x: 595, y: 222 -> box 572..620, 208..238)
    outlinedBox(ctx, 572, 208, 48, 30, '#cbbda6', '#181310');
    // Pompeian Red-Ochre frescoed wall stumps
    rect(ctx, 573, 209, 46, 4, '#a83024');
    rect(ctx, 573, 209, 16, 3, '#cf4536');
    rect(ctx, 596, 209, 20, 3, '#d99e38');
    // Peristyle white column drums
    for (var fc = 577; fc <= 613; fc += 6) {
      rect(ctx, fc, 214, 3, 3, '#f2ece1');
      rect(ctx, fc, 232, 3, 3, '#f2ece1');
    }
    // Central turquoise mosaic impluvium basin & tiny dancing bronze Faun statue
    outlinedBox(ctx, 587, 218, 18, 12, '#35a9bd', '#181310');
    rect(ctx, 589, 220, 14, 8, '#72dfe8');
    outlinedBox(ctx, 594, 221, 4, 5, '#dfd4c1', '#181310');
    rect(ctx, 595, 219, 2, 4, '#365c4a');

    // 3. Via dell'Abbondanza Basalt Street & Thermopolium Counter (x: 758, y: 220 -> box 732..786, 205..237)
    outlinedBox(ctx, 732, 205, 54, 32, '#57524f', '#181310');
    // 3 Raised Roman pedestrian basalt stepping stones across the ancient street
    outlinedBox(ctx, 739, 210, 5, 4, '#9c948e', '#181310');
    outlinedBox(ctx, 739, 217, 5, 4, '#9c948e', '#181310');
    outlinedBox(ctx, 739, 224, 5, 4, '#9c948e', '#181310');
    // Excavated Thermopolium shop with frescoed L-shaped stone counter & 4 embedded terracotta dolia jars!
    outlinedBox(ctx, 750, 207, 33, 27, '#cfc1ab', '#181310');
    rect(ctx, 751, 208, 31, 4, '#b53326'); // Pompeian red shop fresco
    outlinedBox(ctx, 754, 216, 22, 14, '#e3d5be', '#181310'); // L-shaped marble counter
    rect(ctx, 761, 222, 14, 7, '#9e8f7a'); // Inner shop floor behind L-counter
    rect(ctx, 755, 226, 20, 3, '#e0a638'); // Painted yellow lararium/rooster fresco front
    // 4 Embedded round dolia food jars inside counter top
    pixelCircle(ctx, 758, 219, 2, '#2b1e17', '#b85335');
    pixelCircle(ctx, 764, 219, 2, '#2b1e17', '#b85335');
    pixelCircle(ctx, 770, 219, 2, '#2b1e17', '#b85335');
    pixelCircle(ctx, 758, 224, 2, '#2b1e17', '#b85335');

    // 4. Terme Stabiane Roman Thermal Bath Ruin (aligned x: 910..964, y: 332..366 directly above Matera!)
    outlinedBox(ctx, 910, 332, 54, 34, '#c7b59b', '#181310');
    pixelCircle(ctx, 923, 348, 10, '#ad4c36', '#181310');
    pixelCircle(ctx, 923, 348, 6,  '#692b1e', '#181310');
    outlinedBox(ctx, 935, 338, 24, 20, '#38b0c4', '#181310');
    rect(ctx, 937, 340, 20, 16, '#74e3eb');
    rect(ctx, 941, 343, 6, 1, '#ffffff');
    rect(ctx, 947, 350, 7, 1, '#ffffff');
    for (var hp = 914; hp <= 928; hp += 5) {
      rect(ctx, hp, 359, 3, 4, '#b85238');
    }

    // 5. Valley-Pocket Villa dei Misteri Excavated Fresco Chambers & Amphora Rack (clear flat terrace x: 1070..1112, y: 440..462)
    outlinedBox(ctx, 1070, 440, 42, 22, '#d6c7ae', '#181310');
    for (var mx = 1073; mx < 1094; mx += 3) {
      for (var my = 446; my < 459; my += 3) {
        rect(ctx, mx, my, 2, 2, ((mx + my) & 1) ? '#ebe3d3' : '#2e2b29');
      }
    }
    rect(ctx, 1071, 441, 40, 4, '#b52820');
    rect(ctx, 1074, 442, 7,  2, '#e39e54');
    rect(ctx, 1085, 442, 8,  2, '#e39e54');
    rect(ctx, 1097, 442, 8,  2, '#e39e54');
    outlinedBox(ctx, 1096, 447, 13, 12, '#755136', '#181310');
    for (var am = 0; am < 3; am++) {
      var ax = 1098 + am * 3;
      rect(ctx, ax, 449, 2, 6, '#c95c3a');
      rect(ctx, ax, 448, 2, 1, '#e38a64');
      rect(ctx, ax, 455, 1, 2, '#9e4125');
    }

    // 6. Sea-Cliff Temple of Venus Marble Colonnade (x: 191, y: 468 -> box 168..214, 453..483)
    outlinedBox(ctx, 168, 455, 46, 26, '#e6ded0', '#181310');
    outlinedBox(ctx, 172, 458, 38, 20, '#cfc4b2', '#181310');
    // Standing fluted white marble columns & broken architrave overlooking the sea
    var vCols = [174, 181, 188, 195, 202];
    for (var vc = 0; vc < vCols.length; vc++) {
      var ch = (vc === 3) ? 6 : 12; // Broken column variation
      outlinedBox(ctx, vCols[vc], 468 - ch, 4, ch, '#fbf7f0', '#181310');
    }
    outlinedBox(ctx, 173, 454, 19, 3, '#f2ece1', '#181310'); // Intact marble architrave span
    // Fallen column drums & marble sea altar
    outlinedBox(ctx, 196, 471, 8, 4, '#f2ece1', '#181310');
    outlinedBox(ctx, 183, 470, 8, 6, '#e3c898', '#181310');

    // 7. South-Central Archaeological Mosaic Garden West (x: 595, y: 471 -> box 568..620, 456..488)
    outlinedBox(ctx, 568, 456, 52, 32, '#c9baa2', '#181310');
    outlinedBox(ctx, 574, 461, 28, 21, '#f0e6d2', '#181310');
    // Intricate marine/geometric tessera mosaic emblem
    outlinedBox(ctx, 578, 464, 20, 15, '#2b6a8c', '#181310');
    pixelCircle(ctx, 588, 471, 5, '#e8c474', '#c94534');
    // Toppled Corinthian capitals & cypress saplings
    outlinedBox(ctx, 606, 463, 8, 5, '#ebe2d3', '#181310');
    outlinedBox(ctx, 607, 473, 6, 8, '#ebe2d3', '#181310');
    drawCypress(ctx, 571, 484, 11);

    // 8. South-Central Broken Column & Lararium Garden East (x: 678, y: 471 -> box 654..700, 456..488)
    outlinedBox(ctx, 654, 456, 46, 32, '#c4b49b', '#181310');
    // Household Lararium shrine with triangular pediment & Pompeian red niche
    outlinedBox(ctx, 658, 460, 14, 18, '#dfd3be', '#181310');
    fillPolyInt(ctx, [[657, 460], [665, 455], [673, 460]], '#c9563a');
    strokePolyInt(ctx, [[657, 460], [665, 455], [673, 460]], '#181310', true);
    rect(ctx, 662, 464, 6, 9, '#a82f24');
    rect(ctx, 664, 467, 2, 5, '#f0c85b');
    // Staggered broken fluted column drums & opus-reticulatum brick wall
    var drums = [[677, 462, 11], [685, 466, 7], [692, 460, 13], [681, 476, 5]];
    for (var dr = 0; dr < drums.length; dr++) {
      outlinedBox(ctx, drums[dr][0], drums[dr][1], 5, drums[dr][2], '#efe7d8', '#181310');
    }
  }

  // =========================================================================
  // PASS 2C: All 10+ Mediterranean Biome Props, Townhouses, Farms, Harbor & Paddock
  // =========================================================================

  function renderBiomeArchitectureAndProps(ctx) {
    // -----------------------------------------------------------------------
    // 1. RACING SERVICE PARK & FINISH PIAZZA (x: 505..790, y: 520..672)
    // -----------------------------------------------------------------------
    // 5 Team Service Tents & Haulers North of Track (y: 530..572)
    var teams = [
      { x: 521, main: '#d63224', stripe: '#f7f3eb', truck: '#9e1f16' }, // Red (Scuderia Rossa)
      { x: 572, main: '#2463b5', stripe: '#f5cd38', truck: '#1a4580' }, // Blue/Yellow (Squadra Azzurra)
      { x: 623, main: '#f0ebe1', stripe: '#262930', truck: '#525763' }, // White/Black (Alpi Motorsport)
      { x: 674, main: '#e86820', stripe: '#2b2d33', truck: '#a84310' }, // Orange (Team Vesuvio)
      { x: 725, main: '#258c49', stripe: '#f5f0e6', truck: '#196132' }  // Emerald (Verde Italia)
    ];
    for (var tm = 0; tm < teams.length; tm++) {
      var tx = teams[tm].x;
      // Team Hauler semi-trailer parked behind tent (y: 525..536)
      outlinedBox(ctx, tx + 2, 524, 38, 11, teams[tm].truck, '#181310');
      rect(ctx, tx + 4, 526, 34, 3, teams[tm].stripe);
      outlinedBox(ctx, tx + 40, 526, 7, 9, '#dfe5ed', '#181310'); // Cab
      rect(ctx, tx + 43, 528, 3, 3, '#3b5978');
      // Peaked Racing Team Service Canopy Tent (y: 535..553)
      outlinedBox(ctx, tx, 535, 44, 16, teams[tm].main, '#181310');
      for (var st = 4; st < 40; st += 8) {
        rect(ctx, tx + st, 536, 4, 14, teams[tm].stripe);
      }
      rect(ctx, tx + 1, 549, 42, 2, '#181310');
      // Open service bay interior: red toolboxes, jack stands & stacked slick tires
      rect(ctx, tx + 3,  551, 8, 4, '#c92a1e'); // Tool chest
      rect(ctx, tx + 35, 551, 4, 5, '#22252b'); // Stacked spare rally tires
      rect(ctx, tx + 39, 552, 4, 4, '#22252b');
      // Mini Rally1 car Nose/Hood peeking from bay 0, 2, 4
      if ((tm % 2) === 0) {
        outlinedBox(ctx, tx + 16, 548, 12, 7, teams[tm].main, '#181310');
        rect(ctx, tx + 18, 549, 8, 2, '#2d4159');
        rect(ctx, tx + 18, 553, 8, 1, teams[tm].stripe);
      }
    }

    // South Waterfront Championship Podium Stage (centered x:645, y:619 — collider [630,613,30,12], clear of spawn 640,632!)
    outlinedBox(ctx, 630, 613, 30, 12, '#283040', '#181310');
    rect(ctx, 631, 614, 28, 3, '#e88b48'); // Racing Napoli header frieze
    // 2nd - 1st - 3rd stepped winners rostrum + golden trophy cup
    outlinedBox(ctx, 634, 619, 7, 5, '#cfd6e0', '#181310'); // 2nd
    outlinedBox(ctx, 641, 617, 8, 7, '#f5d45b', '#181310'); // 1st
    outlinedBox(ctx, 649, 620, 7, 4, '#d99b66', '#181310'); // 3rd
    rect(ctx, 644, 614, 2, 3, '#ffe869'); // Golden championship cup
    // Tricolore flagpoles flanking podium
    rect(ctx, 628, 609, 1, 14, '#181310');
    rect(ctx, 629, 609, 2, 3, '#258c49');
    rect(ctx, 631, 609, 2, 3, '#ffffff');
    rect(ctx, 633, 609, 2, 3, '#d63224');
    rect(ctx, 661, 609, 1, 14, '#181310');
    rect(ctx, 662, 609, 5, 3, '#e88b48');

    // FIA Timing LED Board [566, 612, 18, 9] & Racing Info Booth [702, 612, 20, 10]
    outlinedBox(ctx, 566, 612, 18, 9, '#1e222b', '#181310');
    rect(ctx, 568, 614, 14, 2, '#ff9f1c');
    rect(ctx, 568, 617, 10, 2, '#38e864');

    outlinedBox(ctx, 702, 612, 20, 10, '#2d5b9e', '#181310');
    rect(ctx, 703, 613, 18, 3, '#f5efe4');
    rect(ctx, 705, 617, 14, 4, '#e88b48');

    // Caffe Gambrinus Espresso Kiosk [528, 644, 26, 14]
    outlinedBox(ctx, 528, 644, 26, 14, '#6e472b', '#181310');
    for (var ek = 0; ek < 24; ek += 4) {
      rect(ctx, 529 + ek, 644, 2, 4, '#258c49');
      rect(ctx, 531 + ek, 644, 2, 4, '#f7f3eb');
    }
    rect(ctx, 531, 649, 20, 4, '#dfd2be'); // Marble espresso bar counter
    rect(ctx, 534, 647, 4, 3, '#b88c46');  // Brass lever espresso machine
    drawParasol(ctx, 522, 650, '#258c49', '#ffffff');

    // Gelateria Artigianale Striped Cart [730, 644, 24, 14]
    outlinedBox(ctx, 730, 644, 24, 14, '#f7f2e8', '#181310');
    for (var gk = 0; gk < 22; gk += 4) {
      rect(ctx, 731 + gk, 644, 2, 4, '#e05268');
      rect(ctx, 733 + gk, 644, 2, 4, '#fff8eb');
    }
    rect(ctx, 733, 650, 4, 3, '#ffe066'); // Lemon sorbetto tub
    rect(ctx, 738, 650, 4, 3, '#88c96b'); // Pistachio tub
    rect(ctx, 743, 650, 4, 3, '#f28ca6'); // Fragola tub
    drawParasol(ctx, 758, 650, '#e05268', '#fff5d6');

    // Potted Waterfront Date Palms along Service Park Seawall (non-colliding seawall rim y:666)
    var seawallPalms = [516, 598, 676, 768];
    for (var sp = 0; sp < seawallPalms.length; sp++) {
      drawDatePalm(ctx, seawallPalms[sp], 667);
    }

    // -----------------------------------------------------------------------
    // 2. AUTOSTRADA A3 SEAFRONT & PALM PROMENADE (x: 780..1200, y: 545..672)
    // -----------------------------------------------------------------------
    for (var pp = 804; pp <= 1042; pp += 34) {
      drawDatePalm(ctx, pp, 552);
      if (pp < 1020) {
        outlinedBox(ctx, pp + 14, 550, 8, 3, '#7d5233', '#181310'); // Promenade bench
      }
    }
    // Iconic Green Italian Autostrada A3 Highway Sign (clear of moved SE road)
    outlinedBox(ctx, 818, 578, 28, 9, '#1e7d42', '#181310');
    rect(ctx, 819, 579, 26, 7, '#25964f');

    // -----------------------------------------------------------------------
    // 3. CAVA ROSSA RED-ROCK QUARRY (x: 1005..1275, y: 340..540)
    // -----------------------------------------------------------------------
    // -----------------------------------------------------------------------
    // 3. VALLE DELLE FERRIERE — LUSH MEDITERRANEAN SANCTUARY, CLOISTER, WATERMILL & LEMONS
    // -----------------------------------------------------------------------
    // A. Hilltop Benedictine Cloister & Cypress Garden (Certosa di San Lorenzo, x: 1010..1138, y: 348..396)
    ctx.globalAlpha = 0.24;
    rect(ctx, 1016, 353, 118, 44, '#181310');
    ctx.globalAlpha = 1;
    // Outer travertine monastery cloister quadrangle
    outlinedBox(ctx, 1014, 350, 116, 44, '#dfd3be', '#181310');
    // Terracotta-roofed cloister arcade wings framing inner botanical garden
    outlinedBox(ctx, 1015, 350, 114, 9,  '#c45435', '#181310');
    rect(ctx, 1017, 352, 110, 2, '#eb8b65');
    outlinedBox(ctx, 1015, 358, 12,  35, '#b84a2d', '#181310');
    outlinedBox(ctx, 1117, 358, 12,  35, '#b84a2d', '#181310');
    // Abbey bell-gable & rose window crowning north wing
    outlinedBox(ctx, 1064, 343, 16, 10, '#ebe2d1', '#181310');
    rect(ctx, 1069, 345, 6, 5, '#3b322a');
    rect(ctx, 1071, 346, 2, 3, '#f2c94c'); // Golden abbey bell
    // Sunlit inner cloister botanical courtyard with 4 emerald manicured parterres & central stone fountain!
    outlinedBox(ctx, 1028, 360, 88, 30, '#e8dfd0', '#181310');
    for (var ca = 1031; ca < 1112; ca += 7) {
      rect(ctx, ca, 360, 4, 3, '#4a3d33'); // Cloister arches
    }
    // 4 Emerald geometric boxwood hedge parterres with red/gold blooms
    outlinedBox(ctx, 1032, 365, 32, 9, '#3e7d3b', '#181310');
    rect(ctx, 1035, 367, 26, 5, '#5ca84c');
    rect(ctx, 1046, 368, 4, 3, '#f5d442');
    outlinedBox(ctx, 1080, 365, 32, 9, '#3e7d3b', '#181310');
    rect(ctx, 1083, 367, 26, 5, '#5ca84c');
    rect(ctx, 1094, 368, 4, 3, '#e6493e');
    outlinedBox(ctx, 1032, 377, 32, 9, '#3e7d3b', '#181310');
    rect(ctx, 1035, 379, 26, 5, '#5ca84c');
    outlinedBox(ctx, 1080, 377, 32, 9, '#3e7d3b', '#181310');
    rect(ctx, 1083, 379, 26, 5, '#5ca84c');
    // Central octagonal cloister fountain
    pixelCircle(ctx, 1072, 376, 6, '#5cc2cc', '#181310');
    pixelCircle(ctx, 1072, 376, 3, '#effafa', null);
    // Framing tall Italian cypresses flanking the monastery
    drawCypress(ctx, 1004, 368, 17);
    drawCypress(ctx, 1006, 386, 16);
    drawCypress(ctx, 1138, 368, 17);
    drawCypress(ctx, 1144, 382, 15);

    // B. Valle delle Ferriere Mountain Brook, Emerald Millpond & Medieval Stone Watermill (Mulino, x: 1124..1262, y: 426..476)
    // Lush emerald millpond fed by eastern hillside brook
    pixelCircle(ctx, 1208, 456, 20, '#a6987e', '#181310');
    pixelCircle(ctx, 1208, 456, 17, '#4bb8c4', '#181310');
    pixelCircle(ctx, 1206, 456, 12, '#2882a6', null);
    // Proper natural stone-banked mountain stream flowing from eastern rocky cliff spring (1278,426) into millpond!
    // Outer dark stone/pebble riverbed banks (top & bottom outlines)
    fillPolyInt(ctx, [[1221, 441], [1278, 421], [1279, 441], [1223, 459]], '#181310');
    fillPolyInt(ctx, [[1222, 442], [1278, 423], [1278, 439], [1223, 457]], '#9c8e76');
    // Multi-tone clear turquoise mountain brook channel
    fillPolyInt(ctx, [[1222, 444], [1278, 425], [1278, 437], [1223, 455]], '#389cb8');
    fillPolyInt(ctx, [[1223, 447], [1276, 428], [1276, 434], [1224, 452]], '#247699');
    // Sparkling current streaks & white riffle foam along stream
    rect(ctx, 1234, 442, 10, 1, '#dff8fa');
    rect(ctx, 1250, 436, 12, 1, '#dff8fa');
    rect(ctx, 1265, 430, 8,  2, '#ffffff');
    // Rocky mossy cliff spring head & cascading waterfall boulders at eastern edge (x: 1266..1279)
    pixelCircle(ctx, 1275, 423, 7, '#7c7366', '#181310');
    pixelCircle(ctx, 1277, 439, 6, '#6e6559', '#181310');
    rect(ctx, 1270, 426, 8, 9, '#5ec4d4');
    rect(ctx, 1272, 427, 5, 7, '#eefafa'); // foaming mountain spring cascade
    // Outflow millrace from pond to watermill with crisp stone banks
    rect(ctx, 1165, 446, 29, 15, '#181310');
    rect(ctx, 1166, 447, 27, 13, '#9c8e76');
    rect(ctx, 1166, 449, 27, 9, '#2f8fb3');
    rect(ctx, 1170, 451, 20, 4, '#7be0e8');
    rect(ctx, 1173, 452, 8,  1, '#eefafa');
    // Charming arched wooden footbridge over the brook at x: 1184..1198
    outlinedBox(ctx, 1184, 445, 10, 17, '#8f5e36', '#181310');
    for (var fby = 447; fby < 460; fby += 3) rect(ctx, 1185, fby, 8, 1, '#b88454');
    // Medieval Stone Watermill House (Mulino ad Acqua, x: 1132..1168, y: 432..464)
    drawNeapolitanHouse(ctx, 1134, 434, 32, 28, '#dcd0ba', '#b84c30', { roofH: 6, balcony: false });
    // Blooming magenta bougainvillea cascading down mill wall
    rect(ctx, 1135, 444, 7, 10, '#36753b');
    rect(ctx, 1136, 445, 5, 6,  '#e04398');
    // Timber waterwheel housing on east wall of mill (animated spokes in effects.js!)
    pixelCircle(ctx, 1169, 452, 6, '#5c3c24', '#181310');
    pixelCircle(ctx, 1169, 452, 4, '#8c5d38', null);
    rect(ctx, 1164, 457, 12, 2, '#ffffff'); // White splashing millrace foam!
    // Reeds, boulders & umbrella pines framing the emerald millpond
    drawUmbrellaPine(ctx, 1244, 436, 0.95);
    drawUmbrellaPine(ctx, 1252, 468, 0.9);
    drawCypress(ctx, 1228, 438, 15);
    drawCypress(ctx, 1176, 436, 14);

    // C. Sorrento Terraced Lemon Pergolas (Limonaia), Stone Masseria Villa & Lavender/Sunflower Garden (x: 1004..1152, y: 500..540)
    // Lush Chestnut-Wood Lemon Pergola Orchard (x: 1006..1068, y: 504..536)
    outlinedBox(ctx, 1006, 504, 62, 32, '#346932', '#181310');
    for (var lpy = 508; lpy <= 530; lpy += 6) {
      rect(ctx, 1008, lpy, 58, 1, '#8c623e');
      for (var lpx = 1010; lpx <= 1062; lpx += 6) {
        rect(ctx, lpx, lpy + 1, 4, 4, '#4e9142');
        rect(ctx, lpx + 1, lpy + 2, 2, 2, '#ffe033'); // Bright Sorrento lemons!
      }
    }
    // Rustic Southern Stone Masseria Villa (shifted cleanly west off the moved SE road: x: 1068..1098)
    drawNeapolitanHouse(ctx, 1068, 506, 30, 26, '#e8dac2', '#c45435', { roofH: 5, balcony: true, flag: true });

    // C2. Lush Mediterranean Cypress, Stone Pine & Wildflower Shrubs framing the Eastern Valley
    var eastBushes = [
      [1000, 356, 8, '#3b7a38', '#e85d75'], [1003, 382, 7, '#4a8f41', '#f5d442'],
      [1146, 352, 9, '#336b32', '#f28533'], [1166, 362, 8, '#468a3e', '#d9487b'],
      [1188, 354, 9, '#2e612e', '#f5d442'], [1252, 370, 8, '#3d7d39', '#e85d75'],
      [1262, 412, 8, '#357034', '#f5d442'], [1246, 446, 8, '#44873c', '#d9487b'],
      [1054, 448, 7, '#3b7a38', '#f5d442'], [1118, 454, 7, '#4a8f41', '#e85d75'],
      [1166, 514, 9, '#336b32', '#f5d442'], [1182, 526, 8, '#468a3e', '#d9487b'],
      [1222, 502, 8, '#3b7a38', '#f5d442'], [1226, 536, 9, '#2e612e', '#e85d75'],
      [1258, 540, 8, '#44873c', '#f5d442'], [1264, 560, 8, '#357034', '#d9487b']
    ];
    for (var eb = 0; eb < eastBushes.length; eb++) {
      var bx = eastBushes[eb][0], by = eastBushes[eb][1], bw = eastBushes[eb][2];
      rect(ctx, bx, by, bw, 5, '#181310');
      rect(ctx, bx + 1, by + 1, bw - 2, 3, eastBushes[eb][3]);
      rect(ctx, bx + 2, by + 1, 2, 1, '#79ba5c');
      rect(ctx, bx + bw - 3, by + 2, 2, 1, eastBushes[eb][4]);
    }
    // Slender Italian Cypress & Stone Pine accents along outer valley crests
    var eastTrees = [
      [1156, 344], [1176, 348], [1202, 350], [1256, 354],
      [1266, 396], [1254, 434], [1174, 506], [1218, 490], [1266, 526]
    ];
    for (var et = 0; et < eastTrees.length; et++) {
      var tx = eastTrees[et][0], ty = eastTrees[et][1];
      rect(ctx, tx + 2, ty + 11, 2, 4, '#543825');
      rect(ctx, tx + 1, ty + 2, 4, 10, '#181310');
      rect(ctx, tx + 2, ty, 2, 11, '#26592b');
      rect(ctx, tx + 2, ty + 2, 1, 7, '#4c8f43');
    }

    // D. Norman Coastal Watchtower (Torre Saracena, x: 1236..1268, y: 482..524) + Lush Pine & Olive Rim
    ctx.globalAlpha = 0.25;
    rect(ctx, 1242, 490, 26, 34, '#181310');
    ctx.globalAlpha = 1;
    // Tapered limestone Norman watchtower with crenellated parapet
    outlinedBox(ctx, 1240, 486, 22, 36, '#c7b89e', '#181310');
    rect(ctx, 1241, 487, 8, 34, '#e6dac5');
    outlinedBox(ctx, 1238, 482, 26, 6, '#d9cbb3', '#181310');
    for (var tc = 1240; tc <= 1258; tc += 5) rect(ctx, tc, 480, 3, 3, '#181310');
    rect(ctx, 1249, 496, 4, 6, '#26201a'); // Tower arched lookout window
    rect(ctx, 1248, 512, 6, 9, '#3b2b1e'); // Stone entrance doorway
    // Lush eastern forest rim (umbrella pines, cypresses & shrubs wrapping cleanly around the sanctuary)
    drawUmbrellaPine(ctx, 1254, 376, 1.0);
    drawUmbrellaPine(ctx, 1240, 404, 0.9);
    drawCypress(ctx, 1232, 518, 16);
    drawCypress(ctx, 1266, 516, 17);
    drawUmbrellaPine(ctx, 1004, 412, 0.85);

    // -----------------------------------------------------------------------
    // 4. CENTRO STORICO OLD TOWN & PIAZZA DEL DUOMO (x: 455..785, y: 260..430)
    // -----------------------------------------------------------------------
    // Grand Baroque Cathedral (Duomo di Napoli) Facade & Majolica Dome (centered x:640, y:332; footprint y:290..340)
    // Majolica-tiled central dome rising behind Baroque facade
    pixelCircle(ctx, 640, 300, 13, '#3b8c6e', '#181310');
    for (var dr = -9; dr <= 9; dr += 6) {
      pixelLine(ctx, 640, 287, 640 + dr, 304, '#f0c85b', 1); // Gold majolica dome ribs
    }
    outlinedBox(ctx, 638, 283, 5, 5, '#f2ece1', '#181310');
    rect(ctx, 640, 279, 1, 4, '#f2c641');
    // Twin flanking Baroque bell towers & travertine facade
    outlinedBox(ctx, 612, 298, 12, 38, '#dfd4c1', '#181310');
    outlinedBox(ctx, 656, 298, 12, 38, '#dfd4c1', '#181310');
    pixelCircle(ctx, 618, 297, 5, '#c45838', '#181310');
    pixelCircle(ctx, 662, 297, 5, '#c45838', '#181310');
    outlinedBox(ctx, 622, 304, 36, 32, '#f2eadc', '#181310');
    fillPolyInt(ctx, [[621, 304], [640, 294], [659, 304]], '#fbf6ec');
    strokePolyInt(ctx, [[621, 304], [640, 294], [659, 304]], '#181310', true);
    pixelCircle(ctx, 640, 313, 5, '#3b5878', '#181310'); // Central rose window
    // Corinthian pilasters & 3 Gothic-Baroque portals
    for (var cp = 625; cp <= 655; cp += 6) {
      rect(ctx, cp, 306, 2, 28, '#cfc2ad');
    }
    outlinedBox(ctx, 636, 323, 8, 13, '#4a3222', '#181310');
    outlinedBox(ctx, 626, 326, 5, 10, '#4a3222', '#181310');
    outlinedBox(ctx, 649, 326, 5, 10, '#4a3222', '#181310');
    // Cathedral steps down onto walkable Piazza del Duomo (y: 336..341)
    outlinedBox(ctx, 614, 336, 52, 5, '#ded3c1', '#181310');
    rect(ctx, 616, 338, 48, 1, '#b5a690');

    // Tall Old Town Campanile at (520, 274) near Campanile Square
    outlinedBox(ctx, 502, 258, 13, 30, '#d4a67a', '#181310');
    rect(ctx, 506, 263, 5, 6, '#261e18');
    fillPolyInt(ctx, [[501, 258], [508, 249], [516, 258]], '#b84b30');
    strokePolyInt(ctx, [[501, 258], [508, 249], [516, 258]], '#181310', true);

    // Torre dell'Orologio Renaissance Clock Tower at (758, 352)
    outlinedBox(ctx, 754, 342, 14, 32, '#dfc49c', '#181310');
    pixelCircle(ctx, 761, 352, 5, '#fbf7ef', '#181310');
    rect(ctx, 761, 349, 1, 4, '#181310');
    rect(ctx, 761, 352, 3, 1, '#265c9e');
    outlinedBox(ctx, 756, 337, 10, 6, '#8f7d6a', '#181310');
    rect(ctx, 760, 334, 2, 3, '#d9a841'); // Bronze roof bell

    // Circular Carved Travertine Piazza Fountain (x:608, y:358 — matches collider [598,350,20,16])
    pixelCircle(ctx, 608, 358, 9, '#ded2bf', '#181310');
    pixelCircle(ctx, 608, 358, 6, '#38abc2', '#181310');
    pixelCircle(ctx, 608, 357, 3, '#efe6d5', '#181310');
    rect(ctx, 607, 353, 2, 3, '#effafa'); // Fountain water jet

    // Antica Pizzeria Building & Glowing Wood-Fired Brick Oven (oven glow at 571, 384!)
    drawNeapolitanHouse(ctx, 548, 366, 28, 24, '#e39b6d', '#b8482c', { balcony: true, flag: true });
    // Striped red/white/green pizzeria awning & glowing wood-fired domed oven niche
    rect(ctx, 560, 380, 16, 3, '#d63224');
    rect(ctx, 564, 380, 4,  3, '#ffffff');
    rect(ctx, 568, 380, 4,  3, '#258c49');
    outlinedBox(ctx, 568, 382, 7, 7, '#7d3622', '#181310');
    rect(ctx, 570, 384, 3, 3, '#ff9a2e'); // Wood-fired oven flame glow at (571, 384)!
    rect(ctx, 571, 385, 1, 1, '#fff3a1');

    // Outdoor Trattoria Cafe Umbrellas (matching collider [668, 350, 16, 12]) & Flower/Fruit Stalls
    drawParasol(ctx, 672, 354, '#d63629', '#ffffff');
    drawParasol(ctx, 680, 358, '#258c49', '#ffffff');
    // Flower & Sorrento citrus stall on NW corner of piazza (outside walkable strip at x:575, y:346)
    outlinedBox(ctx, 573, 346, 7, 14, '#7d5233', '#181310');
    rect(ctx, 574, 347, 5, 3, '#ffd238'); // Lemons
    rect(ctx, 574, 351, 5, 3, '#ff5938'); // Tomatoes & oranges
    rect(ctx, 574, 355, 5, 3, '#d948a8'); // Bougainvillea blooms

    // Pastel Mediterranean Townhouses framing Centro Storico alleys (carefully clear of track & piazza!)
    var oldTownBlocks = [
      [674, 294, 26, 22, '#e8cfa6', '#c45638', true,  false],
      [702, 304, 24, 22, '#d48d6a', '#a83e24', true,  true],
      [704, 330, 20, 24, '#e0c08e', '#b84c30', true,  false],
      [686, 336, 18, 20, '#cf765c', '#9e3820', false, true], // V2: moved off WP#32 road (dist>=29px)
      [546, 314, 24, 22, '#e6cca1', '#b84c30', true,  false],
      [546, 340, 24, 22, '#d68963', '#a83e24', true,  false],
      [344, 274, 16, 15, '#e3b386', '#b84c30', true,  true], // V2: moved off WP#35 road (dist=28.8px)
      [452, 304, 24, 22, '#dfd0b4', '#b84c30', false, false],
      [764, 274, 24, 22, '#e0b07e', '#a83e24', true,  false],
      [434, 294, 16, 14, '#cf7d63', '#b84c30', true,  true], // V2: moved off WP#31 road (dist=28.0px)
      [506, 418, 26, 20, '#e3c396', '#b84c30', true,  false],
      [536, 422, 24, 20, '#d67e60', '#a83e24', false, true],
      [678, 424, 26, 20, '#e6cfa8', '#b84c30', true,  false]
    ];
    for (var ot = 0; ot < oldTownBlocks.length; ot++) {
      var b = oldTownBlocks[ot];
      drawNeapolitanHouse(ctx, b[0], b[1], b[2], b[3], b[4], b[5], { balcony: b[6], flag: b[7] });
    }

    // Phase 2: Dense Centro Storico Alleys, Connecting Arches, Townhouses, Markets, Cafes, Fiat 500 & Vespa
    // All coordinates verified clear of rallyTrack spline (+8px margin) and existing landmarks!
    // A. Cobblestone narrow alley backstreets & connecting arches (archi rampanti)
    var csAlleys = [
      [540, 266, 36, 6], [596, 268, 66, 6], [568, 304, 10, 42],
      [694, 316, 12, 54], [608, 434, 68, 6], [718, 426, 48, 6]
    ];
    for (var al = 0; al < csAlleys.length; al++) {
      var ca = csAlleys[al];
      rect(ctx, ca[0], ca[1], ca[2], ca[3], '#8f8375');
      for (var cbx = ca[0] + 2; cbx < ca[0] + ca[2] - 2; cbx += 4) {
        rect(ctx, cbx, ca[1] + 1, 2, 1, '#b5a998');
        rect(ctx, cbx + 1, ca[1] + Math.max(1, ca[3] - 2), 2, 1, '#6e6357');
      }
    }
    // Connecting stone arches spanning narrow Centro Storico alleys
    drawAlleyConnectingArch(ctx, 566, 294, 10);
    drawAlleyConnectingArch(ctx, 568, 326, 10);
    drawAlleyConnectingArch(ctx, 694, 322, 10);
    drawAlleyConnectingArch(ctx, 694, 352, 10);
    drawAlleyConnectingArch(ctx, 636, 428, 12);

    // B. Additional dense parametric townhouses filling empty pockets around Centro Storico
    var denseOldTown = [
      // North-Central quarter above Duomo (x:520..688, y:248..288)
      [574, 294, 20, 18, null, '#c45435', { usePalette: true, balcony: true,  roofType: 1 }],
      [574, 316, 20, 18, null, '#a83e24', { usePalette: true, balcony: false, roofType: 0 }],
      // Northeast Tribunali pocket (x:722..762, y:248..270)
      [752, 242, 18, 18, null, '#c45435', { usePalette: true, balcony: true,  roofType: 1 }],
      // South-Central & South-East Old Town terrace (below piazza road, north of ruins/Plebiscito)
      [574, 430, 22, 18, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 0, loggia: true }],
      [598, 430, 22, 18, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 1 }],
      [622, 429, 20, 19, null, '#c45435', { usePalette: true, balcony: false, roofType: 3 }],
      [648, 429, 24, 19, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 2, loggia: true }],
      [708, 412, 22, 20, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 1 }],
      [732, 412, 22, 20, null, '#c45435', { usePalette: true, balcony: true,  roofType: 0, flag: true }],
      [756, 412, 18, 20, null, '#b84c30', { usePalette: true, balcony: false, roofType: 2 }]
    ];
    for (var dt = 0; dt < denseOldTown.length; dt++) {
      var db = denseOldTown[dt];
      drawNeapolitanHouse(ctx, db[0], db[1], db[2], db[3], db[4], db[5], db[6]);
    }

    // C. Traditional Market Stalls (Mercato Rionale striped canopies with citrus, tomatoes, ceramics)
    drawMarketCanopyStall(ctx, 678, 322, 16, 10, '#d63629', '#fff8eb', '#ffe033', '#ff5938');
    drawMarketCanopyStall(ctx, 678, 336, 16, 10, '#2a6cb0', '#fff8eb', '#5cc2cc', '#f2c94c');
    drawMarketCanopyStall(ctx, 580, 344, 14, 10, '#258c49', '#fff8eb', '#ffe033', '#e63946');
    drawMarketCanopyStall(ctx, 712, 434, 18, 9,  '#d4872a', '#fff8eb', '#e04398', '#ffe033');

    // D. Outdoor Bistro / Trattoria Cafe Tables & Striped Umbrellas around Piazza del Duomo
    drawCafeTableSet(ctx, 632, 356, '#d63629', '#ffffff');
    drawCafeTableSet(ctx, 648, 356, '#2a6cb0', '#ffffff');
    drawCafeTableSet(ctx, 640, 370, '#258c49', '#fff8eb');
    drawCafeTableSet(ctx, 660, 372, '#e86820', '#ffffff');
    drawCafeTableSet(ctx, 592, 374, '#d63629', '#fff8eb');
    drawCafeTableSet(ctx, 740, 436, '#2a6cb0', '#ffffff');

    // E. Parked Classic Fiat 500s & Vespa Scooters tucked along Piazza & Alleys
    drawFiat500(ctx, 616, 378, '#8fd6b8', true);  // Mint green Fiat 500
    drawFiat500(ctx, 686, 372, '#f5e6b3', false); // Butter-cream Fiat 500
    drawFiat500(ctx, 524, 290, '#d63629', true);  // Rosso Corsa Fiat 500
    drawFiat500(ctx, 750, 436, '#7ec4e8', false); // Azzurro Fiat 500
    drawVespaScooter(ctx, 582, 364, '#e63946');   // Red Vespa near pizzeria
    drawVespaScooter(ctx, 672, 366, '#38bdf8');   // Sky-blue Vespa near cafe
    drawVespaScooter(ctx, 696, 344, '#f5d442');   // Lemon-yellow Vespa by market
    drawVespaScooter(ctx, 628, 444, '#4ade80');

    /* PHASE2_ARCH_CITY_FX_BACKDROP_V2 */
    // F. Quartieri Spagnoli & West Old Town Dense Neighborhood (38 parametric townhouses in x:45..620, y:240..560)
    // All 38 lots verified >= 27.4px from RALLY_TRACK spline centerline with zero monument/ruin/water overlap!
    var qsAlleys = [
      [322, 300, 8, 96], [330, 415, 62, 6], [330, 435, 62, 6],
      [442, 480, 40, 5], [166, 486, 40, 5]
    ];
    for (var qa = 0; qa < qsAlleys.length; qa++) {
      var qal = qsAlleys[qa];
      rect(ctx, qal[0], qal[1], qal[2], qal[3], '#8f8375');
      for (var qx = qal[0] + 2; qx < qal[0] + qal[2] - 2; qx += 4) {
        rect(ctx, qx, qal[1] + 1, 2, 1, '#b5a998');
      }
    }
    // Connecting stone arches across Quartieri Spagnoli alleys
    drawAlleyConnectingArch(ctx, 320, 316, 10);
    drawAlleyConnectingArch(ctx, 320, 358, 10);
    drawAlleyConnectingArch(ctx, 348, 414, 10);
    drawAlleyConnectingArch(ctx, 442, 478, 10);

    var quartieriSpagnoliHouses = [
      // Spaccanapoli & Quartieri Spagnoli Central-West Quarter (x:304..395, y:284..456)
      [304, 284, 18, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 0 }],
      [324, 284, 15, 14, null, '#a83e24', { usePalette: true, balcony: false, roofType: 1 }],
      [344, 294, 17, 15, null, '#c45435', { usePalette: true, balcony: true,  roofType: 2 }],
      [304, 304, 19, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 3, awning: true }],
      [329, 314, 18, 16, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 0 }],
      [434, 314, 15, 14, null, '#c45435', { usePalette: true, balcony: false, roofType: 1 }],
      [309, 324, 17, 15, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 2 }],
      [329, 334, 19, 16, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 1, flag: true }],
      [309, 344, 16, 15, null, '#c45435', { usePalette: true, balcony: false, roofType: 0 }],
      [309, 364, 18, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 3 }],
      [329, 364, 15, 14, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 2 }],
      [309, 384, 16, 14, null, '#c45435', { usePalette: true, balcony: false, roofType: 1 }],
      [454, 394, 19, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 0, loggia: true }],
      [329, 399, 16, 15, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 2 }],
      [349, 399, 18, 16, null, '#c45435', { usePalette: true, balcony: true,  roofType: 1, awning: true }],
      [369, 399, 15, 14, null, '#b84c30', { usePalette: true, balcony: false, roofType: 0 }],
      [314, 419, 17, 15, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 3 }],
      [334, 419, 16, 14, null, '#c45435', { usePalette: true, balcony: true,  roofType: 0 }],
      [354, 419, 19, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 1, flag: true }],
      [379, 419, 16, 15, null, '#a83e24', { usePalette: true, balcony: false, roofType: 2 }],
      [319, 439, 18, 16, null, '#c45435', { usePalette: true, balcony: true,  roofType: 0 }],
      [339, 439, 15, 14, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 1 }],
      [359, 439, 17, 15, null, '#a83e24', { usePalette: true, balcony: false, roofType: 2 }],
      [379, 439, 16, 14, null, '#c45435', { usePalette: true, balcony: true,  roofType: 3 }],
      // Via Toledo / South Cultural Quarter (x:424..616, y:464..509)
      [424, 464, 19, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 0, loggia: true }],
      [449, 464, 16, 15, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 1 }],
      [469, 464, 18, 16, null, '#c45435', { usePalette: true, balcony: true,  roofType: 2, flag: true }],
      [424, 484, 17, 15, null, '#b84c30', { usePalette: true, balcony: false, roofType: 1 }],
      [444, 484, 16, 14, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 0 }],
      [464, 484, 19, 16, null, '#c45435', { usePalette: true, balcony: true,  roofType: 3, awning: true }],
      [579, 494, 15, 14, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 2 }],
      [599, 494, 17, 15, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 1 }],
      // West Coastal Hillside & Harbour Terrace Villas (x:144..245, y:309..545)
      [219, 309, 16, 15, null, '#c45435', { usePalette: true, balcony: true,  roofType: 0 }],
      [229, 329, 16, 14, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 1 }],
      [144, 379, 17, 15, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 2 }],
      [149, 479, 15, 14, null, '#c45435', { usePalette: true, balcony: false, roofType: 1 }],
      [169, 489, 16, 15, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 0 }],
      [189, 489, 18, 16, null, '#a83e24', { usePalette: true, balcony: true,  roofType: 3, flag: true }],
      [199, 509, 16, 14, null, '#c45435', { usePalette: true, balcony: true,  roofType: 1 }],
      [199, 529, 19, 16, null, '#b84c30', { usePalette: true, balcony: true,  roofType: 2, awning: true }]
    ];
    for (var qh = 0; qh < quartieriSpagnoliHouses.length; qh++) {
      var qb = quartieriSpagnoliHouses[qh];
      drawNeapolitanHouse(ctx, qb[0], qb[1], qb[2], qb[3], qb[4], qb[5], qb[6]);
    }
    // Small neighborhood props in Quartieri Spagnoli
    drawVespaScooter(ctx, 352, 412, '#e63946');
    drawVespaScooter(ctx, 446, 478, '#38bdf8');
    drawFiat500(ctx, 336, 456, '#f5e6b3', true);   // Mint Vespa on south terrace

    // -----------------------------------------------------------------------
    // 5. CAMPANIA COUNTRYSIDE (x: 255..495, y: 125..280)
    // -----------------------------------------------------------------------
    // Ordered Vineyard Trellis Rows (x: 418..466, y: 122..144 & x: 356..404, y: 170..196)
    var vineyards = [[416, 122, 50, 22], [354, 170, 50, 26]];
    for (var vg = 0; vg < vineyards.length; vg++) {
      var vx = vineyards[vg][0], vy = vineyards[vg][1], vw = vineyards[vg][2], vh = vineyards[vg][3];
      outlinedBox(ctx, vx, vy, vw, vh, '#6e563a', '#181310');
      for (var vr = vy + 3; vr < vy + vh - 2; vr += 4) {
        rect(ctx, vx + 2, vr, vw - 4, 2, '#3b7d3b');
        for (var vp = vx + 3; vp < vx + vw - 3; vp += 5) {
          rect(ctx, vp, vr - 1, 2, 3, '#5cab49');
          rect(ctx, vp + 2, vr + 1, 1, 1, '#582b6e'); // Purple Aglianico grape clusters
        }
      }
    }

    // Golden Wheat & Bright Sunflower Field + Red Tractor (x: 332..410, y: 120..140)
    outlinedBox(ctx, 332, 120, 78, 18, '#d9ad48', '#181310');
    for (var wf = 335; wf < 382; wf += 3) {
      rect(ctx, wf, 122, 1, 14, '#f0cc66');
    }
    // Sunflower patch on east half
    rect(ctx, 382, 121, 26, 16, '#467d38');
    for (var sfy = 123; sfy <= 133; sfy += 4) {
      for (var sfx = 384; sfx <= 404; sfx += 4) {
        rect(ctx, sfx, sfy, 3, 3, '#ffd22b');
        rect(ctx, sfx + 1, sfy + 1, 1, 1, '#4f2e18');
      }
    }
    // Red Farm Tractor at (348, 128)
    outlinedBox(ctx, 345, 125, 11, 7, '#d63024', '#181310');
    rect(ctx, 346, 123, 5, 3, '#e8f2f7');
    pixelCircle(ctx, 347, 132, 3, '#26282e', '#181310');
    pixelCircle(ctx, 354, 133, 2, '#26282e', '#181310');

    // Silvery Mediterranean Olive Grove (x: 314..352, y: 162..190)
    for (var oy = 166; oy <= 186; oy += 9) {
      for (var ox = 318; ox <= 346; ox += 11) {
        rect(ctx, ox, oy + 2, 2, 4, '#59422e');
        pixelCircle(ctx, ox + 1, oy, 4, '#7d9978', '#181310');
        rect(ctx, ox - 1, oy - 2, 3, 2, '#a8bfa2');
      }
    }

    // Bright Yellow Sorrento Lemon Orchard (Limonaia) Pergolas (x: 256..294, y: 208..236)
    outlinedBox(ctx, 256, 208, 38, 26, '#396e35', '#181310');
    for (var lmy = 212; lmy <= 230; lmy += 6) {
      rect(ctx, 258, lmy, 34, 1, '#8c623e'); // Chestnut pergola poles
      for (var lmx = 260; lmx <= 290; lmx += 5) {
        rect(ctx, lmx, lmy + 1, 3, 3, '#4e9142');
        rect(ctx, lmx + 1, lmy + 2, 2, 2, '#ffe033'); // Bright Sorrento lemons!
      }
    }

    // Hilltop Stone Windmill with Timber Sails at (x: 300, y: 168)
    outlinedBox(ctx, 294, 154, 12, 18, '#dfd3be', '#181310');
    rect(ctx, 298, 166, 4, 5, '#4a301e');
    fillPolyInt(ctx, [[293, 154], [300, 147], [307, 154]], '#b84c30');
    strokePolyInt(ctx, [[293, 154], [300, 147], [307, 154]], '#181310', true);
    // Crossed wooden windmill sails centered at (300, 156)
    pixelLine(ctx, 289, 145, 311, 167, '#181310', 2);
    pixelLine(ctx, 311, 145, 289, 167, '#181310', 2);
    pixelLine(ctx, 290, 146, 310, 166, '#f5ebd6', 1);
    pixelLine(ctx, 310, 146, 290, 166, '#f5ebd6', 1);

    // Rustic Cantina Stone Winery & Stacked Oak Barrels at (x: 485, y: 155 -> placed at 492..524, 134..158 clear of track 478,160!)
    drawNeapolitanHouse(ctx, 496, 134, 28, 22, '#cbb89d', '#a84329', { balcony: false });
    // Stacked oak wine barrels beside winery courtyard
    for (var br = 0; br < 4; br++) {
      outlinedBox(ctx, 497 + br * 6, 156, 5, 5, '#8c5832', '#181310');
      rect(ctx, 498 + br * 6, 158, 3, 1, '#454852');
    }

    // Fenced Green Masseria Sheep Pasture (x: 352..402, y: 214..252 — right alongside 338,242!)
    outlinedBox(ctx, 354, 216, 48, 36, '#5ea148', '#8c6642');
    // Post-and-rail wooden pasture fence
    for (var fp = 354; fp <= 402; fp += 6) {
      rect(ctx, fp, 215, 2, 3, '#181310');
      rect(ctx, fp, 250, 2, 3, '#181310');
    }
    // Stone Masseria sheep barn + 6 fluffy white pixel sheep
    outlinedBox(ctx, 386, 218, 14, 11, '#dfd2bc', '#181310');
    rect(ctx, 387, 217, 12, 3, '#b84c30');
    var sheepPts = [[361, 224], [371, 228], [364, 238], [377, 235], [388, 241], [373, 245]];
    for (var sh = 0; sh < sheepPts.length; sh++) {
      var sx2 = sheepPts[sh][0], sy2 = sheepPts[sh][1];
      outlinedBox(ctx, sx2, sy2, 6, 4, '#faf7f0', '#181310');
      rect(ctx, sx2 + 5, sy2 + 1, 2, 2, '#262220'); // Black sheep face
    }

    // Columnar Cypress Country Lane framing (418, 210)
    var cypressPts = [[394, 194], [386, 224], [468, 206], [446, 214], [466, 236], [396, 240]];
    for (var cy2 = 0; cy2 < cypressPts.length; cy2++) {
      drawCypress(ctx, cypressPts[cy2][0], cypressPts[cy2][1], 15);
    }

    // Phase 2: Campania Countryside Dry-Stone Retaining Walls (Muretti a Secco) & Terraced Groves
    // 1. NW Terraced Lemon, Olive & Vineyard Slopes (x: 246..326, y: 122..148 — clear of road & windmill)
    drawDryStoneWall(ctx, 246, 122, 80, true);
    drawDryStoneWall(ctx, 246, 134, 78, true);
    drawDryStoneWall(ctx, 246, 146, 46, true);
    drawDryStoneWall(ctx, 246, 122, 28, false);
    // Upper terrace (y: 125..133): Terraced Sorrento lemon trellises
    rect(ctx, 250, 126, 74, 8, '#396e35');
    for (var tlx = 252; tlx <= 320; tlx += 6) {
      rect(ctx, tlx, 127, 4, 5, '#4e9142');
      rect(ctx, tlx + 1, 128, 2, 2, '#ffe033'); // Bright terraced lemons
    }
    // Middle terrace (y: 137..145): Terraced Aglianico vineyard rows + olive saplings
    rect(ctx, 250, 138, 42, 8, '#6e563a');
    for (var tvx = 252; tvx <= 288; tvx += 5) {
      rect(ctx, tvx, 139, 3, 2, '#4b9444');
      rect(ctx, tvx + 1, 141, 1, 1, '#582b6e'); // Purple grapes
      rect(ctx, tvx, 143, 3, 2, '#3b7d3b');
    }
    for (var tox = 298; tox <= 322; tox += 10) {
      rect(ctx, tox, 141, 2, 3, '#59422e');
      pixelCircle(ctx, tox + 1, 139, 3, '#7d9978', '#181310');
      rect(ctx, tox, 137, 2, 1, '#a8bfa2');
    }
    // 2. East Countryside Stone-Walled Terraced Vineyard & Olive Grove (x: 446..504, y: 196..226)
    drawDryStoneWall(ctx, 446, 196, 56, true);
    drawDryStoneWall(ctx, 446, 210, 56, true);
    drawDryStoneWall(ctx, 446, 224, 56, true);
    drawDryStoneWall(ctx, 446, 196, 30, false);
    rect(ctx, 450, 200, 50, 10, '#6e563a');
    for (var evx = 452; evx <= 496; evx += 6) {
      rect(ctx, evx, 201, 4, 2, '#4b9444');
      rect(ctx, evx + 1, 203, 1, 1, '#582b6e');
      rect(ctx, evx, 206, 4, 2, '#3b7d3b');
      rect(ctx, evx + 2, 207, 1, 1, '#582b6e');
    }
    // Lower olive & lemon terrace + harvest crates & stone well
    for (var eox = 454; eox <= 492; eox += 12) {
      rect(ctx, eox, 217, 2, 4, '#59422e');
      pixelCircle(ctx, eox + 1, 215, 4, '#7d9978', '#181310');
      rect(ctx, eox, 213, 2, 1, '#a8bfa2');
    }
    // Stone farm well + terracotta wine amphorae
    pixelCircle(ctx, 496, 218, 3, '#cfc5b4', '#181310');
    rect(ctx, 495, 217, 2, 2, '#2d6a85');
    // 3. Dry-stone boundary walls framing existing sheep pasture & lower terrace
    drawDryStoneWall(ctx, 352, 202, 42, true);
    drawDryStoneWall(ctx, 356, 258, 56, true);
    // Wooden harvest crates with lemons & grapes beside stone wall
    outlinedBox(ctx, 360, 262, 6, 4, '#9c6a3e', '#181310');
    rect(ctx, 361, 263, 4, 2, '#ffe033');
    outlinedBox(ctx, 368, 262, 6, 4, '#9c6a3e', '#181310');
    rect(ctx, 369, 263, 4, 2, '#6d3587');

    // -----------------------------------------------------------------------
    // 6. COSTIERA AMALFITANA PASTEL CLIFF VILLAS & BOUGAINVILLEA (x: 95..255, y: 155..450)
    // -----------------------------------------------------------------------
    var cliffVillas = [
      [182, 192, 16, 15, '#f2c7a8', '#c45235'],
      [199, 196, 15, 15, '#f5df8c', '#b8482c'],
      [176, 250, 16, 15, '#eb9e8f', '#a83e24'],
      [194, 254, 16, 14, '#f2ece1', '#c45235'],
      [172, 316, 16, 15, '#bfe0c8', '#b8482c'],
      [189, 320, 16, 15, '#f5c49c', '#a83e24'],
      [168, 384, 16, 15, '#f5e296', '#c45235'],
      [186, 388, 16, 15, '#eb9c8a', '#b8482c']
    ];
    for (var cv = 0; cv < cliffVillas.length; cv++) {
      var v = cliffVillas[cv];
      drawNeapolitanHouse(ctx, v[0], v[1], v[2], v[3], v[4], v[5], { roofH: 4, balcony: true });
      // Cascading vivid magenta bougainvillea pergola vines
      rect(ctx, v[0] - 1, v[1] + v[3] - 2, 7, 3, '#2d6e36');
      rect(ctx, v[0],     v[1] + v[3] - 2, 5, 2, '#d93698');
    }

    // -----------------------------------------------------------------------
    // 7. COASTAL NATIONAL PARK SEA ARCH & FARO LIGHTHOUSE (x: 65..225, y: 450..650)
    // -----------------------------------------------------------------------
    // Natural Limestone Sea Arch at (x: 74, y: 560)
    fillPolyInt(ctx, [
      [62, 574], [65, 550], [76, 545], [90, 550], [92, 574]
    ], '#b5a48e');
    fillPolyInt(ctx, [
      [65, 550], [76, 545], [84, 554], [68, 562]
    ], '#d8cab4');
    strokePolyInt(ctx, [
      [62, 574], [65, 550], [76, 545], [90, 550], [92, 574]
    ], '#181310', true);
    // Open turquoise sea window right under the natural rock arch!
    pixelCircle(ctx, 76, 567, 7, '#4bc4cf', '#181310');
    rect(ctx, 70, 568, 13, 7, '#2a8ab0');
    rect(ctx, 69, 573, 15, 1, '#effafa');

    // Tall Red-and-White Striped Faro Lighthouse at (x: 105, y: 592)
    drawNeapolitanHouse(ctx, 84, 594, 16, 14, '#f5efe4', '#c45235', { roofH: 4 }); // V2: moved off WP#55 road (dist=33.4px)
    // Tapered striped lighthouse tower rising from y: 596 up to lantern at y: 560
    for (var lh = 0; lh < 30; lh++) {
      var lw = 10 - ((lh / 10) | 0);
      var lx = 105 - (lw >> 1);
      var stripeCol = (((lh / 5) | 0) & 1) ? '#f7f3eb' : '#d63224';
      rect(ctx, lx - 1, 594 - lh, lw + 2, 1, '#181310');
      rect(ctx, lx,     594 - lh, lw,     1, stripeCol);
      rect(ctx, lx + lw - 2, 594 - lh, 2, 1, (((lh / 5) | 0) & 1) ? '#cfc8bc' : '#9e1f16');
    }
    // Iron gallery balcony & glass lantern cupola
    outlinedBox(ctx, 100, 562, 11, 3, '#383d47', '#181310');
    outlinedBox(ctx, 102, 557, 7,  6, '#fff4a3', '#181310');
    fillPolyInt(ctx, [[101, 557], [105, 553], [110, 557]], '#d63224');
    strokePolyInt(ctx, [[101, 557], [105, 553], [110, 557]], '#181310', true);

    // -----------------------------------------------------------------------
    // 8. PORTO PESCATORI FISHING HARBOR (x: 230..498, y: 510..674)
    // -----------------------------------------------------------------------
    // West Red & East Green Harbor Breakwater Navigation Beacons
    outlinedBox(ctx, 240, 658, 8, 9, '#d63224', '#181310');
    rect(ctx, 242, 655, 4, 3, '#ff6b5e');
    outlinedBox(ctx, 479, 658, 8, 9, '#258c49', '#181310');
    rect(ctx, 481, 655, 4, 3, '#5eff96');

    // Moored Wooden Gozzo Fishing Boats & Sleek White Motor Yachts alongside piers
    drawGozzoBoat(ctx, 260, 624, '#2468a8', true);
    drawGozzoBoat(ctx, 298, 628, '#d63829', true);
    drawGozzoBoat(ctx, 326, 638, '#2b8f56', true);
    drawGozzoBoat(ctx, 372, 625, '#e08b28', true);
    // Sleek white motor yacht moored near east pier
    outlinedBox(ctx, 444, 626, 24, 8, '#f7f5f0', '#181310');
    outlinedBox(ctx, 450, 623, 12, 5, '#ffffff', '#181310');
    rect(ctx, 452, 624, 8, 2, '#2d5c8a');

    // Red-Brick Harbor Warehouses forming the tight Dockside Chicane (around 332,525 -> 405,525)
    // North warehouse block (above y=525 track)
    outlinedBox(ctx, 318, 484, 96, 22, '#a84732', '#181310');
    for (var wh = 0; wh < 3; wh++) {
      var wx2 = 320 + wh * 31;
      fillPolyInt(ctx, [[wx2, 484], [wx2 + 15, 476], [wx2 + 30, 484]], '#6e3b2e');
      strokePolyInt(ctx, [[wx2, 484], [wx2 + 15, 476], [wx2 + 30, 484]], '#181310', true);
      outlinedBox(ctx, wx2 + 10, 494, 10, 12, '#3b424d', '#181310');
    }
    // Inner chicane island brick warehouse (tucked cleanly inside [332,525]-[405,525]-[440,580]-[298,572] loop!)
    outlinedBox(ctx, 352, 544, 38, 20, '#b54f38', '#181310');
    fillPolyInt(ctx, [[351, 544], [371, 536], [391, 544]], '#784032');
    strokePolyInt(ctx, [[351, 544], [371, 536], [391, 544]], '#181310', true);
    rect(ctx, 360, 553, 8, 10, '#363c45');
    rect(ctx, 374, 553, 8, 10, '#363c45');

    // Antica Pescheria Striped Fish Market Awnings & Crushed-Ice Stalls (x: 344, y: 590)
    outlinedBox(ctx, 344, 590, 22, 8, '#3074b5', '#181310');
    for (var fa = 0; fa < 20; fa += 4) {
      rect(ctx, 345 + fa, 591, 2, 6, '#f7f4ed');
    }
    // Drying indigo fishing nets & stacked dockside crates (matching collider [438, 608, 18, 8])
    outlinedBox(ctx, 376, 588, 16, 4, '#2a5680', '#181310'); // Drying net rack
    outlinedBox(ctx, 438, 608, 9,  7, '#ba884c', '#181310');
    outlinedBox(ctx, 447, 609, 8,  6, '#a3733b', '#181310');

    // Tall Yellow Lattice Harbor Cargo Crane at (x: 432, y: 544, clear of track!)
    outlinedBox(ctx, 428, 540, 12, 12, '#525763', '#181310');
    outlinedBox(ctx, 430, 532, 8,  9,  '#f2b629', '#181310');
    pixelLine(ctx, 434, 532, 418, 514, '#181310', 3);
    pixelLine(ctx, 434, 532, 418, 514, '#f2b629', 1);
    pixelLine(ctx, 419, 515, 419, 528, '#181310', 1);
  }

  // =========================================================================
  // PASS 2D: Mediterranean Forest & Maquis Scattering (FoliageKit + Accents)
  // =========================================================================

  function renderFoliage(ctx, mask, cfg, kits) {
    var palette = (cfg && cfg.palette) || {};
    var canScatter = kits && kits.FoliageKit && typeof kits.FoliageKit.scatterCluster === 'function';

    var clusters = [
      // Monte Faito dense umbrella pine & alpine conifer forest
      { x: 830,  y: 118, w: 155, h: 32,  count: 26, mix: ['pine', 'conifer', 'cypress'] },
      { x: 1028, y: 124, w: 110, h: 24,  count: 14, mix: ['pine', 'conifer'] },
      { x: 876,  y: 186, w: 138, h: 16,  count: 4,  mix: ['cypress', 'pine'] },
      { x: 1080, y: 175, w: 100, h: 125, count: 32, mix: ['pine', 'conifer'] },
      { x: 1222, y: 244, w: 54,  h: 96,  count: 14, mix: ['pine', 'conifer'] },
      // Campania hills, Caserta & Alberobello borders
      { x: 248,  y: 118, w: 78,  h: 34,  count: 16, mix: ['cypress', 'broadleaf', 'pine'] },
      { x: 504,  y: 168, w: 62,  h: 82,  count: 18, mix: ['cypress', 'pine', 'broadleaf'] },
      { x: 304,  y: 268, w: 54,  h: 64,  count: 16, mix: ['pine', 'broadleaf', 'cypress'] },
      // Parco Nazionale coastal maquis & Southern heritage hills
      { x: 88,   y: 452, w: 64,  h: 58,  count: 16, mix: ['pine', 'broadleaf'] },
      { x: 150,  y: 564, w: 74,  h: 36,  count: 14, mix: ['pine', 'broadleaf'] },
      { x: 248,  y: 454, w: 135, h: 52,  count: 24, mix: ['pine', 'cypress', 'broadleaf'] },
      { x: 960,  y: 365, w: 34,  h: 55,  count: 3,  mix: ['cypress', 'pine'] },
      { x: 430,  y: 122, w: 138, h: 82,  count: 22, mix: ['cypress', 'pine', 'broadleaf'] },
      { x: 345,  y: 318, w: 102, h: 56,  count: 16, mix: ['pine', 'broadleaf', 'cypress'] },
      { x: 446,  y: 422, w: 116, h: 92,  count: 22, mix: ['pine', 'cypress', 'broadleaf'] },
      { x: 756,  y: 278, w: 22,  h: 60,  count: 2,  mix: ['cypress'] },
      { x: 196,  y: 484, w: 88,  h: 44,  count: 14, mix: ['pine', 'broadleaf'] }
    ];

    for (var i = 0; i < clusters.length; i++) {
      var cl = clusters[i];
      if (canScatter) {
        kits.FoliageKit.scatterCluster(
          ctx,
          cl.x,
          cl.y,
          cl.w,
          cl.h,
          cl.count,
          { speciesMix: cl.mix, palette: palette },
          mask
        );
      } else {
        // Crisp 16-bit native fallback if FoliageKit is absent in standalone tests
        for (var k = 0; k < cl.count; k++) {
          var tx = cl.x + (hash2i(i * 97 + k, 13) % cl.w);
          var ty = cl.y + (hash2i(i * 97 + k, 29) % cl.h);
          if (!mask.isBlocked(tx, ty, ['road', 'water', 'building'])) {
            if ((k % 4) === 0) drawCypress(ctx, tx, ty, 14);
            else drawUmbrellaPine(ctx, tx, ty, 0.9);
          }
        }
      }
    }

    // Signature hand-placed framing umbrella pines & cypresses at scenic overlooks
    var heroPines = [
      [888, 138], [972, 136], [1042, 198],
      [212, 506], [262, 500], [548, 476]
    ];
    for (var hp = 0; hp < heroPines.length; hp++) {
      var px = heroPines[hp][0], py = heroPines[hp][1];
      if (!mask.isBlocked(px, py, ['road', 'water'])) {
        drawUmbrellaPine(ctx, px, py, 1.0);
      }
    }
  }

  // =========================================================================
  // PASS 3: Overpasses, Roman Aqueduct Arcade, Tunnel Caps, Start/Finish Gantries
  //         & Fluttering Neapolitan Overhead Laundry Lines
  // =========================================================================

  function renderOverpassesAndGantries(ctx, kits) {
    var hasFont = kits && kits.PixelFont && typeof kits.PixelFont.drawText === 'function';

    // 1. 2-Tier Roman Stone Aqueduct (Acquedotto Romano) Upper Arcade over Track at (688, 170)
    // Spans cleanly from west pier (x:660) across the cobble road to east pier (x:718)
    outlinedBox(ctx, 658, 152, 62, 7, '#d8cab2', '#181310');
    rect(ctx, 660, 153, 58, 2, '#52a8bf'); // Flowing Roman water channel on top!
    // Upper tier small arches
    for (var ua = 663; ua <= 711; ua += 8) {
      rect(ctx, ua, 155, 4, 3, '#3b322a');
    }
    // Lower tier monumental triple arches straddling the rally road
    outlinedBox(ctx, 660, 158, 58, 5, '#c7b79e', '#181310');
    outlinedBox(ctx, 660, 162, 9,  18, '#b5a48b', '#181310');
    outlinedBox(ctx, 709, 162, 9,  18, '#b5a48b', '#181310');
    // Arch spandrel keystones above the road
    rect(ctx, 686, 158, 5, 4, '#efe5d3');

    // 2. Mountain Rock Tunnel Masonry Portal & Cliff Cap over (838, 176)
    fillPolyInt(ctx, [
      [818, 156], [858, 154], [864, 192], [814, 194]
    ], '#6e6459');
    fillPolyInt(ctx, [
      [820, 156], [854, 154], [850, 170], [822, 172]
    ], '#557542'); // Pine turf crowning tunnel roof
    // Masonry portal rings on east & west mouths
    outlinedBox(ctx, 815, 161, 6, 28, '#9e9182', '#181310');
    outlinedBox(ctx, 856, 159, 6, 28, '#9e9182', '#181310');
    strokePolyInt(ctx, [[818, 156], [858, 154], [864, 192], [814, 194]], '#181310', true);

    // 3. Grotta Amalfi Limestone Cliff Tunnel Overhang over (162, 298)
    fillPolyInt(ctx, [
      [146, 282], [180, 280], [184, 312], [144, 314]
    ], '#9e8e78');
    ditherBand(ctx, 148, 283, 30, 8, '#5f8244', '#9e8e78', 2);
    outlinedBox(ctx, 145, 286, 5, 24, '#c7b8a1', '#181310');
    outlinedBox(ctx, 177, 284, 5, 24, '#c7b8a1', '#181310');
    // Hanging magenta bougainvillea vines over tunnel mouths
    rect(ctx, 150, 285, 8, 3, '#d93698');
    rect(ctx, 168, 284, 8, 3, '#d93698');

    // 4. Porta Antica Old Town Gate Arch (682, 252) & West Citadel Arch (462, 268)
    outlinedBox(ctx, 666, 244, 32, 7, '#c9b89e', '#181310');
    outlinedBox(ctx, 665, 241, 7,  16, '#b3a188', '#181310');
    outlinedBox(ctx, 692, 241, 7,  16, '#b3a188', '#181310');

    outlinedBox(ctx, 446, 260, 32, 7, '#c9b89e', '#181310');
    outlinedBox(ctx, 445, 257, 7,  16, '#b3a188', '#181310');
    outlinedBox(ctx, 472, 257, 7,  16, '#b3a188', '#181310');

    // 5. Overhead Fluttering Neapolitan Laundry Lines across Vicolo Bucato (482, 362) & Via dei Tribunali (748, 302)
    var laundrySpans = [
      [466, 356, 498, 358],
      [468, 366, 500, 364],
      [732, 298, 764, 300],
      [732, 308, 764, 306]
    ];
    var clothCols = ['#ffffff', '#e85248', '#52a8e8', '#ffe066', '#85d68a'];
    for (var ls = 0; ls < laundrySpans.length; ls++) {
      var lx0 = laundrySpans[ls][0], ly0 = laundrySpans[ls][1];
      var lx1 = laundrySpans[ls][2], ly1 = laundrySpans[ls][3];
      pixelLine(ctx, lx0, ly0, lx1, ly1, '#181310', 1);
      for (var cl = 4; cl < lx1 - lx0 - 4; cl += 6) {
        var cx = lx0 + cl;
        var cy = ly0 + (((ly1 - ly0) * cl / (lx1 - lx0)) | 0) + 1;
        rect(ctx, cx, cy, 4, 4, '#181310');
        rect(ctx, cx + 1, cy, 2, 3, clothCols[(cl + ls) % clothCols.length]);
      }
    }

    // 6. Racing START PODIUM GANTRY ARCH over (605, 592)
    outlinedBox(ctx, 599, 571, 5, 8, '#283040', '#181310'); // North gantry leg
    outlinedBox(ctx, 599, 603, 5, 8, '#283040', '#181310'); // South gantry leg
    outlinedBox(ctx, 596, 571, 18, 10, '#e88b48', '#181310'); // Overhead Start Banner
    rect(ctx, 597, 572, 16, 2, '#258c49');
    rect(ctx, 597, 578, 16, 2, '#d63224');
    // Countdown start lights (Red - Amber - Green)
    rect(ctx, 601, 581, 2, 2, '#ff3b30');
    rect(ctx, 604, 581, 2, 2, '#ffcc00');
    rect(ctx, 607, 581, 2, 2, '#34c759');

    // 7. Racing FLYING FINISH CHECKERED GANTRY over (530, 592)
    outlinedBox(ctx, 524, 571, 5, 8, '#283040', '#181310');
    outlinedBox(ctx, 524, 603, 5, 8, '#283040', '#181310');
    outlinedBox(ctx, 519, 571, 22, 9, '#1e222b', '#181310');
    for (var ck = 0; ck < 20; ck += 2) {
      rect(ctx, 520 + ck, 572, 2, 2, (ck & 2) ? '#ffffff' : '#181310');
      rect(ctx, 520 + ck, 577, 2, 2, (ck & 2) ? '#181310' : '#ffffff');
    }

    // 8. Autostrada A3 Overhead Green Highway Truss Sign at (x: 968, y: 610..644)
    outlinedBox(ctx, 965, 607, 4, 6, '#8f96a3', '#181310');
    outlinedBox(ctx, 965, 641, 4, 6, '#8f96a3', '#181310');
    outlinedBox(ctx, 954, 607, 28, 9, '#1e7d42', '#181310');

    // 9. Crisp Header / Service Park Stage Sign via kits.PixelFont.drawText when available
  }

  // =========================================================================
  // SOUTHEAST SIGNATURE CLIFFSIDE VILLAGE (x: 1138..1278, y: 508..668)
  // Amalfi / Positano / Polignano-inspired cascading pastel cliff town plunging
  // into turquoise sea grottoes, crowned by a majolica-domed baroque church!
  // =========================================================================
  function renderSoutheastCliffVillage(ctx) {
    // 1. Stratified Mediterranean Limestone Cliff Promontory plunging into sea (x: 1142..1278, y: 516..656)
    fillPolyInt(ctx, [
      [1146, 542], [1166, 514], [1278, 508], [1278, 654],
      [1238, 658], [1192, 652], [1152, 636], [1138, 592]
    ], '#9e8e78');
    // Sunlit upper limestone plateau & stepped coastal rock ledges
    fillPolyInt(ctx, [
      [1152, 540], [1174, 516], [1276, 512], [1276, 616], [1156, 614]
    ], '#b8a890');
    // Horizontal stratified rock strata + vertical cliff fissure shading
    for (var ly = 532; ly <= 646; ly += 8) {
      var lx0 = ly < 600 ? (1146 + ((ly - 532) >> 3) * 2) : (1152 + ((ly - 600) >> 2) * 2);
      var lw = 1278 - lx0;
      rect(ctx, lx0, ly, lw, 2, '#786958');
      rect(ctx, lx0 + 2, ly + 2, lw - 2, 1, '#181310');
      rect(ctx, lx0 + 2, ly + 3, lw - 4, 3, '#cbbca4');
    }
    // Deep cliffside shadows & lush coastal maquis vegetation clinging to crevices
    for (var cr = 0; cr < 7; cr++) {
      var crx = 1152 + cr * 18;
      var cry = 626 + ((cr & 1) ? 4 : -2);
      rect(ctx, crx, cry, 8, 12, '#695b4b');
      rect(ctx, crx + 2, cry - 3, 7, 4, '#3d6e3a');
      rect(ctx, crx + 3, cry - 2, 4, 2, '#5a9448');
    }

    // 2. Turquoise Sea Grottoes, White Crashing Surf & Pocket Pebble Cove below cliff (y: 636..668)
    for (var gx = 1138; gx < 1278; gx += 2) {
      var waveY = 648 + Math.round(Math.sin((gx - 1138) * 0.05) * 6);
      rect(ctx, gx, waveY + 6, 2, 10, '#246d99');
      rect(ctx, gx, waveY + 2, 2, 6, '#3d99ad');
      rect(ctx, gx, waveY - 1, 2, 4, '#66c9c4');
      rect(ctx, gx, waveY - 2, 2, 2, '#eefafa'); // crashing white foam
    }
    // 2 Carved Natural Cliff Sea Caves / Grottoes at waterline
    pixelCircle(ctx, 1206, 646, 7, '#1b496e', '#181310');
    rect(ctx, 1200, 646, 13, 6, '#2e8fb0');
    rect(ctx, 1202, 648, 9, 3, '#6ee7e7');
    pixelCircle(ctx, 1252, 648, 6, '#1b496e', '#181310');
    rect(ctx, 1247, 648, 11, 5, '#2e8fb0');
    rect(ctx, 1249, 650, 7, 2, '#6ee7e7');

    // Tiny Pocket Golden Pebble Cove & Stone Pier on SW base of cliff (x: 1144..1188, y: 630..648)
    fillPolyInt(ctx, [
      [1146, 632], [1186, 634], [1182, 646], [1148, 644]
    ], '#e8d4ad');
    rect(ctx, 1146, 644, 38, 2, '#eefafa');
    drawParasol(ctx, 1160, 638, '#e04838', '#ffffff');
    drawParasol(ctx, 1174, 640, '#2d7ec4', '#ffe46b');
    drawGozzoBoat(ctx, 1154, 656, '#d9483b', true);
    drawGozzoBoat(ctx, 1222, 658, '#2979b8', true);

    // 3. Winding Whitewashed Cliffside Stone Stairways & Terraced Balustrades
    pixelLine(ctx, 1164, 632, 1192, 606, '#e6dac4', 4);
    pixelLine(ctx, 1192, 606, 1172, 580, '#e6dac4', 4);
    pixelLine(ctx, 1172, 580, 1208, 558, '#e6dac4', 4);
    pixelLine(ctx, 1208, 558, 1236, 536, '#e6dac4', 3);
    for (var st = 0; st < 16; st++) {
      rect(ctx, 1166 + st * 2, 630 - st * 2, 3, 1, '#8c7d6b');
    }

    // 4. 5 Cascading Tiers of Pastel Southern Italian Cliff Houses (back-to-front Y-sorted!)
    drawNeapolitanHouse(ctx, 1174, 512, 18, 17, '#f5e298', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1194, 510, 20, 18, '#f2b8a0', '#b8482c', { roofH: 5, balcony: true, flag: true });
    drawNeapolitanHouse(ctx, 1244, 512, 18, 17, '#f5ece0', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1262, 514, 15, 16, '#eb947a', '#a83e24', { roofH: 4, balcony: true });

    drawNeapolitanHouse(ctx, 1154, 532, 18, 18, '#f0c89c', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1174, 534, 19, 18, '#c8e0cc', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1242, 534, 20, 18, '#f5dc82', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1262, 536, 15, 17, '#f2ece1', '#c45235', { roofH: 4 });

    // ICONIC POSITANO-STYLE MAJOLICA-DOMED CLIFFSIDE CHURCH (x: 1202..1236, y: 522..562)
    outlinedBox(ctx, 1204, 540, 28, 20, '#f7f0e2', '#181310');
    rect(ctx, 1205, 541, 26, 2, '#fff9ed');
    rect(ctx, 1212, 549, 12, 10, '#dfd2bc');
    rect(ctx, 1215, 551, 6, 8, '#4a2e1d');
    rect(ctx, 1216, 544, 4, 4, '#2a4a6e');
    rect(ctx, 1217, 545, 2, 2, '#ffd86b');
    pixelCircle(ctx, 1218, 536, 9, '#e6b835', '#181310');
    for (var dy = -7; dy <= 4; dy += 2) {
      for (var dx = -7; dx <= 7; dx += 2) {
        if (dx * dx + dy * dy <= 60) {
          rect(ctx, 1218 + dx, 536 + dy, 2, 2, (((dx + dy) >> 1) & 1) ? '#2e8b57' : '#f2c94c');
        }
      }
    }
    rect(ctx, 1217, 524, 3, 3, '#fff4cc');
    rect(ctx, 1218, 522, 1, 3, '#d4af37');
    outlinedBox(ctx, 1232, 526, 9, 34, '#f2e8d5', '#181310');
    rect(ctx, 1234, 530, 5, 6, '#261e18');
    rect(ctx, 1236, 532, 2, 3, '#d4a338');
    rect(ctx, 1231, 524, 11, 2, '#c45235');

    // Tier 3 (Mid-Cliff Cascading Pastel Houses — y: 556..584)
    drawNeapolitanHouse(ctx, 1146, 558, 17, 18, '#eb947a', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1165, 560, 19, 18, '#f5ece0', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1186, 562, 18, 18, '#f5dc82', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1226, 562, 19, 18, '#f2b8a0', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1247, 560, 18, 18, '#e8a86b', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1265, 562, 13, 17, '#f5ece0', '#b8482c', { roofH: 4 });

    // Tier 4 (Lower Cliff Overhang Houses & Arched Sea-View Loggias — y: 584..612)
    drawNeapolitanHouse(ctx, 1152, 586, 18, 18, '#f5e298', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1172, 588, 20, 19, '#f2b8a0', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1194, 586, 20, 19, '#f5ece0', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1216, 588, 18, 18, '#c8e0cc', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1236, 586, 20, 19, '#eb947a', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 1258, 588, 18, 18, '#f5dc82', '#c45235', { roofH: 5, balcony: true });

    // Tier 5 (Waterfront Cliffside Restaurant Terrace & Whitewashed Belvedere — y: 610..630)
    outlinedBox(ctx, 1184, 614, 72, 12, '#e6dac4', '#181310');
    rect(ctx, 1185, 615, 70, 2, '#fff9ed');
    for (var la = 1188; la <= 1248; la += 8) {
      rect(ctx, la, 619, 5, 6, '#362d24');
      rect(ctx, la + 1, 620, 3, 4, '#594b3d');
    }
    drawParasol(ctx, 1196, 612, '#d9382e', '#ffffff');
    drawParasol(ctx, 1216, 612, '#2d7ec4', '#ffe46b');
    drawParasol(ctx, 1238, 612, '#2e9468', '#ffffff');

    // 5. Lush Cascading Bougainvillea Vines, Sorrento Lemon Pergolas & Coastal Cypresses
    var bougPts = [[1162, 554], [1184, 578], [1222, 578], [1246, 582], [1202, 608], [1254, 608], [1170, 610]];
    for (var bi = 0; bi < bougPts.length; bi++) {
      var bx = bougPts[bi][0], by = bougPts[bi][1];
      rect(ctx, bx, by, 8, 4, '#286632');
      rect(ctx, bx + 1, by, 6, 3, '#d93698');
      rect(ctx, bx + 2, by + 1, 3, 2, '#ff6ec7');
    }
    rect(ctx, 1192, 530, 10, 6, '#2f6e33');
    rect(ctx, 1194, 532, 2, 2, '#ffe44d');
    rect(ctx, 1198, 533, 2, 2, '#ffe44d');
    drawCypress(ctx, 1146, 554, 15);
    drawCypress(ctx, 1152, 532, 14);
    drawCypress(ctx, 1268, 526, 15);
    drawUmbrellaPine(ctx, 1164, 514, 0.85);
  }

  // =========================================================================
  // GLOBAL BUILDING & LANDMARK MICRO-DETAIL POLISH PASS
  // =========================================================================
  function renderAllLandmarksMicroDetailPolish(ctx) {
    // 1. Castel Nuovo [453, 534, 46, 38] — Battlement crenellations, Triumphal Arch relief & crimson banners
    var cnTowers = [456, 466, 482, 492];
    for (var ct = 0; ct < cnTowers.length; ct++) {
      var tx = cnTowers[ct];
      rect(ctx, tx, 534, 2, 2, '#8c867e');
      rect(ctx, tx + 4, 534, 2, 2, '#8c867e');
      rect(ctx, tx + 2, 528, 1, 6, '#181310');
      rect(ctx, tx + 3, 528, 4, 2, '#d63224');
      rect(ctx, tx + 3, 530, 3, 1, '#f2c94c');
    }
    rect(ctx, 473, 544, 6, 1, '#ffffff');
    rect(ctx, 474, 552, 4, 1, '#f2e6cf');
    rect(ctx, 471, 560, 1, 2, '#ffae42');
    rect(ctx, 480, 560, 1, 2, '#ffae42');

    // 2. Piazza del Plebiscito [705, 454, 68, 36] — Gilded dome ribs, cross finial & equestrian statues
    rect(ctx, 738, 451, 2, 4, '#f2c94c');
    rect(ctx, 735, 457, 8, 1, '#e8dac2');
    rect(ctx, 725, 480, 4, 3, '#efe3cf');
    rect(ctx, 726, 477, 2, 3, '#3b4a42');
    rect(ctx, 749, 480, 4, 3, '#efe3cf');
    rect(ctx, 750, 477, 2, 3, '#3b4a42');

    // 3. Reggia di Caserta [788, 224, 66, 46] — Crisp rhythmic palace window highlights & fountain sparkle
    for (var rx = 794; rx <= 846; rx += 5) {
      rect(ctx, rx, 238, 2, 2, '#bce3f5');
      rect(ctx, rx, 244, 2, 2, '#bce3f5');
    }
    rect(ctx, 819, 222, 4, 2, '#f2c94c');
    rect(ctx, 820, 258, 2, 8, '#a5f3fc');
    rect(ctx, 818, 265, 6, 2, '#eefafa');

    // 4. Alberobello Trulli [368, 276, 59, 43] — Whitewashed roof pinnacles & folk symbols
    var trulliTops = [[378, 282], [394, 280], [410, 284], [386, 298], [404, 300], [418, 298]];
    for (var tr = 0; tr < trulliTops.length; tr++) {
      var tpx = trulliTops[tr][0], tpy = trulliTops[tr][1];
      rect(ctx, tpx, tpy - 2, 2, 2, '#ffffff');
      rect(ctx, tpx, tpy + 3, 2, 1, '#f5efe4');
    }

    // 5. Castel del Monte [1023, 238, 49, 40] — Gothic bifora windows & sunlit octagonal parapet
    rect(ctx, 1036, 240, 22, 1, '#fff6e4');
    rect(ctx, 1043, 248, 3, 4, '#241d16');
    rect(ctx, 1048, 248, 3, 4, '#241d16');
    rect(ctx, 1044, 249, 1, 2, '#82c8eb');
    rect(ctx, 1049, 249, 1, 2, '#82c8eb');

    // 6. Centro Storico Duomo Cathedral & Clock Tower — Gilded bell & stained-glass sparkle
    rect(ctx, 757, 356, 3, 4, '#f2c94c');
    rect(ctx, 638, 316, 4, 4, '#ff6b6b');
    rect(ctx, 639, 317, 2, 2, '#ffe066');

    // 7. Faro Lighthouse (105, 560..596) — Crisp lantern gallery rail & brass dome finial
    rect(ctx, 101, 564, 9, 1, '#181310');
    rect(ctx, 102, 563, 7, 1, '#f7f3eb');
    rect(ctx, 105, 558, 1, 3, '#f2c94c');
  }


  // =========================================================================
  // EXPANDED CENTRO STORICO SOUTH QUARTER (freed by routing road to the north!)
  // Wide sunlit cobbled piazzetta, 16+ varied townhouses, Baroque fountain,
  // Mercato street market stalls, neighborhood domed chapel & outdoor cafes!
  // =========================================================================
  function renderExpandedCentroStoricoSouth(ctx) {
    // 1. Wide unified Neapolitan volcanic basalt & travertine pedestrian plaza (x: 472..748, y: 368..444)
    outlinedBox(ctx, 474, 370, 272, 72, '#c9b79e', '#181310');
    rect(ctx, 476, 372, 268, 68, '#d4c3aa');
    // Subtle cobbled paving pattern across expanded piazzetta
    for (var py = 374; py < 438; py += 6) {
      for (var px = 478; px < 742; px += 10) {
        rect(ctx, px + ((py >> 1) & 3), py, 6, 1, '#baa68c');
      }
    }
    // Pedestrian stone walkway connecting Piazza del Duomo smoothly down to south quarter
    rect(ctx, 594, 362, 44, 78, '#dfd2bc');
    rect(ctx, 596, 362, 40, 78, '#e8dcc6');

    // 2. Central Baroque Stone Fountain (Fontana della Sirena) at (616, 406)
    pixelCircle(ctx, 616, 406, 14, '#e6dac4', '#181310');
    pixelCircle(ctx, 616, 406, 11, '#4bb8c4', '#181310');
    pixelCircle(ctx, 616, 406, 7, '#2882a6', null);
    pixelCircle(ctx, 616, 406, 3, '#f5efe4', '#181310');
    rect(ctx, 615, 400, 2, 5, '#eefafa'); // sparkling central water jet
    rect(ctx, 612, 404, 8, 1, '#bfeef2');

    // 3. Bustling Mercato di Napoli (5 Colorful Striped Street Market Stalls, x: 528..588, y: 396..418)
    var stallCols = ['#d9382e', '#2e8b57', '#e69d28', '#2a6cb0', '#c44b8a'];
    for (var ms = 0; ms < 5; ms++) {
      var sx = 528 + ms * 12;
      var sy = 398 + ((ms & 1) ? 4 : 0);
      outlinedBox(ctx, sx, sy, 10, 10, '#6e4a2e', '#181310');
      for (var st = 0; st < 8; st += 2) {
        rect(ctx, sx + 1 + st, sy + 1, 1, 4, stallCols[ms]);
        rect(ctx, sx + 2 + st, sy + 1, 1, 4, '#fff8eb');
      }
      // Fresh Mediterranean produce crates (lemons, tomatoes, greens)
      rect(ctx, sx + 2, sy + 6, 2, 2, '#ffe033');
      rect(ctx, sx + 5, sy + 6, 3, 2, '#e63946');
    }

    // 4. Sunlit Outdoor Trattoria Cafe Tables & Striped Umbrellas flanking fountain
    var cafeParasols = [[594, 392], [638, 394], [644, 412], [590, 414], [662, 404]];
    for (var cp = 0; cp < cafeParasols.length; cp++) {
      drawParasol(ctx, cafeParasols[cp][0], cafeParasols[cp][1], (cp & 1) ? '#d9382e' : '#2a6cb0', '#ffffff');
    }

    // 5. Neighborhood Domed Chapel & Campanile (Chiesa di San Gregorio, x: 682..714, y: 374..406)
    outlinedBox(ctx, 684, 384, 26, 20, '#f7f0e2', '#181310');
    rect(ctx, 685, 385, 24, 2, '#fff9ed');
    rect(ctx, 694, 395, 6, 8, '#4a2e1d'); // arched wooden chapel door
    rect(ctx, 695, 388, 4, 4, '#2a4a6e'); // rose window
    rect(ctx, 696, 389, 2, 2, '#ffd86b');
    pixelCircle(ctx, 697, 380, 8, '#3f8a74', '#181310'); // verdigris copper baroque dome
    rect(ctx, 696, 370, 2, 3, '#f2c94c'); // gilded cupola cross
    outlinedBox(ctx, 710, 372, 8, 32, '#f2e8d5', '#181310'); // bell tower
    rect(ctx, 712, 376, 4, 5, '#261e18');
    rect(ctx, 713, 378, 2, 2, '#f2c94c');

    // 6. 16 Richly Varied Multi-Story Neapolitan Townhouses framing the expanded town blocks!
    // West expanded block (x: 476..522, y: 372..438)
    drawNeapolitanHouse(ctx, 478, 372, 20, 20, '#f2b8a0', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 500, 374, 20, 19, '#f5dc82', '#b8482c', { roofH: 5, balcony: true, flag: true });
    drawNeapolitanHouse(ctx, 478, 396, 21, 20, '#f5ece0', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 501, 398, 20, 19, '#eb947a', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 478, 419, 22, 20, '#e8a86b', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 502, 420, 20, 19, '#c8e0cc', '#c45235', { roofH: 5, balcony: true });

    // South expanded boulevard townhouses (x: 526..742, y: 418..442)
    drawNeapolitanHouse(ctx, 526, 420, 20, 20, '#f5e298', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 548, 420, 22, 20, '#f2b8a0', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 572, 420, 20, 20, '#f5ece0', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 642, 420, 20, 20, '#eb947a', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 664, 420, 22, 20, '#f5dc82', '#b8482c', { roofH: 5, balcony: true, flag: true });
    drawNeapolitanHouse(ctx, 688, 420, 20, 20, '#f5ece0', '#a83e24', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 710, 420, 20, 20, '#e8a86b', '#c45235', { roofH: 5, balcony: true });

    // East expanded block (x: 720..744, y: 372..418)
    drawNeapolitanHouse(ctx, 720, 372, 22, 21, '#f2b8a0', '#b8482c', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 720, 396, 22, 21, '#c8e0cc', '#c45235', { roofH: 5, balcony: true });
    drawNeapolitanHouse(ctx, 658, 376, 22, 20, '#f5e298', '#a83e24', { roofH: 5, balcony: true });

    // 7. Parked Classic Fiat 500s, Pastel Vespa Scooters & Potted Lemon Trees
    var fiats = [[526, 386, '#d9382e'], [668, 412, '#f5dc82'], [716, 414, '#38bdf8']];
    for (var fi = 0; fi < fiats.length; fi++) {
      var fx = fiats[fi][0], fy = fiats[fi][1];
      outlinedBox(ctx, fx, fy, 8, 5, fiats[fi][2], '#181310');
      rect(ctx, fx + 2, fy + 1, 4, 2, '#9ec9e6');
    }
    // Lush potted lemon trees & cypresses framing piazzetta corners
    var pots = [[590, 376], [642, 376], [522, 414], [678, 412]];
    for (var pt = 0; pt < pots.length; pt++) {
      rect(ctx, pots[pt][0], pots[pt][1], 4, 4, '#2f6e33');
      rect(ctx, pots[pt][0] + 1, pots[pt][1] + 1, 2, 1, '#ffe033');
      rect(ctx, pots[pt][0] + 1, pots[pt][1] + 4, 2, 2, '#b85c38');
    }
  }


  // =========================================================================
  // Register 720p Napoli Backdrop with PixelCity.SceneComposer
  // =========================================================================

  PixelCity.SceneComposer.defineBackdrop('napoli', function (composer, cfg, kits) {
    var fallbackMask = createFallbackMask();
    var track = (cfg && cfg.rallyTrack) ||
      (PixelCity.Worlds && PixelCity.Worlds.napoli && PixelCity.Worlds.napoli.config && PixelCity.Worlds.napoli.config.rallyTrack) ||
      [];
    var trackSamples = buildSplineSamples(track, 12);

    composer.pass(1, 'napoli_sky_and_base_terrain', function (ctx, mask) {
      var activeMask = mask || fallbackMask;
      ctx.imageSmoothingEnabled = false;
      registerMasks(activeMask, cfg, trackSamples);
      renderSkyAndVesuviusHorizon(ctx);
      renderSeaAndBiomeGrounds(ctx);
    });

    composer.layer('L2_WATER_TERRAIN', 3, 'phase1_coastline_reefs_breakwaters_buoys_boats', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderPhase1CoastlineDetails(ctx);
    });

    composer.layer('L4_ROADS_PLAZAS', 1, 'napoli_rally_track_above_all_beaches_and_terrain', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderRallyTrack(ctx, track, trackSamples);
    });

    composer.pass(2, 'napoli_monuments_ruins_biomes_and_foliage', function (ctx, mask) {
      var activeMask = mask || fallbackMask;
      ctx.imageSmoothingEnabled = false;
      renderPompeiiRuins(ctx);
      renderThirteenMonuments(ctx);
      renderBiomeArchitectureAndProps(ctx);
      renderFoliage(ctx, activeMask, cfg, kits);
      renderSoutheastCliffVillage(ctx);
      renderExpandedCentroStoricoSouth(ctx);
    });

    composer.pass(3, 'napoli_overpasses_aqueduct_tunnels_and_gantries', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderOverpassesAndGantries(ctx, kits);
      renderAllLandmarksMicroDetailPolish(ctx);
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* === MITORAJ SCULPTURES, MARINA DI VIETRI & 16-BIT PIXEL QUALITY UPGRADE === */
(function (global) {
  'use strict';

  var PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  function rect(ctx, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  function outlinedBox(ctx, x, y, w, h, fill, outline) {
    rect(ctx, x, y, w, h, outline || '#181310');
    rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }

  function pixelCircle(ctx, cx, cy, r, fill, outline) {
    cx = cx | 0; cy = cy | 0; r = r | 0;
    var r2 = r * r, ro = r + 1, ro2 = ro * ro;
    for (var dy = -ro; dy <= ro; dy++) {
      for (var dx = -ro; dx <= ro; dx++) {
        var d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          ctx.fillStyle = fill;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        } else if (outline && d2 <= ro2) {
          ctx.fillStyle = outline;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        }
      }
    }
  }

  function fillPoly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] | 0, pts[0][1] | 0);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] | 0, pts[i][1] | 0);
    ctx.closePath();
    ctx.fill();
  }

  function hash2i(x, y) {
    var h = (x * 374761393 + y * 668265263) | 0;
    h = (h ^ (h >> 13)) * 1274126177;
    return ((h ^ (h >> 16)) >>> 0);
  }

  // Razor-sharp 5x7 pixel font matching drawMicroPlaque
  var F57 = {
    A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[14,17,16,16,16,17,14],
    D:[28,18,17,17,17,18,28], E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
    G:[14,17,16,23,17,17,14], H:[17,17,17,31,17,17,17], I:[14, 4, 4, 4, 4, 4,14],
    L:[16,16,16,16,16,16,31], M:[17,27,21,21,17,17,17], N:[17,25,21,19,17,17,17],
    O:[14,17,17,17,17,17,14], P:[30,17,17,30,16,16,16], R:[30,17,17,30,20,18,17],
    S:[15,16,16,14, 1, 1,30], T:[31, 4, 4, 4, 4, 4, 4], U:[17,17,17,17,17,17,14],
    V:[17,17,17,17,17,10, 4], W:[17,17,17,21,21,27,17], ' ':[0,0,0,0,0,0,0]
  };
  function drawCrispPlaque(ctx, label, cx, y) {
    var tw = label.length * 6 - 1;
    var pw = tw + 8;
    var px = Math.max(2, Math.min(1278 - pw, (cx - (pw >> 1)) | 0));
    var py = Math.max(2, Math.min(706, y | 0));
    rect(ctx, px - 1, py - 1, pw + 2, 13, '#120e0b');
    rect(ctx, px,     py,     pw,     11, '#d4ab68');
    rect(ctx, px + 1, py + 1, pw - 2,  9, '#1f1814');
    rect(ctx, px + 1, py + 1, pw - 2,  1, '#382c24');
    var x0 = px + 4;
    for (var i = 0; i < label.length; i++) {
      var g = F57[label[i]] || F57[' '];
      for (var r = 0; r < 7; r++) {
        var bits = g[r];
        if (!bits) continue;
        for (var c = 0; c < 5; c++) {
          if ((bits >> (4 - c)) & 1) {
            ctx.fillStyle = '#0a0705';
            ctx.fillRect(x0 + i * 6 + c + 1, py + 2 + r + 1, 1, 1);
            ctx.fillStyle = '#fff5d6';
            ctx.fillRect(x0 + i * 6 + c, py + 2 + r, 1, 1);
          }
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // 1. EXPANSIVE WESTERN COASTLINE SANDY BEACHES & MARINA DI VIETRI (y: 118..618)
  // -------------------------------------------------------------------------
  function getWestBeachLeft(y) {
    if (y < 280) {
      // Northern Positano / Amalfi wide sandy beach (curves smoothly x: 86 -> 66)
      var tn = (y - 118) / 162;
      return Math.round(86 - Math.sin(tn * Math.PI) * 18 - tn * 14);
    } else if (y <= 448) {
      // Central Marina di Vietri grand curved sandy beach (widest x: 52..68)
      var tc = (y - 364) / 84;
      return Math.round(72 - Math.max(0, 1 - tc * tc) * 20);
    } else {
      // Southern Tropea cove & Capo Costiero sandy shoreline (curves around Tropea island [42..93, 457..505])
      if (y < 514) {
        var tt = (y - 448) / 66;
        return Math.round(74 + Math.sin(tt * Math.PI) * 20);
      }
      var ts = (y - 514) / 104;
      return Math.round(76 + ts * 20 - Math.sin(ts * Math.PI) * 8);
    }
  }

  function renderMarinaDiVietriLandscape(ctx) {
    var bayY;
    // A. Continuous Wide Golden Sandy Beach + 3-Band Turquoise Shallows along entire western coast (y: 118..618)
    for (bayY = 118; bayY < 618; bayY += 2) {
      var beachLeft = getWestBeachLeft(bayY);
      var beachRight = bayY < 165 ? 122 : (bayY < 448 ? 118 : (bayY < 518 ? 102 : 106));
      var endTaper = bayY < 134 ? (bayY - 118) / 16 : (bayY > 598 ? (618 - bayY) / 20 : 1.0);
      if (endTaper < 0) endTaper = 0;

      // 3-Band Mediterranean Turquoise-Jade Shallows transitioning cleanly into deep cobalt sea
      var wOuter = Math.round(16 * endTaper);
      var wMid = Math.round(13 * endTaper);
      var wInner = Math.round(11 * endTaper);
      if (wOuter > 0) rect(ctx, Math.max(0, beachLeft - wOuter - wMid - wInner), bayY, wOuter, 2, '#246d99');
      if (wMid > 0)   rect(ctx, Math.max(0, beachLeft - wMid - wInner), bayY, wMid, 2, '#3d99ad');
      if (wInner > 0) rect(ctx, Math.max(0, beachLeft - wInner), bayY, wInner, 2, '#6bc7c2');

      // Base shoreline foam rim
      var waveJit = (hash2i(17, bayY) % 3) - 1;
      rect(ctx, Math.max(0, beachLeft - 3 + waveJit), bayY, 3, 2, '#eefafa');

      // Wet darker-sand tide strip (6px wide)
      rect(ctx, beachLeft, bayY, 6, 2, '#a89170');
      rect(ctx, beachLeft + 5, bayY, 2, 2, '#bfa782');

      // Wide warm golden-beige dry sandy beach
      var dryStart = beachLeft + 7;
      var dryW = Math.max(2, beachRight - dryStart);
      var sandCol = ((bayY + hash2i(bayY, 5)) & 3) === 0 ? '#dbc49a' : '#e8d4ad';
      rect(ctx, dryStart, bayY, dryW, 2, sandCol);
      // Warm sunlit dune highlight along upper beach edge
      if (dryW > 8) rect(ctx, beachRight - 4, bayY, 4, 2, '#f0dfb9');
    }

    // Fine sand stipple, colorful parasols & tiny sunbathers distributed across all 3 western beach zones
    var parasolCols = [
      ['#e04838', '#ffffff'], ['#2d7ec4', '#ffe46b'], ['#e69d28', '#ffffff'],
      ['#2e9468', '#fff5d6'], ['#d64c8a', '#ffffff']
    ];
    for (var sy = 132; sy < 596; sy += 6) {
      var bL = getWestBeachLeft(sy);
      var bR = sy < 452 ? 116 : 108;
      for (var sx = bL + 8; sx < bR - 2; sx += 7) {
        var h = hash2i(sx, sy);
        if ((h & 3) === 0) rect(ctx, sx, sy, 1, 1, '#c4ab7e');
        if ((h & 15) === 1 && sx > bL + 11 && sx < bR - 6 && (sy < 450 || sy > 516)) {
          rect(ctx, sx, sy, 3, 2, (h & 32) ? '#d94c3d' : '#2e86c1');
          rect(ctx, sx + 1, sy, 1, 1, '#f0c49c');
        }
      }
    }
    // Hand-placed beach parasols across North Amalfi, Central Vietri & South Capo beaches
    var parasols = [
      [94, 154], [88, 182], [96, 214], [86, 248], [94, 272],
      [78, 304], [86, 326], [76, 384], [84, 412], [94, 530], [98, 558]
    ];
    for (var pi = 0; pi < parasols.length; pi++) {
      var px = parasols[pi][0], py = parasols[pi][1];
      var pc = parasolCols[pi % parasolCols.length];
      rect(ctx, px - 2, py + 1, 6, 3, '#b89f74');
      pixelCircle(ctx, px, py, 3, pc[0], '#181310');
      rect(ctx, px - 2, py, 5, 1, pc[1]);
      rect(ctx, px, py - 2, 1, 5, pc[1]);
    }

    // A2. Smooth Organic Southwest Faro Headland Sandy Beach (x: 84..231, y: 598..666, zero boxy corners!)
    for (var bx = 86; bx <= 230; bx += 2) {
      // Smooth rounded coastal arc from west beach (86, 608) curving around (158, 656) to pier (230, 640)
      var tArc = (bx - 86) / 144.0;
      var curveSin = Math.sin(tArc * Math.PI);
      var shoreY = Math.round(612 + curveSin * 44 + tArc * 26);
      var grassEdgeY = Math.round(604 + curveSin * 28 + tArc * 16);
      var waveOff = (hash2i(bx, 73) % 3) - 1;

      // Deep-to-shallow 3-band turquoise Mediterranean water hugging the curved beach
      rect(ctx, bx, shoreY + 14, 2, Math.max(2, 676 - (shoreY + 14)), '#1a4f82');
      rect(ctx, bx, shoreY + 8,  2, 8, '#246d99');
      rect(ctx, bx, shoreY + 3,  2, 6, '#3d99ad');
      rect(ctx, bx, shoreY - 1,  2, 5, '#6bc7c2');
      // Soft white lapping surf foam
      rect(ctx, bx, shoreY - 2 + waveOff, 2, 2, '#eefafa');

      // Wet darker sand strip (5px)
      rect(ctx, bx, shoreY - 7, 2, 5, '#a89170');
      rect(ctx, bx, shoreY - 9, 2, 2, '#bfa782');

      // Warm golden-beige dry sandy beach curving naturally up to grass
      var dryTop = Math.min(grassEdgeY, shoreY - 10);
      var dryH = Math.max(4, (shoreY - 9) - dryTop);
      var sCol = ((bx + hash2i(bx, 19)) & 3) === 0 ? '#dbc49a' : '#e8d4ad';
      rect(ctx, bx, dryTop, 2, dryH, sCol);
      if (dryH > 6) {
        rect(ctx, bx, dryTop, 2, 3, '#f0dfb9'); // sunlit upper sand dune edge
      }
      // Natural dithered coastal grass-to-sand transition tufts (no hard edge!)
      if (((bx >> 1) + (hash2i(bx, 41) & 1)) & 1) {
        rect(ctx, bx, dryTop - 1, 2, 2, '#6f914e');
      }
      if ((hash2i(bx, 91) & 7) === 0 && dryH > 10) {
        rect(ctx, bx, dryTop + 5, 1, 1, '#c4ab7e'); // fine sand pebble stipple
      }
    }
    // 3 Festive Mediterranean beach parasols along the new curved SW golden beach
    var swParasols = [[134, 636], [172, 644], [206, 636]];
    for (var spIdx = 0; spIdx < swParasols.length; spIdx++) {
      var spx = swParasols[spIdx][0], spy = swParasols[spIdx][1];
      var spc = parasolCols[(spIdx + 1) % parasolCols.length];
      rect(ctx, spx - 2, spy + 1, 6, 3, '#b89f74');
      pixelCircle(ctx, spx, spy, 3, spc[0], '#181310');
      rect(ctx, spx - 2, spy, 5, 1, spc[1]);
      rect(ctx, spx, spy - 2, 1, 5, spc[1]);
    }

    // B. Iconic Twin Offshore Sea-Stacks ('I Due Fratelli') pushed cleanly offshore at x: 16..42, y: 306..328
    pixelCircle(ctx, 30, 323, 10, '#5ec2bd', null);
    pixelCircle(ctx, 30, 323, 7, '#e8fafa', null);
    fillPoly(ctx, [[25, 324], [29, 312], [33, 309], [37, 314], [40, 324]], '#181310');
    fillPoly(ctx, [[26, 323], [29, 313], [33, 310], [36, 315], [39, 323]], '#5b564e');
    fillPoly(ctx, [[27, 322], [30, 313], [33, 311], [33, 322]], '#8a8275');
    rect(ctx, 30, 312, 3, 2, '#4a6b3e');
    fillPoly(ctx, [[15, 324], [18, 317], [22, 318], [24, 324]], '#181310');
    fillPoly(ctx, [[16, 323], [18, 318], [21, 319], [23, 323]], '#787066');
    rect(ctx, 13, 324, 29, 1, '#ffffff');

    // C. Stone Coastal Jetty & Wooden Pier jutting into turquoise surf (x: 42..96, y: 356..364)
    outlinedBox(ctx, 52, 356, 44, 6, '#877d70', '#181310');
    rect(ctx, 53, 357, 42, 2, '#b0a596');
    pixelCircle(ctx, 51, 359, 4, '#6e655a', '#181310');
    rect(ctx, 38, 358, 13, 2, '#5c3c24');
    rect(ctx, 38, 358, 13, 1, '#9c6e44');
    rect(ctx, 40, 360, 1, 3, '#181310');
    rect(ctx, 46, 360, 1, 3, '#181310');
    rect(ctx, 36, 360, 18, 1, '#effafa');

    // D. Ochre-Yellow Seaside Lido Beach Club Pavilions & Pergolas
    outlinedBox(ctx, 98, 368, 16, 11, '#dfa13b', '#181310');
    rect(ctx, 99, 369, 14, 3, '#f2c15a');
    rect(ctx, 101, 373, 4, 4, '#2b241d');
    rect(ctx, 107, 373, 4, 4, '#2b241d');
    outlinedBox(ctx, 94, 380, 18, 8, '#f2e8d5', '#181310');
    for (var pg = 96; pg < 111; pg += 3) rect(ctx, pg, 381, 1, 6, '#c9882c');
    outlinedBox(ctx, 99, 395, 14, 10, '#d69436', '#181310');
    rect(ctx, 100, 396, 12, 3, '#ebb754');
    rect(ctx, 102, 400, 8, 4, '#362c22');

    // E. Colorful Beached Wooden Fishing Boats resting along the wide beaches
    var boats = [
      [78, 392, '#d9382e', '#f5efe4'], [84, 402, '#2667b8', '#ffffff'],
      [74, 412, '#f2c94c', '#2b547e'], [86, 418, '#f5f0e6', '#d9483b'],
      [78, 344, '#3282b8', '#f5efe4'], [84, 334, '#e67e22', '#ffffff'],
      [96, 198, '#d9382e', '#ffffff'], [92, 232, '#2667b8', '#f2c94c'],
      [98, 542, '#e67e22', '#f5efe4']
    ];
    for (var b = 0; b < boats.length; b++) {
      var bx = boats[b][0], by = boats[b][1];
      rect(ctx, bx - 1, by, 9, 4, '#181310');
      rect(ctx, bx, by + 1, 7, 2, boats[b][2]);
      rect(ctx, bx + 1, by + 1, 4, 1, boats[b][3]);
      rect(ctx, bx, by + 4, 7, 1, '#9e845c');
    }

    // F. Neatly Aligned Pastel Vietri Seaside Town Rows (strictly clear of the coastal road!)
    var vietriHouses = [
      [104, 226, 14, 12, '#f2d9b1', '#c95638'], [118, 226, 14, 12, '#f0b89e', '#b5462b'],
      [104, 240, 14, 12, '#f5e08e', '#cc5c3d'], [118, 240, 14, 12, '#e8a89a', '#a83e28'],
      [104, 254, 14, 12, '#efe4d0', '#c45234'], [118, 254, 14, 12, '#e3be76', '#b8492e'],
      [102, 368, 14, 12, '#f2dfb8', '#c95638'], [102, 382, 14, 12, '#efb89c', '#b5462b'],
      [102, 396, 14, 12, '#f4de8c', '#c45234'], [102, 410, 14, 12, '#e6a698', '#a83e28']
    ];
    for (var vh = 0; vh < vietriHouses.length; vh++) {
      var hx = vietriHouses[vh][0], hy = vietriHouses[vh][1], hw = vietriHouses[vh][2], hh = vietriHouses[vh][3];
      ctx.globalAlpha = 0.26;
      rect(ctx, hx + 2, hy + 2, hw, hh, '#181310');
      ctx.globalAlpha = 1;
      outlinedBox(ctx, hx, hy, hw, hh, vietriHouses[vh][4], '#181310');
      rect(ctx, hx + 1, hy + 4, 2, hh - 5, '#fff5e0');
      rect(ctx, hx, hy, hw, 4, '#181310');
      rect(ctx, hx + 1, hy + 1, hw - 2, 2, vietriHouses[vh][5]);
      for (var rt = hx + 2; rt < hx + hw - 2; rt += 3) rect(ctx, rt, hy + 1, 1, 2, '#f0946e');
      for (var wx = hx + 2; wx < hx + hw - 3; wx += 4) {
        rect(ctx, wx, hy + 5, 2, 4, '#1f2a36');
        rect(ctx, wx, hy + 5, 1, 2, '#8ac0db');
        rect(ctx, wx + 2, hy + 5, 1, 4, '#2d6340');
      }
    }
    pixelCircle(ctx, 118, 220, 5, '#f0cc46', '#181310');
    rect(ctx, 116, 218, 4, 2, '#2e8f5e');
    rect(ctx, 117, 219, 2, 2, '#fff5b8');
    rect(ctx, 118, 213, 1, 3, '#fff3b0');

    // Distant Salerno / Vietri harbor mole on sea horizon
    rect(ctx, 730, 103, 155, 2, '#7b8a99');
    rect(ctx, 730, 105, 155, 1, '#b8d8e8');
  }

  // -------------------------------------------------------------------------
  // 2. HERO-SCALE IGOR MITORAJ 'CENTAURO' (64x68px — Ref: image_cb7797.jpg)
  //    Pompeii Forum West [514, 118, 64, 68]
  // -------------------------------------------------------------------------
  function renderMitorajCentauro(ctx) {
    var x = 514, y = 118;

    // Stepped Roman travertine forum pavement & drop shadow
    outlinedBox(ctx, x + 2, y + 44, 60, 14, '#cfc1a9', '#181310');
    rect(ctx, x + 4, y + 46, 56, 10, '#e3d8c5');
    for (var tx = x + 10; tx < x + 56; tx += 8) rect(ctx, tx, y + 46, 1, 10, '#bfb098');
    ctx.globalAlpha = 0.28;
    rect(ctx, x + 10, y + 49, 40, 6, '#181310');
    ctx.globalAlpha = 1;

    // 3 Tall Fluted White Marble Ionic Columns + Broken Architrave behind Centauro (exact photo match!)
    var cols = [[x + 36, y + 22, 24], [x + 44, y + 17, 29], [x + 53, y + 12, 34]];
    for (var i = 0; i < cols.length; i++) {
      var cx = cols[i][0], cy = cols[i][1], ch = cols[i][2];
      outlinedBox(ctx, cx, cy, 5, ch, '#ebe2d1', '#181310');
      rect(ctx, cx + 1, cy + 1, 1, ch - 2, '#ffffff');
      rect(ctx, cx + 3, cy + 1, 1, ch - 2, '#bfb39e');
      // Scrolled Ionic volute capital
      outlinedBox(ctx, cx - 2, cy - 2, 9, 4, '#f5efe4', '#181310');
      rect(ctx, cx - 1, cy - 1, 2, 2, '#c9bca6');
      rect(ctx, cx + 4, cy - 1, 2, 2, '#c9bca6');
    }
    // Fallen classical marble entablature beam at base of columns
    outlinedBox(ctx, x + 38, y + 38, 20, 7, '#e8dfd0', '#181310');
    rect(ctx, x + 39, y + 39, 18, 2, '#ffffff');
    rect(ctx, x + 39, y + 42, 18, 1, '#afa28c');

    // Monumental Patinated Verdigris-Bronze Relief Plinth (x+6..x+40, y+42..y+54)
    outlinedBox(ctx, x + 6, y + 42, 34, 12, '#2a5752', '#181310');
    rect(ctx, x + 7, y + 43, 32, 2, '#6ba399'); // Upper bronze bevel highlight
    rect(ctx, x + 7, y + 45, 32, 1, '#1b3835'); // Cornice shadow groove
    rect(ctx, x + 7, y + 52, 32, 1, '#4c8279'); // Lower bronze lip
    // 6 Sculpted Bas-Relief Bust Figures along the side of the plinth
    for (var rb = 0; rb < 6; rb++) {
      var rx = x + 9 + rb * 5;
      rect(ctx, rx, y + 47, 3, 4, '#75ada2');
      rect(ctx, rx + 1, y + 46, 2, 2, '#99ccc1'); // Relief head
      rect(ctx, rx + 2, y + 48, 1, 3, '#1b3633'); // Relief shadow
    }

    // Reclining Miniature Fallen Bronze Figure resting atop plinth between hooves
    rect(ctx, x + 18, y + 38, 11, 4, '#181310');
    rect(ctx, x + 19, y + 39, 9, 3, '#3c6e66');
    rect(ctx, x + 20, y + 39, 4, 2, '#6da69b');

    // Slender Diagonal Bronze Spear/Staff rising behind chest & head
    for (var sp = 0; sp < 40; sp++) {
      var sx = (x + 29 - (sp * 0.14)) | 0;
      rect(ctx, sx, y + 2 + sp, 2, 1, '#181310');
      rect(ctx, sx, y + 2 + sp, 1, 1, '#84bdb2');
    }

    // Anatomically Sculpted Muscular Equine Legs (5-tone verdigris bronze)
    // Back-left & back-right muscular haunches & legs
    fillPoly(ctx, [[x+10,y+28],[x+17,y+28],[x+15,y+42],[x+11,y+42]], '#181310');
    fillPoly(ctx, [[x+11,y+29],[x+16,y+29],[x+14,y+41],[x+12,y+41]], '#3a6b64');
    rect(ctx, x + 12, y + 30, 2, 10, '#6aa398');
    rect(ctx, x + 17, y + 31, 4, 11, '#181310');
    rect(ctx, x + 18, y + 32, 2, 10, '#2a4f4a');
    // Straight standing right foreleg
    rect(ctx, x + 30, y + 28, 4, 14, '#181310');
    rect(ctx, x + 31, y + 29, 2, 13, '#5c948b');
    rect(ctx, x + 31, y + 29, 1, 12, '#8ac2b7');
    // Dramatically raised & bent left foreleg + sculpted hoof!
    fillPoly(ctx, [[x+27,y+24],[x+34,y+24],[x+34,y+32],[x+29,y+36],[x+26,y+33],[x+28,y+29]], '#181310');
    fillPoly(ctx, [[x+28,y+25],[x+33,y+25],[x+33,y+31],[x+29,y+34],[x+27,y+32],[x+29,y+29]], '#5e968c');
    rect(ctx, x + 29, y + 26, 3, 4, '#8ac2b7'); // Sunlit knee highlight
    rect(ctx, x + 27, y + 32, 3, 2, '#223d3a'); // Raised hoof

    // Muscular Equine Barrel / Torso + Signature Square Flank Niche with Inner Figure!
    outlinedBox(ctx, x + 9, y + 20, 24, 11, '#36665f', '#181310');
    rect(ctx, x + 10, y + 21, 21, 4, '#6aa399'); // Sunlit horse back patina
    rect(ctx, x + 11, y + 21, 14, 2, '#91c7bc'); // Bright verdigris crest
    rect(ctx, x + 10, y + 28, 21, 2, '#21423e'); // Underbelly shadow
    // Signature Mitoraj rectangular cutout window on horse flank
    outlinedBox(ctx, x + 12, y + 22, 6, 6, '#142624', '#181310');
    rect(ctx, x + 14, y + 24, 2, 3, '#7bb3a8'); // Miniature sculpted figure inside niche!
    rect(ctx, x + 20, y + 23, 5, 5, '#4c8279'); // Sculpted saddle cloth relief

    // Armless Classical Male Torso rising seamlessly from horse chest
    outlinedBox(ctx, x + 22, y + 9, 12, 13, '#437870', '#181310');
    rect(ctx, x + 23, y + 10, 5, 6, '#7cb3a8'); // Sculpted shoulder & pectoral
    rect(ctx, x + 24, y + 10, 3, 3, '#a2d4ca'); // Bright sunlit collarbone/deltoid
    rect(ctx, x + 29, y + 13, 4, 7, '#284d48'); // Sculpted bronze chest armor plate
    rect(ctx, x + 30, y + 15, 2, 2, '#73aba0'); // Armor plate boss
    // Noble Fragmented Classical Bronze Head
    outlinedBox(ctx, x + 25, y + 2, 8, 8, '#538c83', '#181310');
    rect(ctx, x + 26, y + 3, 4, 3, '#8fc4ba'); // Forehead & nose highlight
    rect(ctx, x + 30, y + 4, 2, 4, '#24423e'); // Shaded jaw & profile
    rect(ctx, x + 29, y + 5, 2, 1, '#181310'); // Eye shadow line

  }

  // -------------------------------------------------------------------------
  // 3. HERO-SCALE IGOR MITORAJ 'TINDARO' (66x74px — Ref: image_cb7adf.jpg)
  //    South Pompeii Archaeological Park [504, 432, 66, 74]
  // -------------------------------------------------------------------------
  function renderMitorajTindaro(ctx) {
    var x = 504, y = 424;

    // Ancient stone plaza base + cast shadow
    outlinedBox(ctx, x + 2, y + 50, 62, 14, '#cbbda5', '#181310');
    rect(ctx, x + 4, y + 52, 58, 10, '#e0d5c0');
    ctx.globalAlpha = 0.28;
    rect(ctx, x + 16, y + 56, 38, 6, '#181310');
    ctx.globalAlpha = 1;

    // Background Red-Brick Roman Pompeii Archway & Fluted Column (exact photo composition!)
    outlinedBox(ctx, x + 3, y + 26, 21, 26, '#a64d35', '#181310');
    rect(ctx, x + 4, y + 27, 19, 4, '#c7694c');
    for (var br = y + 31; br < y + 50; br += 4) rect(ctx, x + 4, br, 19, 1, '#7d3422');
    pixelCircle(ctx, x + 13, y + 39, 6, '#7db9e8', '#181310');
    rect(ctx, x + 8, y + 39, 11, 13, '#7db9e8');
    rect(ctx, x + 8, y + 48, 11, 4, '#d9cbb3');
    // Right tall fluted Roman column & distant arch
    outlinedBox(ctx, x + 53, y + 21, 6, 31, '#b8a58a', '#181310');
    rect(ctx, x + 54, y + 22, 1, 29, '#f2eadc');
    rect(ctx, x + 56, y + 22, 1, 29, '#8c7a62');
    outlinedBox(ctx, x + 58, y + 35, 6, 17, '#a64d35', '#181310');

    // Warm Terracotta-Wood / Brick Plinth supporting colossal bronze head
    outlinedBox(ctx, x + 16, y + 52, 36, 7, '#b5492c', '#181310');
    rect(ctx, x + 17, y + 53, 34, 2, '#e07550');
    rect(ctx, x + 17, y + 56, 34, 2, '#8a321b');

    // Colossal Classical Bronze Head (x+17..x+51, y+4..y+52)
    // Massive sculptural neck pedestal & jaw
    outlinedBox(ctx, x + 21, y + 36, 28, 17, '#6e573b', '#181310');
    // Sculpted colossal face & hollow-sliced cranium
    fillPoly(ctx, [
      [x+19,y+12], [x+24,y+5], [x+36,y+3], [x+46,y+7], [x+50,y+18],
      [x+49,y+36], [x+43,y+44], [x+24,y+44], [x+17,y+32], [x+16,y+18]
    ], '#181310');
    fillPoly(ctx, [
      [x+20,y+13], [x+25,y+6], [x+36,y+4], [x+45,y+8], [x+49,y+18],
      [x+48,y+35], [x+42,y+43], [x+25,y+43], [x+18,y+31], [x+17,y+18]
    ], '#568075');

    // Sculpted Bronze Ear on viewer's right
    outlinedBox(ctx, x + 48, y + 24, 4, 8, '#544636', '#181310');
    rect(ctx, x + 49, y + 26, 2, 4, '#241e18');

    // Rich 6-Tone Mottled Verdigris-Turquoise & Burnished Golden-Ochre Patina!
    rect(ctx, x + 19, y + 12, 18, 24, '#6ea698'); // Pale sunlit verdigris left cheek & brow
    rect(ctx, x + 21, y + 16, 10, 14, '#8bc2b5'); // Luminous mint patina highlight
    rect(ctx, x + 36, y + 10, 12, 22, '#416960'); // Shaded deep teal right temple
    rect(ctx, x + 43, y + 16, 5, 22, '#2d3b37');  // Deep shadow along right edge
    rect(ctx, x + 23, y + 6,  14, 5, '#b88b50');  // Burnished ochre-gold forehead crest
    rect(ctx, x + 22, y + 38, 22, 13, '#a67d48'); // Warm golden-ochre neck patina
    rect(ctx, x + 27, y + 40, 10, 11, '#5d9689'); // Verdigris drip down neck center
    rect(ctx, x + 41, y + 38, 7, 13, '#3b2e21');  // Shaded right neck side

    // Classical Heavy-Lidded Closed Almond Eyes + Brow Ridge
    // Left eye (viewer's left, slightly foreshortened)
    rect(ctx, x + 19, y + 14, 7, 2, '#293330');   // Brow shadow
    rect(ctx, x + 19, y + 16, 6, 4, '#1d2422');   // Eye socket
    rect(ctx, x + 20, y + 17, 5, 2, '#9ec4b8');   // Closed eyelid
    rect(ctx, x + 20, y + 19, 5, 1, '#181310');   // Lash crease
    // Right eye (viewer's right, bold classical almond lid)
    rect(ctx, x + 33, y + 12, 11, 2, '#252e2b');  // Sculpted upper brow
    rect(ctx, x + 33, y + 14, 11, 5, '#1d2422');  // Deep almond socket
    rect(ctx, x + 34, y + 15, 9, 3, '#b89668');   // Burnished closed eyelid
    rect(ctx, x + 35, y + 15, 6, 1, '#d9b984');   // Eyelid highlight
    rect(ctx, x + 34, y + 18, 9, 1, '#181310');   // Closed lash line

    // Prominent Straight Classical Nose Bridge, Tip & Nostrils
    rect(ctx, x + 26, y + 10, 6, 16, '#88bab0');
    rect(ctx, x + 27, y + 10, 3, 15, '#cde3db');  // Bright sunlit nose ridge!
    rect(ctx, x + 31, y + 12, 2, 14, '#36574f');  // Nose side shadow
    rect(ctx, x + 25, y + 25, 8, 3, '#1f2422');   // Nostrils & under-nose shadow
    rect(ctx, x + 27, y + 26, 2, 2, '#0e1211');
    rect(ctx, x + 31, y + 26, 2, 2, '#0e1211');

    // Full Sculpted Classical Lips & Chin Plane
    rect(ctx, x + 25, y + 30, 13, 4, '#8f724d');
    rect(ctx, x + 27, y + 30, 8,  1, '#c4a272');  // Upper lip cupid bow
    rect(ctx, x + 24, y + 32, 15, 1, '#1a1816');  // Deep sculpted lip cleft
    rect(ctx, x + 27, y + 33, 9,  2, '#c9a36b');  // Full lower lip highlight
    rect(ctx, x + 28, y + 36, 8,  2, '#3d3024');  // Under-lip chin shadow
    rect(ctx, x + 27, y + 38, 10, 4, '#87b8ab');  // Chin patina highlight

    // Iconic Mitoraj Diagonal Double-Bandage Crack across Left Cheek!
    for (var cr = 0; cr < 7; cr++) {
      rect(ctx, x + 18 + cr, y + 34 - cr, 2, 2, '#1e1915');
      rect(ctx, x + 18 + cr, y + 31 - cr, 2, 1, '#29221c');
    }

    // Tiny Dark Recessed Rectangular Doorway Niche at bottom-right of neck (exact detail from photo!)
    outlinedBox(ctx, x + 38, y + 44, 8, 9, '#242220', '#181310');
    rect(ctx, x + 39, y + 45, 6, 7, '#423e3a');
    rect(ctx, x + 40, y + 46, 4, 6, '#141211');

  }

  // -------------------------------------------------------------------------
  // 4. HIGH-DETAIL ARCHITECTURAL REFINEMENT PASS OVER ALL LANDMARKS & BUILDINGS
  // -------------------------------------------------------------------------
  function renderArchitecturalFineDetails(ctx, cfg) {
    // A. Centro Storico Duomo Cathedral & Clock Tower (x: 604..676, y: 294..352)
    // Add stained-glass rose window, classical travertine pilasters, bronze doors & readable clock face!
    pixelCircle(ctx, 640, 326, 4, '#243c5c', '#181310');
    rect(ctx, 639, 325, 2, 2, '#ffd859'); // Golden rose window center
    rect(ctx, 640, 323, 1, 6, '#e8684a'); // Vertical tracery
    rect(ctx, 637, 326, 6, 1, '#5cc7db'); // Horizontal tracery
    // Classical Baroque façade pilasters & tympanum cornice
    rect(ctx, 628, 320, 2, 22, '#fff5e0');
    rect(ctx, 650, 320, 2, 22, '#fff5e0');
    rect(ctx, 626, 319, 28, 2, '#d9ccb6');
    // Ornate bronze cathedral doors
    outlinedBox(ctx, 636, 336, 8, 9, '#5e4028', '#181310');
    rect(ctx, 639, 337, 2, 7, '#8c623d');
    // Ribbed emerald-and-gold majolica dome lantern highlights
    rect(ctx, 639, 304, 2, 10, '#f5d45b');
    rect(ctx, 636, 307, 1, 7, '#70c48e');
    rect(ctx, 643, 307, 1, 7, '#225e3c');
    // Crisp white clock face with hands on Torre dell'Orologio (around x:758, y:365)
    outlinedBox(ctx, 756, 366, 7, 7, '#fffdf5', '#181310');
    rect(ctx, 759, 367, 1, 3, '#181310');
    rect(ctx, 759, 369, 3, 1, '#d63224');

    // B. Harbor Brick Warehouses (x: 318..414, y: 484..506 & x: 352..390, y: 544..564)
    // Add brick courses, loading bay roll-up shutters, gable vents & rooftop ventilators
    for (var wh = 0; wh < 3; wh++) {
      var wx = 320 + wh * 31;
      rect(ctx, wx + 13, 479, 4, 3, '#1f2630'); // Circular gable loft window
      rect(ctx, wx + 14, 480, 2, 1, '#85b8d4');
      for (var sl = 496; sl < 504; sl += 2) {
        rect(ctx, wx + 11, sl, 8, 1, '#5f6875'); // Roll-up shutter ribs
      }
      rect(ctx, wx + 2, 488, 6, 4, '#1f2a36');
      rect(ctx, wx + 3, 489, 2, 2, '#85b8d4');
    }
    rect(ctx, 368, 539, 6, 3, '#1f2630');
    rect(ctx, 369, 540, 4, 1, '#f0d68a');

    // C. Service Park 5 Racing Team Tents (x: 520..770, y: 534..566)
    // Add crisp roof ridge highlights, scalloped awning stripes & spare tire stacks
    var tentCols = ['#d9382e', '#2667b8', '#f0ece1', '#e86a24', '#1f8a5b'];
    for (var tb = 0; tb < 5; tb++) {
      var bx = 524 + tb * 51;
      rect(ctx, bx + 2, 535, 34, 2, '#ffffff');
      for (var aw = 0; aw < 34; aw += 4) {
        rect(ctx, bx + 2 + aw, 546, 2, 2, (aw & 4) ? '#ffffff' : tentCols[tb]);
      }
      // Mini stacked racing slicks outside each bay
      outlinedBox(ctx, bx + 38, 558, 5, 6, '#26292e', '#181310');
      rect(ctx, bx + 39, 560, 3, 1, '#9aa3b0');
      rect(ctx, bx + 39, 562, 3, 1, '#9aa3b0');
    }

    // D. Fine Architectural Accent Details on All 13 Southern Italian Monuments
    // 1. Castel Nuovo (453, 534): bright marble arch reliefs & tower machicolation tooth highlights
    rect(ctx, 471, 543, 8, 2, '#ffffff');
    rect(ctx, 472, 546, 6, 2, '#f2d99b');
    // 2. Plebiscito (705, 450): Pantheon dome ribs & sunlit pediment
    rect(ctx, 738, 456, 2, 8, '#f5ebd8');
    rect(ctx, 732, 464, 14, 2, '#ffffff');
    // 3. Reggia di Caserta (788, 224): shimmering white cascade waterfall steps
    for (var cs = 246; cs <= 262; cs += 4) {
      rect(ctx, 816, cs, 10, 2, '#effafa');
      rect(ctx, 818, cs + 2, 6, 1, '#56c2cc');
    }
    // 4. Alberobello Trulli (368, 276): tiny painted mystic white chalk symbols on conical roofs
    rect(ctx, 383, 286, 2, 2, '#ffffff');
    rect(ctx, 397, 283, 2, 2, '#ffffff');
    rect(ctx, 412, 287, 2, 2, '#ffffff');
    // 5. Castel del Monte (1023, 238): crisp sunlit limestone corner turret caps
    rect(ctx, 1033, 245, 3, 2, '#fff5dc');
    rect(ctx, 1058, 245, 3, 2, '#fff5dc');
    rect(ctx, 1045, 241, 4, 2, '#fff5dc');
    // 6. Sassi di Matera (910, 431): warm glowing amber cave-house doorway lanterns
    var matLamps = [[922,448],[936,445],[950,449],[928,458],[944,457],[958,460]];
    for (var ml = 0; ml < matLamps.length; ml++) {
      rect(ctx, matLamps[ml][0], matLamps[ml][1], 2, 2, '#ffcf66');
    }
    // 10. Paestum (252, 404): sunlit golden fluted column highlights & triglyph frieze
    for (var pc = 259; pc <= 297; pc += 5) {
      rect(ctx, pc, 415, 1, 12, '#fff2cc');
      rect(ctx, pc, 412, 2, 2, '#8a6b3e');
    }
    // 12. Palermo Red Domes (368, 344): bright vermilion specular highlights on all 5 Arab-Norman cupolas
    var pd = [[386,355],[394,352],[402,354],[390,361],[399,360]];
    for (var k = 0; k < pd.length; k++) {
      rect(ctx, pd[k][0], pd[k][1], 2, 2, '#ff7d66');
    }

    // Subtle 45-degree cast shadow rim along bottom-right of all monument courtyards
    var mBoxes = (cfg && cfg.monumentBoxes) || [];
    ctx.globalAlpha = 0.18;
    for (var i = 0; i < mBoxes.length; i++) {
      var b = mBoxes[i].box;
      rect(ctx, b[0] + 4, b[1] + b[3] - 4, b[2] - 4, 3, '#181310');
    }
    ctx.globalAlpha = 1;
  }

  // -------------------------------------------------------------------------
  // 5. TERRAIN MICRO-DETAIL (TUFF WALLS, WILDFLOWERS, GRASS TUFTS, CHEVRONS)
  // -------------------------------------------------------------------------
  function renderTerrainMicroDetail(ctx, mask) {
    var wallRuns = [
      [258, 298, 72], [335, 344, 56], [425, 236, 48], [506, 248, 52],
      [786, 286, 76], [818, 368, 68], [812, 422, 74], [472, 482, 30],
      [262, 464, 64], [385, 446, 54], [752, 442, 46]
    ];
    for (var w = 0; w < wallRuns.length; w++) {
      var wx0 = wallRuns[w][0], wy0 = wallRuns[w][1], wlen = wallRuns[w][2];
      for (var dx = 0; dx < wlen; dx += 6) {
        var px = wx0 + dx;
        if (mask && mask.isBlocked(px + 2, wy0 + 1, ['road', 'water', 'building'])) continue;
        rect(ctx, px, wy0, 6, 3, '#181310');
        rect(ctx, px + 1, wy0 + 1, 4, 1, (dx & 8) ? '#d6c8b0' : '#bfb096');
        ctx.globalAlpha = 0.22;
        rect(ctx, px + 1, wy0 + 3, 5, 1, '#181310');
        ctx.globalAlpha = 1;
      }
    }

    var flowerCols = ['#e6493e', '#f7d648', '#f5f2e6', '#a87de0'];
    for (var gy = 122; gy < 658; gy += 9) {
      for (var gx = 126; gx < 1268; gx += 13) {
        var h = hash2i(gx, gy);
        var px = gx + (h % 7);
        var py = gy + ((h >> 4) % 5);
        if (mask && mask.isBlocked(px, py, ['road', 'water', 'building'])) continue;

        var kind = h & 7;
        if (kind <= 3) {
          rect(ctx, px, py + 1, 3, 1, '#3b572e');
          rect(ctx, px, py, 1, 1, '#8fb054');
          rect(ctx, px + 2, py, 1, 1, '#799c48');
        } else if (kind === 4) {
          rect(ctx, px, py + 1, 2, 1, '#3f6132');
          rect(ctx, px, py, 1, 1, flowerCols[(h >> 8) & 3]);
          rect(ctx, px + 2, py + 1, 1, 1, flowerCols[(h >> 10) & 3]);
        } else if (kind === 5) {
          rect(ctx, px, py, 4, 2, '#181310');
          rect(ctx, px + 1, py, 2, 1, '#d6cab6');
          rect(ctx, px + 1, py + 1, 2, 1, '#948673');
        }
      }
    }

    var chevrons = [
      [152, 166], [236, 232], [228, 366], [472, 354], [1038, 468], [1202, 392]
    ];
    for (var ch = 0; ch < chevrons.length; ch++) {
      var cx = chevrons[ch][0], cy = chevrons[ch][1];
      outlinedBox(ctx, cx, cy, 8, 5, '#f7c934', '#181310');
      rect(ctx, cx + 2, cy + 1, 1, 3, '#181310');
      rect(ctx, cx + 3, cy + 2, 1, 1, '#181310');
      rect(ctx, cx + 5, cy + 1, 1, 3, '#181310');
      rect(ctx, cx + 3, cy + 5, 2, 2, '#4a443f');
    }
  }

  PixelCity.SceneComposer.defineBackdrop('napoli', function (composer, cfg) {
    composer.layer('L2_WATER_TERRAIN', 1, 'marina_di_vietri_and_terrain_micro_detail', function (ctx, mask) {
      ctx.imageSmoothingEnabled = false;
      renderMarinaDiVietriLandscape(ctx);
      renderTerrainMicroDetail(ctx, mask);
    });

    composer.layer('L5_LANDMARKS', 2, 'mitoraj_pompeii_sculptures_and_depth_polish', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderArchitecturalFineDetails(ctx, cfg);
      renderMitorajCentauro(ctx);
      renderMitorajTindaro(ctx);
    });

  });
})(typeof window !== 'undefined' ? window : globalThis);

/* === EAST LAKE (LAGO D'AVERNO) & LARGE SOUTHERN ITALIAN ANCIENT RELICS === */
(function (global) {
  'use strict';

  var PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  function rect(ctx, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  function outlinedBox(ctx, x, y, w, h, fill, outline) {
    rect(ctx, x, y, w, h, outline || '#181310');
    rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }

  function fillEllipse(ctx, cx, cy, rx, ry, fill, outline) {
    cx |= 0; cy |= 0; rx |= 0; ry |= 0;
    var rx2 = rx * rx, ry2 = ry * ry;
    var orx2 = (rx + 1) * (rx + 1), ory2 = (ry + 1) * (ry + 1);
    for (var dy = -ry - 1; dy <= ry + 1; dy++) {
      for (var dx = -rx - 1; dx <= rx + 1; dx++) {
        var v = (dx * dx) / rx2 + (dy * dy) / ry2;
        if (v <= 1.0) {
          ctx.fillStyle = fill;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        } else if (outline) {
          var vo = (dx * dx) / orx2 + (dy * dy) / ory2;
          if (vo <= 1.0) {
            ctx.fillStyle = outline;
            ctx.fillRect(cx + dx, cy + dy, 1, 1);
          }
        }
      }
    }
  }

  function fillPoly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] | 0, pts[0][1] | 0);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] | 0, pts[i][1] | 0);
    ctx.closePath();
    ctx.fill();
  }

  function hash2i(x, y) {
    var h = (x * 374761393 + y * 668265263) | 0;
    h = (h ^ (h >> 13)) * 1274126177;
    return ((h ^ (h >> 16)) >>> 0);
  }

  // -------------------------------------------------------------------------
  // 1. LARGE MEDITERRANEAN VOLCANIC / WATERFALL LAKE (LAGO D'AVERNO)
  //    x: 874..1016, y: 196..324 — fed directly by the Monte Faito waterfall!
  // -------------------------------------------------------------------------
  function renderLagoDAverno(ctx) {
    var cx = 946, cy = 260;

    // Warm limestone pebble shoreline embankment & lush reed meadow rim
    fillEllipse(ctx, cx, cy, 70, 56, '#b8a98e', '#181310');
    fillEllipse(ctx, cx, cy, 67, 53, '#d6c8ae', null);
    // North inlet channel linking cleanly to the Monte Faito waterfall plunge pool (x: 994..1016, y: 192..224)
    rect(ctx, 988, 194, 24, 34, '#181310');
    rect(ctx, 990, 194, 20, 34, '#5bc5cc');
    rect(ctx, 994, 196, 12, 28, '#2d8db0');
    rect(ctx, 996, 198, 8, 4, '#effafa');

    // Multi-band depth-shaded lake basin (turquoise shallows -> azure mid -> deep cobalt center)
    fillEllipse(ctx, cx, cy, 63, 49, '#5ec7cc', '#181310');
    fillEllipse(ctx, cx, cy, 56, 43, '#3394b5', null);
    fillEllipse(ctx, cx, cy, 46, 34, '#216e9c', null);
    fillEllipse(ctx, cx - 2, cy + 2, 34, 24, '#195482', null);

    // Subtle pixel wave glints & emerald lily pad clusters near shores
    for (var wy = cy - 42; wy <= cy + 42; wy += 7) {
      for (var wx = cx - 54; wx <= cx + 54; wx += 13) {
        var dx = (wx - cx) / 56;
        var dy = (wy - cy) / 43;
        if (dx * dx + dy * dy > 0.88) continue;
        var h = hash2i(wx, wy);
        if ((h & 3) === 0) {
          rect(ctx, wx, wy, 5, 1, '#79d9e0');
          rect(ctx, wx + 1, wy, 2, 1, '#e8fafa');
        }
      }
    }
    // Shoreline reeds & water lilies on west/south-east shallows
    var reeds = [[892,248],[896,256],[894,274],[902,286],[986,288],[994,278],[996,240]];
    for (var r = 0; r < reeds.length; r++) {
      var rx = reeds[r][0], ry = reeds[r][1];
      rect(ctx, rx, ry, 4, 2, '#3d8a4b');
      rect(ctx, rx + 1, ry - 2, 1, 3, '#63b058');
      if (r % 2 === 0) rect(ctx, rx + 2, ry, 1, 1, '#f7d6e0'); // Tiny water lily blossom
    }

    // Wooden Rowboat Pier & Moored Wooden Skiff on west bank (x: 882..904, y: 262..270)
    outlinedBox(ctx, 880, 261, 22, 7, '#7d5333', '#181310');
    for (var pl = 882; pl < 900; pl += 3) {
      rect(ctx, pl, 262, 2, 5, '#a67449');
    }
    // Moored rowboat beside pier
    outlinedBox(ctx, 898, 270, 12, 5, '#c94c38', '#181310');
    rect(ctx, 900, 271, 8, 2, '#f2e4cc');

    // Stone Arched Footbridge connecting east shore to the central Temple Islet (x: 966..1008, y: 256..266)
    outlinedBox(ctx, 966, 255, 42, 9, '#cfc1aa', '#181310');
    rect(ctx, 967, 256, 40, 2, '#ebe2d1');
    rect(ctx, 967, 261, 40, 2, '#8f806c');
    rect(ctx, 976, 263, 8, 3, '#195482'); // Water arch under bridge
    rect(ctx, 991, 263, 8, 3, '#195482');

    // Central Rocky Lake Islet + Ruined Circular Roman Temple of Apollo on the Lake (x: 924..970, y: 238..282)
    fillEllipse(ctx, 946, 260, 24, 18, '#658a48', '#181310');
    fillEllipse(ctx, 946, 259, 20, 14, '#cfc1a9', '#181310');
    // Circular Roman Rotunda Temple (Tempio di Apollo sul Lago d'Averno) with breached dome & colonnade
    fillEllipse(ctx, 946, 257, 15, 11, '#b8a58c', '#181310');
    fillEllipse(ctx, 946, 255, 12, 8, '#6e402e', '#181310'); // Open vaulted brick interior
    fillEllipse(ctx, 946, 256, 7, 5, '#3b241c', null);       // Deep shadow oculus interior
    // Ring of white fluted marble columns around the rotunda
    var cols = [[933,254],[937,248],[945,246],[953,248],[957,254],[954,261],[945,263],[936,261]];
    for (var c = 0; c < cols.length; c++) {
      outlinedBox(ctx, cols[c][0], cols[c][1] - 4, 3, 7, '#f2eadc', '#181310');
      rect(ctx, cols[c][0] + 1, cols[c][1] - 3, 1, 5, '#ffffff');
    }
    // Tiny framing cypress beside islet temple
    rect(ctx, 927, 246, 3, 12, '#181310');
    rect(ctx, 928, 247, 1, 10, '#2c5c34');
  }

  // -------------------------------------------------------------------------
  // 2. LARGE MONUMENT A — ROMAN TRIUMPHAL ARCH OF TRAJAN (BENEVENTO, CAMPANIA)
  //    x: 786..866, y: 282..358 (80x76px) — zero text labels!
  // -------------------------------------------------------------------------
  function renderArchOfTrajan(ctx) {
    var x = 788, y = 282;

    // Ceremonial Via Traiana stone-paved courtyard & shadow
    outlinedBox(ctx, x + 2, y + 48, 76, 24, '#cfc1a9', '#181310');
    rect(ctx, x + 4, y + 50, 72, 20, '#dfd3be');
    for (var py = y + 54; py < y + 68; py += 5) {
      rect(ctx, x + 4, py, 72, 1, '#b8a890');
    }
    ctx.globalAlpha = 0.26;
    rect(ctx, x + 14, y + 52, 58, 12, '#181310');
    ctx.globalAlpha = 1;

    // Monumental White-Marble & Travertine Triumphal Arch Body (x+10..x+70, y+6..y+56)
    outlinedBox(ctx, x + 10, y + 6, 60, 50, '#e8dfd0', '#181310');
    // Stepped upper attic crown & sculpted bronze quadriga / trophy silhouette on top
    outlinedBox(ctx, x + 8, y + 4, 64, 5, '#f5efe4', '#181310');
    rect(ctx, x + 9, y + 5, 62, 2, '#ffffff');
    // Sculpted bronze triumphal chariot crest crowning the arch
    outlinedBox(ctx, x + 29, y - 3, 22, 8, '#3b6e65', '#181310');
    rect(ctx, x + 31, y - 2, 18, 3, '#6da69b');
    rect(ctx, x + 37, y - 6, 6, 4, '#568f84');

    // Attic decorative marble relief panels (pure architectural reliefs, zero text!)
    outlinedBox(ctx, x + 13, y + 10, 14, 10, '#d6c8b0', '#181310');
    outlinedBox(ctx, x + 29, y + 10, 22, 10, '#f2eadc', '#181310');
    rect(ctx, x + 32, y + 13, 16, 1, '#9e8f7a');
    rect(ctx, x + 34, y + 16, 12, 1, '#9e8f7a');
    outlinedBox(ctx, x + 53, y + 10, 14, 10, '#d6c8b0', '#181310');

    // Projecting classical cornice separating attic from main order
    outlinedBox(ctx, x + 7, y + 21, 66, 4, '#f7f2e8', '#181310');
    rect(ctx, x + 8, y + 24, 64, 1, '#9e8e78');

    // 4 Fluted Corinthian Half-Columns flanking the central vault
    var cols = [x + 12, x + 23, x + 53, x + 64];
    for (var c = 0; c < cols.length; c++) {
      outlinedBox(ctx, cols[c], y + 25, 4, 29, '#f5efe4', '#181310');
      rect(ctx, cols[c] + 1, y + 26, 1, 27, '#ffffff');
      outlinedBox(ctx, cols[c] - 1, y + 25, 6, 3, '#e8cc84', '#181310'); // Corinthian capital
    }
    // Sculpted bas-relief story panels between flanking columns
    outlinedBox(ctx, x + 17, y + 30, 5, 8, '#c9b89e', '#181310');
    outlinedBox(ctx, x + 17, y + 40, 5, 9, '#c9b89e', '#181310');
    outlinedBox(ctx, x + 58, y + 30, 5, 8, '#c9b89e', '#181310');
    outlinedBox(ctx, x + 58, y + 40, 5, 9, '#c9b89e', '#181310');

    // Grand Central Coffered Vaulted Archway Opening
    fillEllipse(ctx, x + 40, y + 38, 11, 10, '#2e2722', '#181310');
    rect(ctx, x + 29, y + 38, 22, 18, '#2e2722');
    fillEllipse(ctx, x + 40, y + 39, 9, 8, '#544a42', null);
    rect(ctx, x + 31, y + 39, 18, 17, '#82776b');
    // Keystone & sunlit stone road passing right through arch
    outlinedBox(ctx, x + 38, y + 26, 4, 4, '#fff7e6', '#181310');
    rect(ctx, x + 32, y + 48, 16, 12, '#cfc1a9');
    rect(ctx, x + 34, y + 50, 12, 10, '#dfd3be');
  }

  // -------------------------------------------------------------------------
  // 3. LARGE MONUMENT B — FLAVIAN AMPHITHEATER (POZZUOLI / CAPUA COLOSSEUM)
  //    x: 786..892, y: 370..452 (106x82px) — 3-tier monumental Roman arena!
  // -------------------------------------------------------------------------
  function renderFlavianAmphitheater(ctx) {
    var cx = 839, cy = 412;

    // Ground plaza & deep 45-degree cast shadow
    fillEllipse(ctx, cx + 3, cy + 5, 51, 36, '#1f1a15', null);
    fillEllipse(ctx, cx, cy + 2, 50, 35, '#9e8c72', '#181310');

    // Outer 3-Tier Travertine & Brick Elliptical Arcade Shell
    fillEllipse(ctx, cx, cy, 48, 33, '#d9cbb3', '#181310');
    fillEllipse(ctx, cx, cy - 2, 47, 31, '#e8dcc6', '#181310');

    // Outer arched gallery openings wrapping around the southern sunlit facade!
    for (var a = 0; a < 18; a++) {
      var ang = 0.12 + (a / 17) * (Math.PI - 0.24);
      var ax = (cx + Math.cos(ang) * 43) | 0;
      var ay = (cy + Math.sin(ang) * 28) | 0;
      rect(ctx, ax - 2, ay - 3, 4, 6, '#362c24');
      rect(ctx, ax - 1, ay - 2, 2, 4, '#181310');
      // Upper tier smaller arch
      var ax2 = (cx + Math.cos(ang) * 45) | 0;
      var ay2 = (cy - 4 + Math.sin(ang) * 27) | 0;
      rect(ctx, ax2 - 1, ay2 - 2, 3, 3, '#4f4236');
    }

    // Stepped Interior Seating Bowl (Cavea) — 3 concentric limestone tiers
    fillEllipse(ctx, cx, cy - 2, 39, 25, '#bfb096', '#181310');
    fillEllipse(ctx, cx, cy - 2, 34, 21, '#a8977d', '#181310');
    fillEllipse(ctx, cx, cy - 2, 29, 17, '#8f7d64', '#181310');

    // Radial stone stairway aisles (Vomitoria)
    rect(ctx, cx - 1, cy - 27, 2, 10, '#6e5e4b');
    rect(ctx, cx - 1, cy + 15, 2, 10, '#6e5e4b');
    rect(ctx, cx - 39, cy - 3, 10, 2, '#6e5e4b');
    rect(ctx, cx + 29, cy - 3, 10, 2, '#6e5e4b');

    // Golden-Sand Oval Gladiator Arena Floor + Exposed Subterranean Hypogeum Vaults!
    fillEllipse(ctx, cx, cy - 1, 24, 13, '#e3c794', '#181310');
    fillEllipse(ctx, cx, cy - 1, 21, 10, '#ebd4a7', null);
    // Pozzuoli's famous central excavated underground hypogeum chambers & cross-corridor!
    outlinedBox(ctx, cx - 15, cy - 3, 30, 5, '#5e4936', '#181310');
    rect(ctx, cx - 13, cy - 2, 26, 3, '#33261c');
    for (var hx = cx - 11; hx <= cx + 9; hx += 5) {
      rect(ctx, hx, cy - 5, 3, 9, '#755c44');
      rect(ctx, hx + 1, cy - 4, 1, 7, '#261c14');
    }

    // Dramatic partially-preserved higher northern outer wall crest (classic Colosseum silhouette!)
    for (var na = Math.PI + 0.35; na < Math.PI * 2 - 0.35; na += 0.14) {
      var nx = (cx + Math.cos(na) * 46) | 0;
      var ny = (cy - 5 + Math.sin(na) * 29) | 0;
      outlinedBox(ctx, nx - 2, ny - 4, 5, 6, '#f2e8d5', '#181310');
      rect(ctx, nx - 1, ny - 2, 2, 3, '#473c32');
    }
  }

  // -------------------------------------------------------------------------
  // 4. LARGE MONUMENT C — AGRIGENTO DORIC TEMPLE & COLOSSAL FALLEN TELAMONE GIANT
  //    x: 784..904, y: 462..536 (120x74px) — Magna Graecia golden-tufa sanctuary!
  // -------------------------------------------------------------------------
  function renderAgrigentoSanctuaryAndTelamone(ctx) {
    var x = 788, y = 462;

    // Sacred Golden-Limestone Sanctuary Terrace Platform
    outlinedBox(ctx, x, y + 8, 120, 64, '#bfb096', '#181310');
    rect(ctx, x + 2, y + 10, 116, 60, '#d6c8ad');
    // Cast drop shadow
    ctx.globalAlpha = 0.25;
    rect(ctx, x + 8, y + 58, 56, 7, '#181310');
    rect(ctx, x + 68, y + 54, 46, 8, '#181310');
    ctx.globalAlpha = 1;

    // PART 1 (LEFT): Grand Golden-Tufa Doric Temple of Concordia (x+4..x+64, y+4..y+62)
    // 3-step crepidoma stone podium
    outlinedBox(ctx, x + 4, y + 50, 60, 12, '#bda473', '#181310');
    outlinedBox(ctx, x + 6, y + 46, 56, 12, '#d4ba87', '#181310');
    outlinedBox(ctx, x + 8, y + 42, 52, 11, '#e6cf9c', '#181310');
    // Dark inner cella sanctuary behind columns
    rect(ctx, x + 13, y + 24, 42, 22, '#594731');
    rect(ctx, x + 29, y + 32, 10, 14, '#241c14'); // Inner sanctuary doorway
    // 8 Monumental Fluted Golden-Tufa Doric Columns with wide Echinus capitals
    for (var c = 0; c < 8; c++) {
      var cx = x + 10 + c * 7;
      outlinedBox(ctx, cx, y + 23, 5, 24, '#e3c688', '#181310');
      rect(ctx, cx + 1, y + 24, 1, 22, '#fff2cc'); // Sunlit flute
      rect(ctx, cx + 3, y + 24, 1, 22, '#a88c56'); // Shaded flute
      outlinedBox(ctx, cx - 1, y + 21, 7, 3, '#edd39a', '#181310'); // Wide Doric capital
    }
    // Architrave, Triglyph-Metope Frieze & Intact Triangular Pediment
    outlinedBox(ctx, x + 7, y + 15, 54, 7, '#e6cb90', '#181310');
    for (var tr = x + 10; tr <= x + 56; tr += 7) {
      rect(ctx, tr, y + 16, 3, 4, '#9c7e47');
    }
    fillPoly(ctx, [[x + 5, y + 16], [x + 34, y + 2], [x + 63, y + 16]], '#181310');
    fillPoly(ctx, [[x + 8, y + 15], [x + 34, y + 4], [x + 60, y + 15]], '#ebd299');
    fillPoly(ctx, [[x + 14, y + 14], [x + 34, y + 7], [x + 54, y + 14]], '#bfa26b'); // Recessed tympanum

    // PART 2 (RIGHT): Iconic Agrigento Colossal Fallen Stone Giant ('Telamone') & Excavated Column Drums!
    // Excavated stone museum plinth (x+68..x+114, y+28..y+58)
    outlinedBox(ctx, x + 68, y + 26, 46, 30, '#8f7d64', '#181310');
    rect(ctx, x + 70, y + 28, 42, 26, '#a6947a');

    // Colossal Reclining Telamone Stone Giant lying horizontally across plinth (head on left, feet on right)
    // Sculpted archaic stone head with curls
    outlinedBox(ctx, x + 73, y + 36, 9, 10, '#dfd0b4', '#181310');
    rect(ctx, x + 74, y + 37, 6, 4, '#f5ebd6');
    rect(ctx, x + 75, y + 40, 2, 2, '#5e503d'); // Carved stone eye
    // Raised bent stone arms framing head (signature Telamone Atlas pose!)
    outlinedBox(ctx, x + 72, y + 30, 12, 5, '#d6c5a7', '#181310');
    outlinedBox(ctx, x + 72, y + 47, 12, 5, '#d6c5a7', '#181310');
    // Massive carved stone chest, torso & segmented ashlar blocks
    outlinedBox(ctx, x + 82, y + 33, 14, 16, '#e3d4b8', '#181310');
    rect(ctx, x + 83, y + 34, 12, 6, '#f7eedc');
    rect(ctx, x + 88, y + 34, 1, 14, '#8f7e65'); // Ancient stone block seam!
    rect(ctx, x + 83, y + 41, 12, 1, '#9c8b70');
    // Massive stone legs & feet extending right
    outlinedBox(ctx, x + 96, y + 35, 14, 6, '#dfd0b4', '#181310');
    outlinedBox(ctx, x + 96, y + 42, 14, 6, '#cfc0a3', '#181310');
    rect(ctx, x + 102, y + 35, 1, 13, '#8f7e65');

    // Scattered excavated fluted column drums & terracotta amphorae below Telamone
    outlinedBox(ctx, x + 72, y + 60, 9, 6, '#ebe0cc', '#181310');
    outlinedBox(ctx, x + 84, y + 61, 8, 5, '#dfd2bc', '#181310');
    outlinedBox(ctx, x + 96, y + 59, 10, 7, '#ebe0cc', '#181310');
    rect(ctx, x + 109, y + 59, 4, 6, '#c75938'); // Terracotta amphora
    rect(ctx, x + 110, y + 58, 2, 2, '#e3835d');
  }

  PixelCity.SceneComposer.defineBackdrop('napoli', function (composer) {
    composer.layer('L2_WATER_TERRAIN', 1, 'east_lago_daverno_waterfall_lake', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderLagoDAverno(ctx);
      // Clean aligned stone heritage walkways uniting West Heritage Park (x:252..424) & East Imperial Axis (x:822..834)
      outlinedBox(ctx, 272, 316, 10, 92, '#cfc1a9', '#181310');
      outlinedBox(ctx, 280, 356, 92, 10, '#cfc1a9', '#181310');
      outlinedBox(ctx, 390, 316, 10, 34, '#cfc1a9', '#181310');
      // East Imperial Travertine Avenue linking Caserta -> Arch of Trajan -> Flavian Amphitheater -> Agrigento
      outlinedBox(ctx, 822, 266, 12, 200, '#cfc1a9', '#181310');
      rect(ctx, 824, 268, 8, 196, '#dfd3be');
      // Eastern Tufa Path linking Lago d'Averno -> Terme Stabiane -> Sassi di Matera
      outlinedBox(ctx, 932, 314, 10, 122, '#c9baa2', '#181310');
    });

    composer.layer('L5_LANDMARKS', 2, 'east_large_southern_italian_relics', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderArchOfTrajan(ctx);
      renderFlavianAmphitheater(ctx);
      renderAgrigentoSanctuaryAndTelamone(ctx);
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* === SOUTHERN ITALY ICONS (CATEGORIES 1, 2, 3): SEA LANDMARKS, CULTURE & NATURE === */
(function (global) {
  'use strict';

  var PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  function rect(ctx, x, y, w, h, col) {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }

  function outlinedBox(ctx, x, y, w, h, fill, outline) {
    rect(ctx, x, y, w, h, outline || '#181310');
    rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }

  function pixelCircle(ctx, cx, cy, r, fill, outline) {
    cx |= 0; cy |= 0; r |= 0;
    var r2 = r * r, ro = r + 1, ro2 = ro * ro;
    for (var dy = -ro; dy <= ro; dy++) {
      for (var dx = -ro; dx <= ro; dx++) {
        var d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          ctx.fillStyle = fill;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        } else if (outline && d2 <= ro2) {
          ctx.fillStyle = outline;
          ctx.fillRect(cx + dx, cy + dy, 1, 1);
        }
      }
    }
  }

  function fillPoly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] | 0, pts[0][1] | 0);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] | 0, pts[i][1] | 0);
    ctx.closePath();
    ctx.fill();
  }

  // =========================================================================
  // CATEGORY 1: SEA & CLIFF LANDMARKS (Progressive Land-to-Sea Carving!)
  // =========================================================================

  // 1A. STROMBOLI VOLCANIC ISLAND ON DISTANT SEA HORIZON (x: 858..906, y: 74..106)
  function renderStromboliHorizon(ctx) {
    // Classic steep volcanic cone rising directly out of the Tyrrhenian horizon
    fillPoly(ctx, [[856, 106], [872, 86], [881, 75], [887, 75], [895, 86], [908, 106]], '#181310');
    fillPoly(ctx, [[858, 105], [873, 86], [882, 76], [886, 76], [894, 86], [906, 105]], '#3c3647');
    fillPoly(ctx, [[862, 105], [875, 86], [882, 77], [884, 84], [876, 105]], '#6e5e6e');
    // Subtle glowing crater vent + tiny white shoreline surf
    rect(ctx, 882, 75, 4, 2, '#ff6b35');
    rect(ctx, 883, 75, 2, 1, '#ffe066');
    rect(ctx, 855, 106, 54, 1, '#9fd4e8');
  }

  // 1B. POLIGNANO A MARE WHITE-LIMESTONE SEA-CLIFF COVE & GROTTA PALAZZESE (x: 78..134, y: 118..162)
  // =========================================================================
  // NORTHERNMOST COASTAL RAILWAY TRACK (y: 114..120, x: 126..1278)
  // =========================================================================
  function renderNorthernRailwayTrack(ctx) {
    // 1. Stone seafront retaining embankment along northernmost land edge (skipping gorge viaduct x: 964..1046)
    rect(ctx, 126, 111, 838, 1, '#181310');
    rect(ctx, 126, 112, 838, 2, '#a8987e');
    rect(ctx, 1046, 111, 234, 1, '#181310');
    rect(ctx, 1046, 112, 234, 2, '#a8987e');

    // Stone-cut lower railway retaining wall & drainage weep-arches (x: 126..964 & 1046..1278)
    rect(ctx, 126, 123, 838, 4, '#9c8c74');
    rect(ctx, 126, 126, 838, 1, '#181310');
    rect(ctx, 1046, 123, 234, 4, '#9c8c74');
    rect(ctx, 1046, 126, 234, 1, '#181310');
    // Subtle 45-degree SE shadow strip beneath railway embankment
    ctx.globalAlpha = 0.25;
    rect(ctx, 129, 127, 835, 3, '#181310');
    rect(ctx, 1049, 127, 231, 3, '#181310');
    ctx.globalAlpha = 1;
    for (var rw = 134; rw < 1272; rw += 18) {
      if (rw > 960 && rw < 1050) continue;
      rect(ctx, rw, 124, 4, 2, '#5c5042');
      rect(ctx, rw + 8, 123, 2, 3, '#c7b89e');
    }

    // 2. Waterfall Ravine 4-Arch Stone Masonry Railway Viaduct (x: 964..1046, y: 110..144)
    //    Spans cleanly across the 3-tier gorge waterfall (x: 984..1026)
    var vx0 = 964, vw = 82;
    // 45-degree cast shadow onto ravine slopes
    ctx.globalAlpha = 0.30;
    rect(ctx, vx0 + 3, 126, vw, 14, '#181310');
    ctx.globalAlpha = 1;
    // Viaduct masonry spandrel deck & stone parapet
    outlinedBox(ctx, vx0, 110, vw, 16, '#c7b89e', '#181310');
    rect(ctx, vx0 + 1, 111, vw - 2, 2, '#efe6d5'); // sunlit north parapet lip
    rect(ctx, vx0 + 1, 123, vw - 2, 2, '#dfd4be'); // south cornice lip
    // 5 heavy tapered stone piers descending into gorge walls + 4 semicircular stone arches
    for (var ap = 0; ap <= 4; ap++) {
      var px = vx0 + ap * 19;
      var pierH = (ap === 0 || ap === 4) ? 14 : 20;
      outlinedBox(ctx, px, 124, 6, pierH, '#b8a88e', '#181310');
      rect(ctx, px + 1, 125, 2, pierH - 2, '#dfd4be'); // sunlit west pier facet
      rect(ctx, px + 4, 125, 1, pierH - 2, '#7a6b57'); // shaded east pier facet
      rect(ctx, px - 1, 124 + pierH - 3, 8, 3, '#8c7e6a'); // pier plinth footing
      if (ap < 4) {
        // Semicircular arch opening + voussoir stone ring + raised keystone
        var ax = px + 6;
        rect(ctx, ax, 125, 13, 11, '#2a343b');
        pixelCircle(ctx, ax + 6, 131, 6, '#1f2c36', '#181310');
        // Cut-stone voussoir arch rim & central keystone
        rect(ctx, ax + 1, 124, 11, 2, '#dfd4be');
        rect(ctx, ax + 5, 123, 3, 3, '#efe6d5');
        // Glimpse of foaming ravine water beneath the middle arches
        if (ap === 1 || ap === 2) {
          rect(ctx, ax + 2, 133, 9, 4, '#4cc4cf');
          rect(ctx, ax + 4, 134, 5, 2, '#effafa');
        }
      }
    }

    // 3. Wide crushed granite ballast bed for 2.5x high-speed express train (y: 114..122)
    rect(ctx, 126, 114, 1154, 9, '#544e46');
    rect(ctx, 126, 115, 1154, 7, '#6e665c');
    // Alternating heavy timber sleepers (ties)
    for (var rx = 128; rx < 1278; rx += 5) {
      rect(ctx, rx, 115, 2, 7, '#38281d');
      rect(ctx, rx + 2, 115, 1, 7, '#261b13');
    }
    // Twin heavy gleaming steel rails with shadow edge
    rect(ctx, 126, 115, 1154, 1, '#e2e8f0');
    rect(ctx, 126, 116, 1154, 1, '#64748b');
    rect(ctx, 126, 120, 1154, 1, '#cbd5e1');
    rect(ctx, 126, 121, 1154, 1, '#475569');
    rect(ctx, 126, 123, 1154, 1, '#181310');

    // 4. Tall steel overhead catenary gantry masts & double contact wires (skipping tunnel bores)
    for (var cxp = 132; cxp < 1270; cxp += 88) {
      if ((cxp >= 138 && cxp <= 198) || (cxp >= 1064 && cxp <= 1134)) continue;
      rect(ctx, cxp - 1, 94, 2, 20, '#2a3038');
      rect(ctx, cxp,     94, 1, 20, '#64748b');
      rect(ctx, cxp - 3, 95, 7, 1, '#94a3b8'); // cantilever arm
      rect(ctx, cxp - 2, 98, 5, 1, '#475569');
    }
    ctx.globalAlpha = 0.40;
    rect(ctx, 194, 96, 874, 1, '#1e293b');
    rect(ctx, 194, 98, 874, 1, '#475569');
    rect(ctx, 1130, 96, 146, 1, '#1e293b');
    rect(ctx, 1130, 98, 146, 1, '#475569');
    ctx.globalAlpha = 1;

    // 5. West & East Mountain Railway Stone Tunnel Portals (sized for 2.5x Express Train y: 95..123)
    //    West Portal: Amalfi Mountain Spur (x: 142..194)
    //    East Portal: Monte Faito Mountain Spur (x: 1068..1130, cleanly west of Colosseum x: 1162)
    function drawRailwayMountainTunnel(tx0, tw) {
      var tx1 = tx0 + tw;
      // 45-degree SE shadow cast by mountain tunnel mass onto trackside
      ctx.globalAlpha = 0.32;
      fillPoly(ctx, [
        [tx0 + 4, 123], [tx1 + 6, 123], [tx1 + 12, 130], [tx0 + 10, 130]
      ], '#181310');
      ctx.globalAlpha = 1;

      // Stratified limestone hillside spur rising above the railway bore (y: 86..113)
      fillPoly(ctx, [
        [tx0 - 4, 112], [tx0 + 6, 92], [tx0 + (tw >> 1), 86], [tx1 - 6, 91], [tx1 + 4, 112]
      ], '#181310');
      fillPoly(ctx, [
        [tx0 - 3, 112], [tx0 + 7, 93], [tx0 + (tw >> 1), 87], [tx1 - 7, 92], [tx1 + 3, 112]
      ], '#a8987e');
      // Sunlit NW rock facet
      fillPoly(ctx, [
        [tx0 - 2, 111], [tx0 + 7, 93], [tx0 + (tw >> 1), 87], [tx0 + (tw >> 1) - 2, 108]
      ], '#c7b89e');
      // Horizontal limestone bedding lines on tunnel hillside
      rect(ctx, tx0 + 6, 97, tw - 12, 1, '#6e6050');
      rect(ctx, tx0 + 3, 103, tw - 6, 1, '#6e6050');
      // Olive-maquis & alpine pine crown atop the mountain spur
      fillPoly(ctx, [
        [tx0 + 7, 94], [tx0 + (tw >> 1), 87], [tx1 - 8, 93], [tx1 - 12, 97], [tx0 + 10, 97]
      ], '#566e39');
      rect(ctx, tx0 + 12, 90, Math.max(8, tw - 24), 3, '#667d42');
      rect(ctx, tx0 + 16, 89, Math.max(6, tw - 34), 2, '#7e9450');

      // Twin Cut-Stone Tunnel Portal Facades (West Mouth at tx0, East Mouth at tx1 - 12)
      var mouths = [tx0, tx1 - 12];
      for (var mi = 0; mi < mouths.length; mi++) {
        var mx = mouths[mi];
        // Heavy ashlar masonry portal headwall spanning y: 96..124 (clears 2.5x train height!)
        outlinedBox(ctx, mx, 96, 12, 28, '#bfb096', '#181310');
        rect(ctx, mx + 1, 97, 10, 2, '#efe6d5'); // sunlit cornice coping
        rect(ctx, mx + 1, 99, 2, 24, '#dfd4be'); // sunlit west quoin pier
        rect(ctx, mx + 9, 99, 2, 24, '#8c7e6a'); // shaded east quoin pier
        // Deep dark arched tunnel bore mouth (rails visually pass straight inside)
        rect(ctx, mx + 3, 102, 6, 21, '#181310');
        rect(ctx, mx + 4, 103, 4, 19, '#231e1b');
        // Cut-stone voussoir arch ring & bright central keystone
        rect(ctx, mx + 3, 100, 6, 2, '#dfd4be');
        rect(ctx, mx + 5, 99, 2, 3, '#ffffff');
        // Warm amber tunnel safety signal lamp beside portal mouth
        rect(ctx, mx + (mi === 0 ? 1 : 9), 107, 2, 2, '#ffb84d');
        // Flared stone wing-wall buttress anchoring portal into embankment
        var wx = (mi === 0) ? (mx - 4) : (mx + 12);
        outlinedBox(ctx, wx, 109, 4, 15, '#a8987e', '#181310');
        rect(ctx, wx + 1, 110, 2, 2, '#dfd4be');
      }

      // Solid stone tunnel vault roof connecting west & east portal heads (above rail track)
      outlinedBox(ctx, tx0 + 11, 97, tw - 22, 16, '#8f806c', '#181310');
      rect(ctx, tx0 + 12, 98, tw - 24, 3, '#c7b89e');
      rect(ctx, tx0 + 12, 104, tw - 24, 1, '#5c5042');
      // Subtle recessed ventilation arches along the tunnel flank
      for (var vx = tx0 + 16; vx < tx1 - 16; vx += 10) {
        rect(ctx, vx, 106, 4, 5, '#3b332b');
        rect(ctx, vx + 1, 107, 2, 3, '#1e1916');
      }
    }

    drawRailwayMountainTunnel(142, 52);
    drawRailwayMountainTunnel(1068, 62);
  }

  // =========================================================================
  // NORTHEAST CORNER HERO LANDMARK: HIGH-DETAIL ROUND COLOSSEUM (cx: 1212, cy: 192)
  // 2-Pass architecture: solid curved travertine shell first, then crisp punched
  // arched window openings (sky-blue peek-through & warm amber glow) + pilasters!
  // =========================================================================
  function renderNortheastColosseum(ctx) {
    var cx = 1212;
    var cy = 194;
    var rxOut = 50;
    var ryOut = 23;
    var rxIn = 35;
    var ryIn = 15;

    // Helper: authentic stepped Colosseum silhouette (4-story tall left outer wall -> 3-story right ring)
    function colosseumWallHeight(angleRad) {
      var norm = ((angleRad % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      if (norm > 2.18 && norm < 4.58) {
        return 48; // Full 4-story intact outer wall on left!
      } else if (norm >= 1.92 && norm <= 2.18) {
        // Dramatic diagonal stepped ruin break on front-left
        var t1 = (norm - 1.92) / 0.26;
        return Math.round(33 + t1 * 15);
      } else if (norm >= 4.58 && norm <= 4.86) {
        var t2 = (4.86 - norm) / 0.28;
        return Math.round(33 + t2 * 15);
      }
      return 33; // 3-story curved inner/right arcade ring
    }

    // 1. Sunlit Travertine Elliptical Forecourt Piazza, Approach Walkway & Lawn Edge
    for (var py = -29; py <= 29; py++) {
      var pSpan = Math.round(58 * Math.sqrt(Math.max(0, 1 - (py * py) / (29 * 29))));
      if (pSpan > 0) {
        rect(ctx, cx - pSpan, cy + py + 4, pSpan * 2, 1, ((py & 1) === 0) ? '#cbb69a' : '#bfaa8c');
      }
    }
    // Roman stone approach walkway leading southwest toward the moved road
    rect(ctx, cx - 12, cy + 20, 18, 16, '#8f8780');
    rect(ctx, cx - 10, cy + 20, 14, 16, '#a69e96');
    rect(ctx, cx - 13, cy + 20, 1, 16, '#5c544c');
    rect(ctx, cx + 6,  cy + 20, 1, 16, '#5c544c');

    // Ground drop shadow under Colosseum footprint
    ctx.globalAlpha = 0.36;
    for (var sy = -23; sy <= 23; sy++) {
      var sSpan = Math.round(52 * Math.sqrt(Math.max(0, 1 - (sy * sy) / (23 * 23))));
      if (sSpan > 0) rect(ctx, cx - sSpan + 3, cy + sy + 4, sSpan * 2, 1, '#181310');
    }
    ctx.globalAlpha = 1;

    // 2. Back Half of Elliptical Wall (PI .. 2PI): Solid stone first, then punched sky-blue arch holes!
    var backSteps = 140;
    var k, ang, wx, wy, hWall;
    for (k = 0; k <= backSteps; k++) {
      ang = Math.PI + (k / backSteps) * Math.PI;
      wx = Math.round(cx + Math.cos(ang) * rxOut);
      wy = Math.round(cy + Math.sin(ang) * ryOut);
      hWall = colosseumWallHeight(ang);
      var bShade = Math.cos(ang) < -0.15 ? '#b39f86' : '#8f7d67';
      rect(ctx, wx - 1, wy - hWall, 3, hWall + 1, bShade);
      rect(ctx, wx - 1, wy - hWall - 1, 3, 1, '#181310');
      // Subtle cornice lines on back wall
      rect(ctx, wx - 1, wy - 31, 3, 1, '#cfc0a8');
      if (hWall > 38) rect(ctx, wx - 1, wy - 44, 3, 1, '#cfc0a8');
    }
    // Punch crisp arched openings through the upper back wall so sky peeks through!
    for (var bb = 0; bb < 10; bb++) {
      var bAng = Math.PI + 0.25 + (bb / 9) * (Math.PI - 0.50);
      var bwx = Math.round(cx + Math.cos(bAng) * rxOut);
      var bwy = Math.round(cy + Math.sin(bAng) * ryOut);
      var bh = colosseumWallHeight(bAng);
      var bArchW = Math.max(2, Math.round(4 * Math.abs(Math.sin(bAng))));
      var halfBW = bArchW >> 1;
      // Upper back arch showing bright sky-blue peek-through
      rect(ctx, bwx - halfBW, bwy - bh + 9, bArchW, 5, '#76c0e6');
      rect(ctx, bwx - halfBW, bwy - bh + 8, bArchW, 1, '#3b3026');
      // Lower back gallery arch
      rect(ctx, bwx - halfBW, bwy - bh + 18, bArchW, 5, '#3b3026');
    }

    // 3. Recessed Interior Elliptical Seating Bowl (Cavea) & Sandy Roman Arena Floor
    for (var iy = -ryIn; iy <= ryIn; iy++) {
      var iSpan = Math.round(rxIn * Math.sqrt(Math.max(0, 1 - (iy * iy) / (ryIn * ryIn))));
      if (iSpan > 0) {
        rect(ctx, cx - iSpan, cy + iy - 12, iSpan * 2, 1, ((iy & 1) === 0) ? '#94826b' : '#786753');
      }
    }
    for (var ay = -9; ay <= 9; ay++) {
      var aSpan = Math.round(22 * Math.sqrt(Math.max(0, 1 - (ay * ay) / (9 * 9))));
      if (aSpan > 0) {
        rect(ctx, cx - aSpan, cy + ay - 6, aSpan * 2, 1, '#dbc59e'); // warm sandy arena floor
        if (ay > -4 && ay < 4 && (ay & 1) === 0) {
          rect(ctx, cx - Math.max(2, aSpan - 5), cy + ay - 6, Math.max(4, (aSpan - 5) * 2), 1, '#665645');
        }
      }
    }

    // 4. FRONT FACADE PASS A — Solid Curved Travertine Shell + Horizontal Cornices (0 .. PI)
    var frontCols = 160;
    for (k = 0; k <= frontCols; k++) {
      ang = (k / frontCols) * Math.PI;
      wx = Math.round(cx + Math.cos(ang) * rxOut);
      wy = Math.round(cy + Math.sin(ang) * ryOut);
      hWall = colosseumWallHeight(ang);

      var light = -Math.cos(ang) * 0.55 + Math.sin(ang) * 0.45;
      var stoneMain = light > 0.32 ? '#d6c4aa' : (light > -0.15 ? '#bfa98e' : '#99856e');
      var stoneHi   = light > 0.15 ? '#ede0c8' : '#d2c2aa';
      var stoneLo   = '#6b5a49';

      // Solid curved travertine body + top & bottom dark outline
      rect(ctx, wx - 1, wy - hWall, 3, hWall + 1, stoneMain);
      rect(ctx, wx - 1, wy - hWall - 1, 3, 1, '#181310');
      rect(ctx, wx - 1, wy + 1, 3, 1, '#181310');

      // Subtle weathered horizontal stone courses
      if (((wx + wy) & 3) === 0) {
        rect(ctx, wx, wy - hWall + 5, 1, 1, stoneLo);
      }

      // 3 Projecting Horizontal Story Cornice Bands (Ground, 2nd, 3rd)
      for (var tBand = 1; tBand <= 3; tBand++) {
        var cY = wy - tBand * 11;
        rect(ctx, wx - 1, cY, 3, 2, stoneHi);
        rect(ctx, wx - 1, cY + 2, 3, 1, stoneLo);
      }
      // 4th Attic Crown Cornice on tall left outer wall
      if (hWall > 36) {
        rect(ctx, wx - 1, wy - hWall, 3, 2, stoneHi);
        rect(ctx, wx - 1, wy - hWall + 2, 3, 1, stoneLo);
      }
    }

    // 5. FRONT FACADE PASS B — PUNCH OUT ALL 13 CRISP ARCHED WINDOW BAYS & ENGAGED PILASTERS!
    // Drawn strictly AFTER Pass A so every single arch hole ("구멍 송송") is razor-sharp!
    var numBays = 13;
    for (var bay = 0; bay < numBays; bay++) {
      // Evenly distributed around the front curved ellipse (right = 0 .. left = 12)
      var bayAng = 0.16 + (bay / (numBays - 1)) * (Math.PI - 0.32);
      var bx = Math.round(cx + Math.cos(bayAng) * rxOut);
      var by = Math.round(cy + Math.sin(bayAng) * ryOut);
      var bhWall = colosseumWallHeight(bayAng);
      var sinA = Math.sin(bayAng);
      // Perspective-foreshortened arch width: 5px at center, 3px near curving left/right flanks
      var archW = sinA > 0.78 ? 5 : (sinA > 0.45 ? 4 : 3);
      var halfW = archW >> 1;

      // Engaged bright travertine pilasters flanking each arch bay
      var pilLeftX = bx - halfW - 1;
      var pilRightX = bx + (archW - halfW);
      rect(ctx, pilLeftX,  by - bhWall + 3, 1, bhWall - 3, '#efe3ce');
      rect(ctx, pilRightX, by - bhWall + 3, 1, bhWall - 3, '#6b5a49');

      // Punch 3 stacked stories of crisp rounded Roman arches!
      for (var tier = 0; tier < 3; tier++) {
        var tBot = by - tier * 11;
        var archH = tier === 0 ? 8 : 7;
        var archTop = tBot - archH;

        // Determine authentic arch fill matching reference photo (sky peek, warm amber glow, or deep vault)
        var isSkyPeek =
          (tier === 2 && (bay === 6 || bay === 7 || bay === 9 || bay === 10)) ||
          (tier === 1 && bay === 6);
        var isWarmGlow =
          (tier === 1 && (bay === 1 || bay === 2 || bay === 8 || bay === 9 || bay === 10 || bay === 11)) ||
          (tier === 2 && (bay === 10 || bay === 11)) ||
          (tier === 0 && (bay === 6 || bay === 7));

        var holeCol = isSkyPeek ? '#7ec8eb' : (isWarmGlow ? '#e88224' : '#1f1812');
        var coreCol = isSkyPeek ? '#bfe8ff' : (isWarmGlow ? '#ffd270' : '#30261d');

        // Rounded Roman arch cutout: narrower crown row + full-width arch body
        if (archW >= 4) {
          rect(ctx, bx - halfW + 1, archTop, archW - 2, 1, holeCol);
          rect(ctx, bx - halfW, archTop + 1, archW, archH - 1, holeCol);
        } else {
          rect(ctx, bx - halfW, archTop, archW, archH, holeCol);
        }
        // Subtle 1px dark stone shadow inside left/top rim of arch vault for 3D thickness
        rect(ctx, bx - halfW, archTop + 1, 1, archH - 1, isSkyPeek ? '#5da6cc' : '#140f0b');

        // Bright inner glow core (warm golden uplight or sky-blue highlight)
        if (archW >= 4) {
          rect(ctx, bx - halfW + 1, archTop + 2, archW - 2, archH - 3, coreCol);
        } else if (isSkyPeek || isWarmGlow) {
          rect(ctx, bx, archTop + 2, 1, archH - 3, coreCol);
        }

        // Stone parapet sill at bottom of 2nd & 3rd story arches
        if (tier > 0) {
          rect(ctx, bx - halfW, tBot - 1, archW, 1, '#a69076');
        }
      }

      // 4th Attic Story crisp dark square windows on tall left intact wall!
      if (bhWall >= 42) {
        var winW = archW >= 4 ? 3 : 2;
        var winX = bx - (winW >> 1);
        var winY = by - bhWall + 5;
        rect(ctx, winX, winY, winW, 4, '#1c1610');
        rect(ctx, winX, winY - 1, winW, 1, '#efe3ce'); // window lintel
      }
    }

    // Crisp left & right outer vertical silhouette outline
    rect(ctx, cx - rxOut - 2, cy - 48, 1, 50, '#181310');
    rect(ctx, cx + rxOut + 2, cy - 33, 1, 35, '#181310');
  }

  function renderPolignanoCliffCove(ctx) {
    // Progressively carve emerald Lama Monachile pebble cove inlet into the northern cliff headland
    fillPoly(ctx, [[72, 134], [110, 128], [122, 140], [116, 152], [74, 150]], '#298fb3');
    fillPoly(ctx, [[84, 136], [112, 132], [119, 141], [112, 149], [86, 148]], '#52c7c9');
    rect(ctx, 111, 134, 7, 13, '#e3d0a8'); // Tiny pebble cove beach tucked between white cliffs!
    rect(ctx, 109, 135, 2, 11, '#ffffff');

    // Dramatic overhanging white Apulian limestone cliffs framing the cove (north & south)
    fillPoly(ctx, [[86, 118], [134, 118], [134, 135], [108, 134], [88, 131]], '#d8d0c0');
    rect(ctx, 88, 128, 44, 4, '#a69c8c');
    rect(ctx, 88, 132, 44, 1, '#181310');
    fillPoly(ctx, [[90, 148], [134, 148], [134, 162], [92, 162]], '#cfc5b4');
    rect(ctx, 90, 148, 44, 2, '#181310');

    // Famous candlelit Grotta Palazzese cliff-cave restaurant arched inside the limestone overhang!
    pixelCircle(ctx, 102, 129, 5, '#1e1714', '#181310');
    rect(ctx, 98, 128, 9, 4, '#2b1e16');
    rect(ctx, 99, 129, 7, 2, '#ffae42'); // Warm candlelit dining glow inside the cave!
    rect(ctx, 101, 129, 3, 1, '#fff3b8');

    // Stacked whitewashed Puglian cliffside houses perched right on the white limestone ledge!
    var pHouses = [[92, 118, 11, 9], [104, 117, 12, 10], [117, 118, 12, 9], [102, 150, 13, 10], [116, 150, 12, 10]];
    for (var i = 0; i < pHouses.length; i++) {
      var hx = pHouses[i][0], hy = pHouses[i][1], hw = pHouses[i][2], hh = pHouses[i][3];
      outlinedBox(ctx, hx, hy, hw, hh, '#f5f0e4', '#181310');
      rect(ctx, hx + 1, hy + 1, hw - 2, 2, '#ffffff');
      rect(ctx, hx + 3, hy + 4, 2, 3, '#26384a');
      rect(ctx, hx + 7, hy + 4, 2, 3, '#26384a');
    }
    // Tiny cliff-diver figure standing on the south limestone diving ledge!
    rect(ctx, 95, 146, 2, 3, '#d9382e');
    rect(ctx, 95, 145, 2, 1, '#f0c49c');
  }

  // 1C. CAPRI BLUE GROTTO (GROTTA AZZURRA — carved limestone sea-cliff cavern at x: 74..120, y: 422..456)
  function renderCapriBlueGrotto(ctx) {
    // Progressively jutting pale Capri limestone cliff promontory over the sea
    fillPoly(ctx, [[76, 434], [90, 422], [118, 422], [120, 454], [92, 454], [76, 446]], '#181310');
    fillPoly(ctx, [[78, 434], [91, 423], [117, 423], [118, 452], [93, 452], [78, 445]], '#bfb4a2');
    fillPoly(ctx, [[82, 432], [93, 424], [114, 424], [110, 435], [84, 435]], '#e0d6c5');
    // Green Mediterranean cliff cap scrub
    rect(ctx, 92, 424, 18, 4, '#4d7a42');
    rect(ctx, 96, 423, 10, 2, '#6ea354');

    // Deep arched sea-cave mouth with LUMINOUS ELECTRIC-CYAN BLUE GROTTO GLOW pouring into the sea!
    pixelCircle(ctx, 90, 444, 11, '#0891b2', null);
    pixelCircle(ctx, 90, 444, 8,  '#00d4ff', null);
    pixelCircle(ctx, 94, 442, 7,  '#141c24', '#181310');
    rect(ctx, 88, 442, 12, 8, '#0c2336');
    // Electric-neon turquoise underwater reflection inside cave opening
    rect(ctx, 86, 445, 13, 4, '#00e5ff');
    rect(ctx, 88, 446, 9,  2, '#a5f3fc');
    rect(ctx, 82, 448, 8,  2, '#38e8ff');

    // Tiny wooden rowboat with red trim entering the Blue Grotto
    rect(ctx, 74, 446, 9, 3, '#181310');
    rect(ctx, 75, 447, 7, 1, '#e85d3f');
    rect(ctx, 77, 445, 2, 2, '#f5efe4');
  }

  // 1D. CASTEL DELL'OVO (NAPLES SEA ISLAND FORTRESS & BORGO MARINARI BRIDGE — x: 842..934, y: 650..716)
  function renderCastelDellOvo(ctx) {
    var x = 846, y = 656;

    // Stone-arched Borgo Marinari causeway connecting seafront viaduct shore down to Megaride Island
    outlinedBox(ctx, x + 36, y - 8, 12, 18, '#b5a48e', '#181310');
    rect(ctx, x + 38, y - 7, 8, 16, '#dfd3be');
    rect(ctx, x + 37, y - 5, 2, 12, '#7d6e5d');
    rect(ctx, x + 45, y - 5, 2, 12, '#7d6e5d');

    // Megaride rocky volcanic sea islet + turquoise surf halo
    fillPoly(ctx, [[x - 4, y + 48], [x + 8, y + 36], [x + 76, y + 36], [x + 86, y + 48], [x + 74, y + 56], [x + 8, y + 56]], '#4cb8c4');
    fillPoly(ctx, [[x, y + 47], [x + 10, y + 38], [x + 74, y + 38], [x + 82, y + 47], [x + 72, y + 54], [x + 10, y + 54]], '#181310');
    fillPoly(ctx, [[x + 2, y + 46], [x + 11, y + 39], [x + 73, y + 39], [x + 80, y + 46], [x + 71, y + 52], [x + 11, y + 52]], '#6e6254');
    rect(ctx, x - 3, y + 52, 88, 2, '#eefafa'); // Crashing Gulf surf foam around fortress base!

    // Golden Neapolitan Volcanic-Tufa Fortress Curtain Walls & Sea Bastions
    outlinedBox(ctx, x + 8, y + 16, 66, 28, '#c7a46e', '#181310');
    rect(ctx, x + 9, y + 17, 64, 5, '#e3c48d'); // Sunlit upper rampart walkway
    rect(ctx, x + 9, y + 38, 64, 5, '#8f7045'); // Weathered sea-spray lower masonry
    // Crenellated battlements & cannon embrasures
    for (var cr = x + 10; cr < x + 70; cr += 6) {
      outlinedBox(ctx, cr, y + 13, 4, 4, '#d9b882', '#181310');
      rect(ctx, cr + 1, y + 25, 2, 4, '#241d17'); // Fortress gun-slit windows
    }
    // Tall West Cylindrical Watchtower (Torre Normandia) & East Keep Bastion
    outlinedBox(ctx, x + 10, y + 4, 16, 38, '#bfa06b', '#181310');
    rect(ctx, x + 11, y + 5, 6, 36, '#e6c891');
    outlinedBox(ctx, x + 9, y + 2, 18, 4, '#d9b882', '#181310');
    outlinedBox(ctx, x + 56, y + 8, 16, 34, '#b59460', '#181310');
    rect(ctx, x + 57, y + 9, 5, 32, '#dec087');
    // Central arched sea-gate & Borgo Marinari colorful waterfront houses + moored skiffs
    outlinedBox(ctx, x + 36, y + 28, 12, 15, '#2b221b', '#181310');
    rect(ctx, x + 38, y + 30, 8, 12, '#4a3b2e');
    // Tiny Borgo Marinari seafood terrace umbrellas & moored boat
    rect(ctx, x + 28, y + 42, 6, 4, '#d9483b');
    rect(ctx, x + 50, y + 42, 6, 4, '#2d7ec4');
  }

  // =========================================================================
  // CATEGORY 3: SALINE DI TRAPANI, FICHI D'INDIA CACTI & MILLENNIAL OLIVES
  // =========================================================================

  // 3A. SALINE DI TRAPANI (SICILIAN PINK SALT PANS, WHITE SALT PYRAMIDS & SALT WINDMILL — x: 220..310, y: 454..502)
  function renderSalineDiTrapani(ctx) {
    var x = 220, y = 454;
    // Outer stone/earth salt-pan basin frame
    outlinedBox(ctx, x, y, 90, 48, '#b8a88e', '#181310');
    // Geometric grid of pink, rose-peach & turquoise evaporation salt ponds!
    var pondCols = [
      ['#e89fad', '#f2b8c2'], ['#d98899', '#eba4b3'], ['#e6b09c', '#f5c7b5'],
      ['#72c4c4', '#9be0e0'], ['#f0b2be', '#fad0d8'], ['#d996a8', '#edaec0']
    ];
    for (var row = 0; row < 2; row++) {
      for (var col = 0; col < 3; col++) {
        var px = x + 3 + col * 24;
        var py = y + 3 + row * 21;
        var pc = pondCols[(row * 3 + col) % pondCols.length];
        outlinedBox(ctx, px, py, 22, 19, pc[0], '#8c7b65');
        rect(ctx, px + 2, py + 2, 18, 4, pc[1]); // Sunlit pink brine shimmer
        rect(ctx, px + 5, py + 11, 8, 1, '#fff2f5'); // Salt crust glint
      }
    }
    // Glistening White Pyramidal Salt Harvest Mounds covered with tiny terracotta tiles on top!
    var mounds = [[x + 76, y + 16], [x + 83, y + 26], [x + 77, y + 38]];
    for (var m = 0; m < mounds.length; m++) {
      var mx = mounds[m][0], my = mounds[m][1];
      fillPoly(ctx, [[mx - 6, my + 4], [mx, my - 4], [mx + 6, my + 4]], '#181310');
      fillPoly(ctx, [[mx - 5, my + 3], [mx, my - 3], [mx + 5, my + 3]], '#f5f8fa');
      fillPoly(ctx, [[mx - 4, my + 3], [mx, my - 3], [mx, my + 3]], '#ffffff');
      rect(ctx, mx - 2, my - 3, 4, 2, '#c95638'); // Classic Trapani terracotta tile cap protecting salt!
    }
    // Classic Trapani Stone Salt-Pumping Windmill on west dike (x+74, y+4)
    outlinedBox(ctx, x + 76, y + 1, 9, 12, '#e3d6be', '#181310');
    fillPoly(ctx, [[x + 75, y + 1], [x + 80, y - 4], [x + 86, y + 1]], '#b84c30');
    rect(ctx, x + 73, y - 2, 15, 1, '#f5ebd6');
    rect(ctx, x + 80, y - 8, 1, 13, '#f5ebd6');
  }

  // 3B. SICILIAN PRICKLY PEAR CACTI (FICHI D'INDIA) & MILLENNIAL PUGLIAN GNARLED OLIVES
  function renderFichiDIndiaAndAncientOlives(ctx) {
    // 14 Prickly Pear Cactus clumps with bright orange-red cactus fruits around quarry, Matera, Paestum & south hills
    var cacti = [
      [982, 412], [992, 488], [978, 514], [1004, 526], [1160, 524],
      [912, 496], [898, 526], [312, 446], [234, 414], [198, 526],
      [152, 488], [344, 434], [438, 474], [484, 486]
    ];
    for (var i = 0; i < cacti.length; i++) {
      var cx = cacti[i][0], cy = cacti[i][1];
      // Ground shadow
      rect(ctx, cx - 3, cy + 2, 8, 2, '#3a4a2c');
      // Flat jade-green cactus pads
      outlinedBox(ctx, cx - 2, cy - 3, 5, 6, '#3f8a4c', '#181310');
      outlinedBox(ctx, cx - 5, cy - 5, 4, 4, '#52a35b', '#181310');
      outlinedBox(ctx, cx + 2, cy - 5, 4, 4, '#52a35b', '#181310');
      // Bright orange-red prickly pear fruits (Fichi d'India!)
      rect(ctx, cx - 4, cy - 6, 2, 2, '#f05a28');
      rect(ctx, cx + 3, cy - 6, 2, 2, '#f59e0b');
      rect(ctx, cx,     cy - 4, 2, 1, '#e63946');
    }

    // 7 Sculptural Millennial Puglian Gnarled Olive Trees (wide twisted ancient trunk + silvery-sage canopy)
    var olives = [
      [338, 294], [436, 296], [1082, 256], [1014, 296], [346, 378], [436, 378], [462, 444]
    ];
    for (var o = 0; o < olives.length; o++) {
      var ox = olives[o][0], oy = olives[o][1];
      // Cast shadow
      ctx.globalAlpha = 0.25;
      pixelCircle(ctx, ox + 1, oy + 2, 8, '#181310', null);
      ctx.globalAlpha = 1;
      // Wide gnarled, twisted millennial trunk
      rect(ctx, ox - 3, oy - 4, 7, 7, '#181310');
      rect(ctx, ox - 2, oy - 3, 5, 5, '#6e5842');
      rect(ctx, ox - 1, oy - 3, 2, 5, '#9c8369'); // Silvered ancient bark highlight
      rect(ctx, ox + 1, oy - 2, 1, 3, '#3b2e21'); // Twisted trunk hollow
      // Lush multi-lobe silvery-green Mediterranean olive crown
      pixelCircle(ctx, ox - 4, oy - 7, 5, '#6b8c66', '#181310');
      pixelCircle(ctx, ox + 4, oy - 7, 5, '#597a54', '#181310');
      pixelCircle(ctx, ox,     oy - 10, 6, '#84a87d', '#181310');
      rect(ctx, ox - 3, oy - 12, 6, 3, '#b0cca8'); // Silvery sunlit olive leaves!
    }
  }

  // =========================================================================
  // CATEGORY 2: SOUTHERN STREET CULTURE (APE, VESPA, CARRETTO, LUMINARIE, STALLS)
  // =========================================================================
  function renderSouthernCultureProps(ctx) {
    // 2A. 4 Piaggio Ape 3-Wheeler Trucks loaded with Sorrento Lemons & San Marzano Tomatoes!
    var apes = [
      [516, 636, '#2e86c1', '#ffe033'], // Service Park blue Ape with yellow lemons
      [318, 594, '#27ae60', '#e63946'], // Porto Pescatori green Ape with red tomatoes
      [292, 234, '#d9483b', '#ffe033'], // Campania orchard red Ape with lemons
      [584, 382, '#f2c94c', '#e63946']  // Piazza del Duomo yellow Ape with tomatoes
    ];
    for (var a = 0; a < apes.length; a++) {
      var ax = apes[a][0], ay = apes[a][1];
      rect(ctx, ax, ay + 6, 12, 2, '#1f1a16');
      // Cargo bed + stacked produce
      outlinedBox(ctx, ax, ay + 1, 8, 5, '#8c6239', '#181310');
      rect(ctx, ax + 1, ay, 6, 3, apes[a][3]); // Bright lemons or tomatoes!
      // Narrow iconic Ape front cab & single front wheel
      outlinedBox(ctx, ax + 7, ay - 1, 5, 7, apes[a][2], '#181310');
      rect(ctx, ax + 9, ay, 2, 2, '#bce3f5'); // Windshield
      rect(ctx, ax + 2, ay + 5, 2, 2, '#181310'); // Rear wheel
      rect(ctx, ax + 10, ay + 5, 2, 2, '#181310'); // Front single wheel
    }

    // 2B. 6 Parked Pastel Vespa Scooters (mint, sky blue, red, cream)
    var vespas = [
      [614, 368, '#58c9b9'], [662, 364, '#e63946'], [628, 514, '#5dade2'],
      [718, 638, '#f5d76e'], [478, 596, '#58c9b9'], [106, 362, '#e63946']
    ];
    for (var v = 0; v < vespas.length; v++) {
      var vx = vespas[v][0], vy = vespas[v][1];
      rect(ctx, vx, vy + 3, 7, 1, '#181310');
      rect(ctx, vx, vy + 1, 6, 3, '#181310');
      rect(ctx, vx + 1, vy + 1, 4, 2, vespas[v][2]); // Rounded Vespa rear cowling
      rect(ctx, vx + 5, vy - 1, 2, 4, '#181310');
      rect(ctx, vx + 5, vy, 1, 2, vespas[v][2]); // Front legshield
      rect(ctx, vx + 5, vy - 1, 1, 1, '#fff5b8'); // Headlamp
    }

    // 2C. 2 Sicilian Traditional Painted Carts (Carretto Siciliano — primary yellow/red/blue!)
    var carts = [[446, 174], [316, 384]];
    for (var c = 0; c < carts.length; c++) {
      var cx = carts[c][0], cy = carts[c][1];
      // Ornate yellow/red/blue painted cart box
      outlinedBox(ctx, cx, cy, 13, 7, '#f7c934', '#181310');
      rect(ctx, cx + 2, cy + 2, 3, 3, '#d93628');
      rect(ctx, cx + 6, cy + 2, 3, 3, '#2563ad');
      rect(ctx, cx + 10, cy + 2, 2, 3, '#d93628');
      // Oversized spoked Sicilian cart wheel
      pixelCircle(ctx, cx + 6, cy + 7, 4, '#d93628', '#181310');
      pixelCircle(ctx, cx + 6, cy + 7, 2, '#f7c934', null);
      // Plumed horse shafts
      rect(ctx, cx + 13, cy + 4, 5, 1, '#5c3c24');
    }

    // 2D. Quartieri Spagnoli Sky-Blue SSC Napoli Banners, Majolica Ceramic Tile Benches,
    //     Sorrento Limoncello & Lucky Red Cornicello Stalls!
    // Sky-blue & white Neapolitan pride banners across Centro Storico balconies
    var nb = [[592, 332], [656, 332], [612, 386], [666, 386]];
    for (var n = 0; n < nb.length; n++) {
      outlinedBox(ctx, nb[n][0], nb[n][1], 10, 5, '#1992d4', '#181310');
      rect(ctx, nb[n][0] + 3, nb[n][1] + 1, 4, 3, '#ffffff');
      rect(ctx, nb[n][0] + 4, nb[n][1] + 2, 2, 1, '#1992d4');
    }
    // Vietri Majolica Ceramic Tile Benches (yellow/blue/emerald geometric pattern)
    var benches = [[96, 388], [588, 366], [684, 366], [568, 654], [696, 654]];
    for (var b = 0; b < benches.length; b++) {
      var bx = benches[b][0], by = benches[b][1];
      outlinedBox(ctx, bx, by, 10, 4, '#f5d442', '#181310');
      rect(ctx, bx + 2, by + 1, 2, 2, '#1e6bb8');
      rect(ctx, bx + 4, by + 1, 2, 2, '#ffffff');
      rect(ctx, bx + 6, by + 1, 2, 2, '#2e945e');
    }
    // Limoncello & Lucky Red Cornicello Chili Amulet Stalls on Service Park Promenade
    // Limoncello yellow-and-white striped kiosk (x: 594, y: 652)
    outlinedBox(ctx, 594, 650, 14, 9, '#f5e8c8', '#181310');
    rect(ctx, 595, 651, 12, 3, '#ffe033');
    rect(ctx, 597, 651, 2, 3, '#ffffff');
    rect(ctx, 601, 651, 2, 3, '#ffffff');
    rect(ctx, 605, 651, 2, 3, '#ffffff');
    // Lucky Red Cornicello Chili Amulet Stand (x: 676, y: 650)
    outlinedBox(ctx, 676, 650, 14, 9, '#e8d8be', '#181310');
    rect(ctx, 677, 651, 12, 3, '#d93226');
    for (var ch = 678; ch <= 686; ch += 2) {
      rect(ctx, ch, 654, 1, 3, '#ff3b30'); // Hanging lucky red chili horns!
    }

    // 2E. Puglian / Southern Italian Luminarie Festival Light Arch Frames (lit up vividly at night in effects.js!)
    var arches = [
      [622, 434, 28], // Via Toledo North Luminarie Arch
      [622, 514, 28], // Via Toledo South Luminarie Arch
      [626, 342, 28], // Piazza del Duomo Luminarie Arch
      [574, 616, 26], // Service Park West Luminarie Arch
      [682, 616, 26]  // Service Park East Luminarie Arch
    ];
    for (var ar = 0; ar < arches.length; ar++) {
      var lx = arches[ar][0], ly = arches[ar][1], lw = arches[ar][2];
      // Delicate cream Baroque wooden lattice pillars & scalloped arch crown
      rect(ctx, lx, ly, 3, 12, '#181310');
      rect(ctx, lx + 1, ly + 1, 1, 10, '#f5ebd6');
      rect(ctx, lx + lw - 3, ly, 3, 12, '#181310');
      rect(ctx, lx + lw - 2, ly + 1, 1, 10, '#f5ebd6');
      rect(ctx, lx, ly - 3, lw, 4, '#181310');
      rect(ctx, lx + 1, ly - 2, lw - 2, 2, '#fff5dc');
      rect(ctx, lx + (lw >> 1) - 3, ly - 5, 6, 3, '#ffd859');
    }
  }

  PixelCity.SceneComposer.defineBackdrop('napoli', function (composer) {
    composer.layer('L1_HORIZON', 1, 'stromboli_volcanic_island_horizon', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderStromboliHorizon(ctx);
    });

    composer.layer('L2_WATER_TERRAIN', 1, 'polignano_blue_grotto_and_trapani_salt_pans', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderPolignanoCliffCove(ctx);
      renderNorthernRailwayTrack(ctx);
      renderNortheastColosseum(ctx);
      renderCapriBlueGrotto(ctx);
      renderSalineDiTrapani(ctx);
    });

    composer.layer('L5_LANDMARKS', 2, 'castel_dellovo_culture_props_and_southern_flora', function (ctx) {
      ctx.imageSmoothingEnabled = false;
      renderCastelDellOvo(ctx);
      renderFichiDIndiaAndAncientOlives(ctx);
      renderSouthernCultureProps(ctx);
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);

// ===========================================================================
// SOUTHERN ITALY GRAND EXPANSION (ITERATION 2: ALIGNMENT & DETAIL UPGRADE)
// Scala dei Turchi, Castello Aragonese d'Ischia, Caltagirone Ceramic Staircase,
// Vietri & Teste di Moro Terrace, Cefalu Arab-Norman Cathedral,
// Cattolica di Stilo, Riace Bronzes Pavilion & Lecce Baroque Square
// (Strictly 0 in-world text labels, 1280x720 native pixel-art)
// ===========================================================================
(function () {
  var PixelCity = window.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  function rect(ctx, x, y, w, h, col) {
    ctx.fillStyle = col;
    ctx.fillRect(x | 0, y | 0, w | 0, h | 0);
  }
  function outlinedBox(ctx, x, y, w, h, fill, outline) {
    rect(ctx, x, y, w, h, outline || '#181310');
    if (w > 2 && h > 2) rect(ctx, x + 1, y + 1, w - 2, h - 2, fill);
  }
  function pixelCircle(ctx, cx, cy, r, fill, outline) {
    var x0 = cx | 0, y0 = cy | 0, rr = r * r, ro = (r + 1) * (r + 1);
    for (var dy = -r - 1; dy <= r + 1; dy++) {
      for (var dx = -r - 1; dx <= r + 1; dx++) {
        var d2 = dx * dx + dy * dy;
        if (d2 <= rr) rect(ctx, x0 + dx, y0 + dy, 1, 1, fill);
        else if (outline && d2 <= ro) rect(ctx, x0 + dx, y0 + dy, 1, 1, outline);
      }
    }
  }
  function fillPoly(ctx, pts, col) {
    if (!pts.length) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0] | 0, pts[0][1] | 0);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] | 0, pts[i][1] | 0);
    ctx.closePath();
    ctx.fill();
  }
  function drawCypressMini(ctx, x, y) {
    rect(ctx, x + 2, y + 10, 2, 3, '#543825');
    rect(ctx, x + 1, y + 2, 4, 9, '#181310');
    rect(ctx, x + 2, y, 2, 10, '#26592b');
    rect(ctx, x + 2, y + 2, 1, 6, '#4c8f43');
  }

  // -------------------------------------------------------------------------
  // PLAN 1A: SCALA DEI TURCHI (Crisp Stepped White Trubi Marl Cliff, W Coast)
  // x: 36..94, y: 214..264 (below top-left HUD, crisp slate-blue terrace shadows)
  // -------------------------------------------------------------------------
  function renderScalaDeiTurchi(ctx) {
    // Deep turquoise cove halo & dark sea rocks anchoring north/south tips
    fillPoly(ctx, [
      [34, 226], [46, 213], [74, 211], [90, 224], [88, 256], [66, 266], [42, 260], [32, 244]
    ], '#2296b5');
    fillPoly(ctx, [
      [39, 227], [51, 216], [75, 215], [87, 226], [84, 253], [64, 261], [44, 255], [37, 242]
    ], '#4bc9db');
    // Dark coastal basalt rocks flanking the white cliff base
    outlinedBox(ctx, 44, 214, 7, 5, '#59636b', '#181310');
    outlinedBox(ctx, 43, 254, 8, 5, '#59636b', '#181310');

    // Outer shadow silhouette in cool coastal slate-blue
    fillPoly(ctx, [
      [49, 217], [75, 215], [93, 223], [94, 249], [82, 260], [56, 258], [43, 245], [44, 227]
    ], '#6f8b9c');

    // 5 High-Contrast Sculpted White Trubi Marl Staircase Tiers
    var tiers = [
      { pts: [[47,225],[73,216],[92,223],[93,248],[81,258],[57,256],[45,244]], fill: '#c8d8e0', edge: '#698496' },
      { pts: [[53,226],[75,219],[90,225],[91,245],[79,253],[60,251],[51,241]], fill: '#dfe9ef', edge: '#89a3b3' },
      { pts: [[59,227],[77,222],[88,228],[88,242],[78,249],[64,247],[56,238]], fill: '#eef4f7', edge: '#9eb5c4' },
      { pts: [[66,229],[79,225],[86,231],[86,239],[77,244],[67,242],[62,236]], fill: '#fafdff', edge: '#b5c8d4' },
      { pts: [[72,231],[80,228],[84,232],[83,237],[77,240],[71,238]],          fill: '#ffffff', edge: '#c9d9e3' }
    ];
    for (var i = 0; i < tiers.length; i++) {
      fillPoly(ctx, tiers[i].pts, tiers[i].fill);
      ctx.strokeStyle = tiers[i].edge;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tiers[i].pts[0][0], tiers[i].pts[0][1]);
      for (var j = 1; j < tiers[i].pts.length; j++) {
        ctx.lineTo(tiers[i].pts[j][0], tiers[i].pts[j][1]);
      }
      ctx.closePath();
      ctx.stroke();
    }
    // Sunlit ridge glints & crisp sea-foam arcs along cliff foot
    rect(ctx, 74, 233, 6, 2, '#ffffff');
    rect(ctx, 41, 232, 3, 2, '#ffffff');
    rect(ctx, 43, 247, 5, 2, '#ffffff');
    rect(ctx, 56, 259, 9, 2, '#ffffff');
    rect(ctx, 48, 219, 6, 1, '#e6fbff');
  }

  // -------------------------------------------------------------------------
  // PLAN 1B: CASTELLO ARAGONESE D'ISCHIA (Open Southern Sea + Stone Causeway)
  // x: 722..806, y: 654..706 (cleanly midway between Service Park & Castel dell'Ovo!)
  // -------------------------------------------------------------------------
  function renderCastelloAragonese(ctx) {
    // 220m Arched stone causeway bridge (Ponte Aragonese) anchored cleanly to northern seawall
    outlinedBox(ctx, 759, 633, 10, 37, '#c7b89d', '#181310');
    rect(ctx, 761, 634, 6, 35, '#dfd3be');
    for (var by = 638; by <= 664; by += 6) {
      rect(ctx, 760, by, 8, 2, '#8d7d65'); // Stone bridge arches / buttresses
      rect(ctx, 758, by, 2, 2, '#efe5d0'); // Parapet lantern posts W
      rect(ctx, 768, by, 2, 2, '#efe5d0'); // Parapet lantern posts E
    }
    // Causeway entry quay & Aragonese arched gatehouse on the northern seawall
    outlinedBox(ctx, 754, 630, 20, 7, '#d9cbb2', '#181310');
    rect(ctx, 756, 631, 16, 2, '#efe5d0');
    rect(ctx, 762, 632, 4, 5, '#2e241d');

    // Sea shoal & crisp white surf halo around volcanic trachytic rock islet
    fillPoly(ctx, [
      [724, 692], [736, 672], [762, 666], [792, 672], [806, 690], [798, 706], [762, 710], [730, 704]
    ], '#1f648c');
    fillPoly(ctx, [
      [728, 692], [739, 676], [764, 670], [789, 676], [802, 690], [794, 702], [764, 706], [734, 700]
    ], '#47a2c2');

    // Dark volcanic trachytic rock dome rising out of the Gulf
    fillPoly(ctx, [
      [732, 694], [740, 678], [758, 670], [782, 672], [798, 684], [796, 698], [766, 703], [738, 700]
    ], '#544b43');
    fillPoly(ctx, [
      [737, 690], [746, 678], [760, 673], [780, 675], [792, 685], [789, 694], [764, 697], [742, 695]
    ], '#73675b');
    // Rock cliff facets, olive scrub & surf foam
    rect(ctx, 739, 686, 6, 4, '#3e6e36');
    rect(ctx, 786, 684, 6, 4, '#3e6e36');
    rect(ctx, 752, 692, 10, 3, '#4e8040');
    rect(ctx, 730, 696, 5, 1, '#e6fbff');
    rect(ctx, 792, 695, 5, 1, '#e6fbff');

    // Outer Aragonese curtain walls & corner bastions
    outlinedBox(ctx, 742, 676, 46, 15, '#d4c3a3', '#181310');
    rect(ctx, 744, 677, 42, 3, '#ebe0c9');
    for (var cx = 744; cx <= 784; cx += 4) {
      rect(ctx, cx, 674, 2, 2, '#d4c3a3');
    }
    rect(ctx, 762, 684, 5, 6, '#2a221c');
    rect(ctx, 748, 681, 3, 4, '#382d24');
    rect(ctx, 779, 681, 3, 4, '#382d24');

    // Church of the Immacolata (Baroque dome on central terrace)
    outlinedBox(ctx, 748, 667, 14, 10, '#e8dec8', '#181310');
    pixelCircle(ctx, 755, 666, 5, '#c95c3a', '#181310');
    rect(ctx, 754, 660, 2, 2, '#f2d06b');

    // Maschio Keep (tall square Aragonese royal fortress crowning NE crest)
    outlinedBox(ctx, 766, 660, 18, 17, '#c9b492', '#181310');
    rect(ctx, 768, 662, 14, 3, '#e3d5ba');
    rect(ctx, 770, 667, 3, 4, '#2e241d');
    rect(ctx, 777, 667, 3, 4, '#2e241d');
    for (var kx = 766; kx <= 782; kx += 4) {
      rect(ctx, kx, 658, 2, 2, '#c9b492');
    }
    // Aragonese crimson/gold pennant flying atop the Maschio
    rect(ctx, 774, 653, 1, 6, '#261e18');
    rect(ctx, 775, 653, 5, 3, '#c7342a');
    rect(ctx, 775, 654, 5, 1, '#f2c94c');
  }

  // -------------------------------------------------------------------------
  // PLAN 2A & 2B + 3C + 4A: UNIFIED WEST-CENTRAL CULTURAL ACROPOLIS PROMENADE
  // Cross-axis travertine walkways & cypresses uniting Vietri, Caltagirone,
  // Riace Bronzes Pavilion (laser-aligned x:404..448) & Lecce Baroque Square!
  // -------------------------------------------------------------------------
  function renderCulturalAcropolisPromenade(ctx) {
    // Horizontal travertine terrace walkway: Vietri (350..392) -> Caltagirone base (404..448)
    outlinedBox(ctx, 391, 386, 15, 11, '#ddd2bd', '#6e6250');
    rect(ctx, 393, 388, 11, 7, '#ebe2d0');
    // Vertical travertine axis: Caltagirone base (y:401) -> Riace Pavilion (y:424)
    outlinedBox(ctx, 419, 400, 14, 25, '#ddd2bd', '#6e6250');
    rect(ctx, 421, 402, 10, 21, '#ebe2d0');
    // Horizontal promenade: Riace Pavilion (448) -> Lecce Baroque Square (456)
    outlinedBox(ctx, 447, 434, 11, 14, '#ddd2bd', '#6e6250');
    rect(ctx, 449, 436, 7, 10, '#ebe2d0');

    // Symmetrical Italian Cypress framing & terracotta flower urns along axes
    drawCypressMini(ctx, 396, 344);
    drawCypressMini(ctx, 450, 344);
    drawCypressMini(ctx, 394, 406);
    drawCypressMini(ctx, 446, 406);
    drawCypressMini(ctx, 343, 366);
    // Terracotta lemon/bougainvillea urns at walkway intersections
    var urns = [[415, 408], [435, 408], [415, 416], [435, 416]];
    for (var u = 0; u < urns.length; u++) {
      rect(ctx, urns[u][0], urns[u][1], 3, 3, '#c95c3a');
      rect(ctx, urns[u][0], urns[u][1] - 1, 3, 1, (u & 1) ? '#f5d442' : '#d9487b');
    }
  }

  function renderCaltagironeStaircase(ctx) {
    ctx.globalAlpha = 0.22;
    rect(ctx, 407, 347, 44, 54, '#181310');
    ctx.globalAlpha = 1;

    // Upper Baroque Church of Santa Maria del Monte facade crowning the staircase
    outlinedBox(ctx, 412, 342, 28, 12, '#ebe0cc', '#181310');
    outlinedBox(ctx, 421, 338, 10, 5, '#dfd1b6', '#181310');
    rect(ctx, 425, 335, 2, 3, '#f2c94c'); // Golden finial cross
    rect(ctx, 423, 344, 6, 2, '#f2c94c'); // Golden mosaic tympanum
    rect(ctx, 424, 346, 4, 7, '#3d2c20');
    rect(ctx, 416, 345, 3, 4, '#5a7899');
    rect(ctx, 433, 345, 3, 4, '#5a7899');
    // Wrought-iron balcony lamp posts flanking the church terrace
    rect(ctx, 408, 346, 1, 7, '#26211e'); rect(ctx, 407, 345, 3, 2, '#ffe082');
    rect(ctx, 443, 346, 1, 7, '#26211e'); rect(ctx, 442, 345, 3, 2, '#ffe082');

    // Main stepped limestone frame & flanking stepped parapets
    outlinedBox(ctx, 404, 353, 44, 45, '#d9cdb8', '#181310');
    rect(ctx, 405, 354, 4, 43, '#cfc1a8');
    rect(ctx, 443, 354, 4, 43, '#cfc1a8');

    // 10 Vivid Caltagirone Majolica Ceramic Risers
    var tileRows = [
      ['#1f5fa8', '#f5d442'],
      ['#d94b38', '#f7f3e8'],
      ['#2e8b57', '#f2b830'],
      ['#1f5fa8', '#4fc3dc'],
      ['#e07b28', '#f5e487'],
      ['#9c3556', '#f7f3e8'],
      ['#2e8b57', '#e85d75'],
      ['#1f5fa8', '#f5d442'],
      ['#d94b38', '#4fc3dc'],
      ['#3b7a38', '#f5d442']
    ];
    for (var s = 0; s < 10; s++) {
      var sy = 356 + s * 4;
      rect(ctx, 410, sy, 32, 1, '#faf5ea');
      rect(ctx, 410, sy + 1, 32, 1, '#cfc3ad');
      rect(ctx, 410, sy + 2, 32, 2, tileRows[s][0]);
      for (var tx = 412; tx < 441; tx += 4) {
        rect(ctx, tx, sy + 2, 2, 2, tileRows[s][1]);
      }
      if ((s & 1) === 0) {
        rect(ctx, 406, sy, 2, 2, '#c95c3a');
        rect(ctx, 406, sy - 1, 2, 1, s % 4 === 0 ? '#e85d75' : '#f5d442');
        rect(ctx, 444, sy, 2, 2, '#c95c3a');
        rect(ctx, 444, sy - 1, 2, 1, s % 4 === 0 ? '#f5d442' : '#e85d75');
      }
    }
    outlinedBox(ctx, 402, 396, 48, 5, '#e0d5c0', '#181310');
  }

  function renderVietriCeramicTerrace(ctx) {
    outlinedBox(ctx, 350, 362, 42, 32, '#e6dcc8', '#181310');
    for (var vx = 352; vx < 390; vx += 4) {
      rect(ctx, vx, 364, 2, 2, '#1f64b5');
      rect(ctx, vx + 2, 364, 2, 2, '#f2cf43');
      rect(ctx, vx, 390, 2, 2, '#f2cf43');
      rect(ctx, vx + 2, 390, 2, 2, '#1f64b5');
    }
    outlinedBox(ctx, 354, 367, 24, 15, '#f2eadb', '#181310');
    outlinedBox(ctx, 353, 365, 26, 5, '#2b8a57', '#181310');
    for (var rx = 355; rx < 377; rx += 4) rect(ctx, rx, 366, 2, 3, '#f2cf43');
    rect(ctx, 363, 374, 5, 7, '#4a3525');
    rect(ctx, 356, 373, 3, 3, '#1f64b5');
    rect(ctx, 357, 374, 1, 1, '#f5d442');
    rect(ctx, 371, 373, 3, 3, '#d94b38');
    rect(ctx, 372, 374, 1, 1, '#ffffff');

    // Paired Sicilian "Teste di Moro" glazed ceramic head planters
    var moroX = [381, 386];
    for (var m = 0; m < 2; m++) {
      var mx = moroX[m];
      rect(ctx, mx, 377, 4, 6, '#181310');
      rect(ctx, mx + 1, 379, 2, 3, m === 0 ? '#8c5a3c' : '#e8c4a0');
      rect(ctx, mx + 1, 377, 2, 2, '#f2c94c');
      rect(ctx, mx, 375, 4, 2, '#3b8c3e');
    }
    outlinedBox(ctx, 356, 384, 22, 5, '#8f603c', '#181310');
    rect(ctx, 358, 383, 2, 3, '#1f64b5');
    rect(ctx, 363, 383, 2, 3, '#f2cf43');
    rect(ctx, 368, 383, 2, 3, '#d94b38');
    rect(ctx, 373, 383, 2, 3, '#2b8a57');
  }

  // -------------------------------------------------------------------------
  // PLAN 3A: CEFALU ARAB-NORMAN TWIN-TOWER CATHEDRAL (Cleanly E of Caserta!)
  // x: 584..640, y: 110..154 (zero overlap with Reggia di Caserta!)
  // -------------------------------------------------------------------------
  function renderCefaluCathedral(ctx) {
    ctx.globalAlpha = 0.22;
    rect(ctx, 587, 115, 56, 40, '#181310');
    ctx.globalAlpha = 1;
    // Limestone parvis square, south approach path, benches & flanking cypresses
    outlinedBox(ctx, 605, 154, 14, 14, '#d6c9b2', '#6e6250');
    rect(ctx, 607, 155, 10, 12, '#e8dec8');
    outlinedBox(ctx, 582, 144, 60, 11, '#d6c9b2', '#181310');
    rect(ctx, 598, 150, 28, 4, '#ebe1ce');
    // Pair of warm limestone piazza benches on parvis corners
    outlinedBox(ctx, 586, 149, 8, 3, '#ebe1ce', '#5c4d3c');
    outlinedBox(ctx, 630, 149, 8, 3, '#ebe1ce', '#5c4d3c');
    drawCypressMini(ctx, 576, 134);
    drawCypressMini(ctx, 642, 134);

    // Central Norman nave facade with triangular pediment & triple portico
    outlinedBox(ctx, 596, 120, 32, 28, '#e3cfa9', '#181310');
    fillPoly(ctx, [[596, 121], [612, 111], [628, 121]], '#c45a3b');
    fillPoly(ctx, [[599, 121], [612, 114], [625, 121]], '#e8d6b3');
    for (var ax = 599; ax <= 623; ax += 4) {
      rect(ctx, ax, 123, 2, 4, '#8c7250');
    }
    for (var px = 599; px <= 619; px += 8) {
      outlinedBox(ctx, px, 136, 7, 11, '#594533', '#181310');
      rect(ctx, px + 2, 138, 3, 8, '#2b2017');
    }
    pixelCircle(ctx, 612, 130, 3, '#3b5778', '#181310');
    rect(ctx, 612, 130, 1, 1, '#f2d06b');

    // Left & Right Massive Square Norman Bell Towers with pyramidal spires
    var towers = [585, 626];
    for (var t = 0; t < 2; t++) {
      var tx = towers[t];
      outlinedBox(ctx, tx, 113, 13, 35, '#d9c298', '#181310');
      rect(ctx, tx + 2, 115, 9, 2, '#f0e2c4');
      fillPoly(ctx, [[tx, 113], [tx + 6, 106], [tx + 13, 113]], '#b84c30');
      rect(ctx, tx + 4, 120, 2, 5, '#3b2d21');
      rect(ctx, tx + 7, 120, 2, 5, '#3b2d21');
      rect(ctx, tx + 4, 130, 2, 5, '#3b2d21');
      rect(ctx, tx + 7, 130, 2, 5, '#3b2d21');
      rect(ctx, tx + 5, 140, 3, 5, '#3b2d21');
    }
  }

  // -------------------------------------------------------------------------
  // PLAN 3B: CATTOLICA DI STILO (Calabrian 5-Dome Byzantine Brick Basilica)
  // x: 1094..1138, y: 186..224 (with winding stone pilgrimage path & cypresses)
  // -------------------------------------------------------------------------
  function renderCattolicaDiStilo(ctx) {
    // Winding stone pilgrimage footpath, roadside shrine & mountain wildflowers
    rect(ctx, 1112, 224, 7, 4, '#c7baa3');
    rect(ctx, 1109, 228, 7, 4, '#bfb199');
    rect(ctx, 1106, 232, 6, 4, '#b5a68d');
    outlinedBox(ctx, 1121, 226, 6, 7, '#dfd3be', '#181310');
    rect(ctx, 1123, 228, 2, 3, '#c45a3b'); // Tiny pilgrimage wayside shrine
    rect(ctx, 1094, 227, 2, 2, '#f5d442');
    rect(ctx, 1100, 230, 2, 2, '#e85d75');
    rect(ctx, 1131, 228, 2, 2, '#f5d442');
    // Limestone mountain rock terrace
    outlinedBox(ctx, 1093, 212, 46, 12, '#b8ab96', '#181310');
    rect(ctx, 1096, 214, 40, 3, '#d6cab6');
    drawCypressMini(ctx, 1088, 200);
    drawCypressMini(ctx, 1108, 198);

    // Warm Calabrian terracotta-brick cubic Byzantine nave
    outlinedBox(ctx, 1100, 198, 32, 18, '#b85c3e', '#181310');
    rect(ctx, 1102, 202, 28, 1, '#d67e5c');
    rect(ctx, 1102, 208, 28, 1, '#94432a');
    rect(ctx, 1113, 206, 6, 9, '#2b1e17');
    rect(ctx, 1105, 204, 3, 5, '#3d281f');
    rect(ctx, 1124, 204, 3, 5, '#3d281f');

    // 4 Corner Cylindrical Byzantine Brick Drums with ribbed tile caps
    var cornerDomes = [[1101, 191], [1123, 191]];
    for (var d = 0; d < 2; d++) {
      var dx = cornerDomes[d][0], dy = cornerDomes[d][1];
      outlinedBox(ctx, dx, dy, 8, 9, '#c46849', '#181310');
      fillPoly(ctx, [[dx - 1, dy], [dx + 4, dy - 4], [dx + 9, dy]], '#8f3b24');
      rect(ctx, dx + 3, dy - 2, 2, 1, '#d67e5c');
      rect(ctx, dx + 3, dy + 3, 2, 3, '#2e1f18');
    }
    // Tall Central Cylindrical Dome Drum
    outlinedBox(ctx, 1111, 185, 10, 14, '#cc6f4e', '#181310');
    fillPoly(ctx, [[1110, 185], [1116, 179], [1122, 185]], '#9e4126');
    rect(ctx, 1115, 181, 2, 2, '#e3906b');
    rect(ctx, 1114, 189, 2, 4, '#2e1f18');
    rect(ctx, 1117, 189, 2, 4, '#2e1f18');
    rect(ctx, 1115, 177, 2, 3, '#f2c94c');
  }

  // -------------------------------------------------------------------------
  // PLAN 3C: RIACE BRONZES PAVILION (Laser-aligned x:404..448 under Caltagirone!)
  // -------------------------------------------------------------------------
  function renderRiaceBronzesPavilion(ctx) {
    ctx.globalAlpha = 0.22;
    rect(ctx, 407, 426, 44, 32, '#181310');
    ctx.globalAlpha = 1;
    outlinedBox(ctx, 404, 424, 44, 32, '#e6dfd3', '#181310');
    outlinedBox(ctx, 408, 428, 36, 24, '#cfc6b6', '#8c8170');

    // Back marble colonnade wall (4 fluted Ionic columns + entablature)
    outlinedBox(ctx, 406, 420, 40, 6, '#f0eadc', '#181310');
    rect(ctx, 408, 422, 36, 2, '#d1c6b2');
    for (var cx = 409; cx <= 440; cx += 10) {
      outlinedBox(ctx, cx, 425, 4, 10, '#f2ece1', '#595045');
    }

    // Paired 5th-Century BC Riace Bronze Warriors on Travertine Plinths
    var statues = [416, 431];
    for (var s = 0; s < 2; s++) {
      var sx = statues[s];
      outlinedBox(ctx, sx - 2, 444, 10, 6, '#ebe3d3', '#181310');
      rect(ctx, sx + 1, 445, 4, 2, '#d4c3a3'); // Carved inscription relief (no text)
      rect(ctx, sx - 1, 449, 2, 1, '#ffe082'); // Warm pedestal museum uplight W
      rect(ctx, sx + 5, 449, 2, 1, '#ffe082'); // Warm pedestal museum uplight E
      rect(ctx, sx + 1, 431, 4, 3, '#5c4228');
      rect(ctx, sx + 2, 431, 2, 2, '#9e7444');
      rect(ctx, sx,     434, 6, 5, '#4a341f');
      rect(ctx, sx + 1, 434, 3, 3, '#8c663b');
      rect(ctx, sx + 1, 439, 2, 5, '#3b2918');
      rect(ctx, sx + 3, 439, 2, 5, '#4a341f');
      rect(ctx, sx + (s === 0 ? 6 : -1), 429, 1, 15, '#b58d55');
    }
  }

  // -------------------------------------------------------------------------
  // PLAN 4A: LECCE BAROQUE GOLDEN LIMESTONE BALCONY & TARANTELLA SQUARE
  // x: 456..502, y: 424..456 (aligned horizontally at y:424 with Riace Pavilion!)
  // -------------------------------------------------------------------------
  function renderLecceBaroqueSquare(ctx) {
    ctx.globalAlpha = 0.22;
    rect(ctx, 459, 426, 46, 32, '#181310');
    ctx.globalAlpha = 1;
    outlinedBox(ctx, 456, 424, 46, 32, '#e8d8b5', '#181310');
    outlinedBox(ctx, 461, 436, 36, 16, '#f2e4c4', '#b89f72');

    // Ornate Lecce Baroque Golden Limestone Facade & Carved Balcony
    outlinedBox(ctx, 460, 417, 38, 17, '#e6c98e', '#181310');
    outlinedBox(ctx, 470, 412, 18, 6, '#f0d79e', '#181310');
    pixelCircle(ctx, 479, 422, 3, '#c79e54', '#181310');
    rect(ctx, 478, 421, 2, 2, '#fff0c2');
    outlinedBox(ctx, 464, 427, 30, 5, '#f5e2b5', '#181310');
    for (var bx = 466; bx <= 490; bx += 4) rect(ctx, bx, 428, 2, 3, '#b89252');
    rect(ctx, 476, 431, 6, 4, '#3b2b1d');

    // Baroque Shell Fountain at right corner
    pixelCircle(ctx, 494, 446, 5, '#4fc3dc', '#181310');
    pixelCircle(ctx, 494, 446, 2, '#f5e2b5', '#8c6d3b');
  }

  PixelCity.SceneComposer.defineBackdrop('napoli', function (composer) {
    composer.layer('L2_WATER_TERRAIN', 2, 'scala_dei_turchi_white_cliffs', function (ctx) {
      renderScalaDeiTurchi(ctx);
    });

    composer.layer('L5_LANDMARKS', 3, 'southern_italy_grand_expansion_landmarks', function (ctx) {
      renderCastelloAragonese(ctx);
      renderCulturalAcropolisPromenade(ctx);
      renderCaltagironeStaircase(ctx);
      renderVietriCeramicTerrace(ctx);
      renderCefaluCathedral(ctx);
      renderCattolicaDiStilo(ctx);
      renderRiaceBronzesPavilion(ctx);
      renderLecceBaroqueSquare(ctx);
    });
  });
})();

