/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — effects.js (Round 3 High-Detail Pass)
   STRICT ZERO-GC (zero dynamic rgba/hsla strings, zero per-frame allocations!)
   - Behind: Feathered NE ocean sun-glitter streaks + 4-point star sparkles,
             lagoon caustic ripples, enlarged 10-13px tapered tropical reef
             fish with forked tails/dorsal fins & bold stripes, enlarged hero
             green sea turtle (~25% bigger with curved flippers & olive-gold
             scutes), cruising Thai longtail & white speedboat with foamy
             V-wakes, snorkelers, horizon skiffs, and lighthouse beacon glow.
   - Above:  Foreground wooden archway sign ("BANG BAO · KOH CHANG") with
             warm wood-grain streaks, knots & bottom-right coastal foliage
             bush (player & NPCs walk cleanly underneath), 7 gliding coastal
             seagulls, and drifting tropical petals / sunlit sea-mist motes.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds['bang-bao']) return;
  const world = PixelCity.Worlds['bang-bao'];

  // --------------------------------------------------------------------------
  // Hoisted Module-Scope Constants (ZERO per-frame allocations!)
  // --------------------------------------------------------------------------

  // Feathered NE ocean sun-glitter horizontal streaks (narrow near horizon y:200..230,
  // fanning wider across x:900..1080, y:240..315)
  const STREAK_X = [
    962, 988, 1014, 948, 976, 1004, 1032,
    928, 958, 992, 1024, 1054,
    914, 946, 980, 1016, 1048, 1076,
    904, 938, 972, 1008, 1042, 1072,
    918, 954, 994, 1036
  ];
  const STREAK_Y = [
    204, 210, 207, 218, 224, 220, 228,
    240, 246, 243, 250, 248,
    260, 266, 263, 270, 268, 274,
    282, 288, 285, 292, 290, 296,
    304, 310, 307, 314
  ];
  const STREAK_W = [
    4, 5, 4, 5, 6, 5, 5,
    7, 9, 8, 9, 7,
    9, 11, 10, 12, 10, 8,
    10, 12, 11, 12, 10, 9,
    10, 12, 11, 9
  ];

  // 8 bright 4-point star sparkles accenting the sun-glitter path
  const STAR_X = [974, 1008, 944, 986, 1034, 922, 968, 1022];
  const STAR_Y = [214, 232, 252, 268, 258, 286, 298, 308];

  // Gentle turquoise lagoon caustic ripples
  const CAUSTIC_X = [
    210, 275, 340, 415, 490, 560, 255, 330, 445, 530, 610,
    960, 1030, 1105, 1185, 1010, 1135
  ];
  const CAUSTIC_Y = [
    468, 492, 478, 515, 496, 540, 558, 582, 570, 608, 594,
    375, 392, 368, 386, 442, 434
  ];

  // Swimming Reef Fish Schools (SW lagoon x: 180..620, y: 460..670 + SE pier x: 1170..1265, y: 560..620)
  // Types: 0 = yellow tang, 1 = striped sergeant major, 2 = blue damselfish, 3 = coral butterflyfish
  const FISH_CX = [
    215, 248, 272, 298, 338, 366, 395, 445, 476, 512, 552, 588, 608, 422, 535,
    1188, 1212, 1236, 1252, 1204
  ];
  const FISH_CY = [
    482, 504, 488, 526, 548, 564, 592, 628, 646, 636, 568, 578, 592, 610, 658,
    576, 592, 582, 604, 612
  ];
  const FISH_RX = [
    18, 15, 20, 16, 22, 14, 18, 20, 16, 24, 18, 15, 14, 19, 16,
    14, 16, 15, 12, 15
  ];
  const FISH_RY = [
    6, 5, 7, 5, 7, 5, 6, 7, 5, 7, 6, 5, 5, 6, 5,
    5, 6, 5, 4, 5
  ];
  const FISH_SPD = [
    0.72, 0.85, 0.68, 0.90, 0.62, 0.78, 0.82, 0.70, 0.88, 0.65, 0.80, 0.74, 0.84, 0.66, 0.76,
    0.78, 0.68, 0.84, 0.72, 0.80
  ];
  const FISH_PH = [
    0.2, 1.1, 2.0, 2.8, 0.7, 1.6, 2.5, 3.4, 4.2, 5.1, 0.9, 1.8, 2.7, 3.9, 4.8,
    0.5, 1.9, 3.1, 4.4, 5.5
  ];
  const FISH_TYPE = [
    2, 1, 0, 2, 1, 0, 3, 0, 1, 0, 3, 2, 1, 2, 3,
    2, 1, 2, 1, 0
  ];

  // Two Snorkelers in the right turquoise bay (x: 1130..1210, y: 405..432)
  const SNORK_X  = [1154, 1188];
  const SNORK_Y  = [418, 412];
  const SNORK_PH = [0.0, 1.7];

  // Distant tiny skiffs near the sea horizon (x: 705..770, y: 212..226)
  const SKIFF_X   = [722, 756];
  const SKIFF_Y   = [217, 222];
  const SKIFF_SPD = [4.5, -3.5];

  // 7 Gliding Coastal Seagulls across the sky (x: 280..1150, y: 55..165)
  const GULL_X   = [308, 478, 566, 984, 1044, 1094, 772];
  const GULL_Y   = [ 76, 104,  82, 106,  144,  134,  92];
  const GULL_W   = [ 12,  14,  20,  22,   18,   12,  14];
  const GULL_SPD = [ 12,  14,  18,  20,   16,   11,  15];
  const GULL_PH  = [0.4, 1.5, 2.3, 0.8,  2.9,  1.2, 3.6];

  // Subtle tropical drifting petals / sunlit sea-mist motes
  const MOTE_X  = [140, 260, 420, 580, 740, 880, 1040, 1180, 340, 960];
  const MOTE_Y  = [220, 340, 290, 410, 320, 390, 280, 440, 510, 490];
  const MOTE_IS_PETAL = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0];

  // Bottom-right coastal bush leaf cluster offsets (x: 1246..1278, y: 650..705)
  const BUSH_CX = [1254, 1266, 1274, 1258, 1270, 1252, 1264, 1276, 1260, 1272];
  const BUSH_CY = [ 694,  688,  676,  676,  664,  684,  670,  692,  662,  680];
  const BUSH_RX = [  11,   12,   10,   10,    9,    8,    9,    9,    7,    8];
  const BUSH_RY = [   9,   10,    9,    8,    8,    7,    7,    8,    6,    7];
  const BUSH_COL = [
    '#254f34', '#254f34', '#254f34', '#387544', '#387544',
    '#387544', '#5ca354', '#387544', '#8cc468', '#5ca354'
  ];

  // Hoisted PixelFont options for wooden archway sign (Zero-GC!)
  const ARCH_FONT_SHADOW = {
    scale: 1,
    gap: 1,
    spaceWidth: 3,
    color: '#3d2414',
    outlineColor: null,
    align: 'left'
  };
  const ARCH_FONT_TEXT = {
    scale: 1,
    gap: 1,
    spaceWidth: 3,
    color: '#fff6e0',
    outlineColor: null,
    align: 'left'
  };

  // Precomputed archway sign angle matching pier perspective
  const ARCH_ANGLE = Math.atan2(-34, 136);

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

  const BangBaoEffects = {
    // 1. Widened, Feathered NE Ocean Sun-Glitter Streaks & Lagoon Caustic Ripples
    _renderOceanGlitterAndCaustics(ctx, elapsed) {
      // Feathered horizontal water-glint streaks tapering toward horizon
      for (let i = 0; i < STREAK_X.length; i++) {
        const wave = Math.sin(elapsed * 2.8 + i * 1.17);
        if (wave > -0.15) {
          const sx = STREAK_X[i] + Math.round(Math.sin(elapsed * 0.9 + i) * 3);
          const sy = STREAK_Y[i];
          const w = STREAK_W[i];
          ctx.fillStyle = (i & 1) === 0 ? '#bcecf7' : '#e8fbff';
          ctx.globalAlpha = 0.28 + (wave + 0.15) * 0.42;
          ctx.fillRect(sx - (w >> 1), sy, w, 1);
          if (w >= 9 && wave > 0.35) {
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = 0.55;
            ctx.fillRect(sx - 2, sy, 4, 1);
          }
        }
      }

      // 8 bright pulsing 4-point star sparkles accenting the sun path
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < STAR_X.length; i++) {
        const tw = Math.sin(elapsed * 4.2 + i * 1.73);
        if (tw > 0.15) {
          const sx = STAR_X[i];
          const sy = STAR_Y[i];
          const arm = tw > 0.70 ? 3 : 2;
          ctx.globalAlpha = tw > 0.70 ? 0.96 : 0.62;
          ctx.fillRect(sx - arm, sy, arm * 2 + 1, 1);
          ctx.fillRect(sx, sy - arm, 1, arm * 2 + 1);
        }
      }

      // Gentle sunlit turquoise caustic ripples across shallow lagoon
      ctx.fillStyle = '#c8f5f0';
      for (let i = 0; i < CAUSTIC_X.length; i++) {
        const drift = Math.sin(elapsed * 1.6 + i * 0.95);
        const cx = Math.round(CAUSTIC_X[i] + drift * 4);
        const cy = CAUSTIC_Y[i];
        ctx.globalAlpha = 0.20 + (drift + 1) * 0.10;
        ctx.fillRect(cx, cy, 12, 1);
        ctx.fillRect(cx + 4, cy + 2, 8, 1);
      }
      ctx.globalAlpha = 1;
    },

    // 2. Enlarged Tropical Reef Fish (10-13px tapered bodies, forked tails, dorsal fins) & Sea Turtles
    _renderMarineLife(ctx, elapsed) {
      // A. Reef Fish Schools
      for (let i = 0; i < FISH_CX.length; i++) {
        const ang = elapsed * FISH_SPD[i] + FISH_PH[i];
        const fx = Math.round(FISH_CX[i] + Math.cos(ang) * FISH_RX[i]);
        const fy = Math.round(FISH_CY[i] + Math.sin(ang) * FISH_RY[i]);
        const dir = -Math.sin(ang) >= 0 ? 1 : -1;
        const type = FISH_TYPE[i];
        const tailWag = Math.sin(elapsed * 8.5 + FISH_PH[i]) > 0 ? 1 : 0;

        // Soft underwater shadow below fish
        ctx.fillStyle = '#19616e';
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.ellipse(fx, fy + 5, 5, 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.94;

        // Forked tail fin (3-pixel V notch)
        const tx = fx - dir * 5;
        ctx.fillStyle = type === 0 ? '#d9a81e' : (type === 2 ? '#2972b0' : (type === 3 ? '#d96e26' : '#3a4a57'));
        ctx.fillRect(tx - dir * 2, fy - 3 + tailWag, 2, 2);
        ctx.fillRect(tx - dir * 1, fy - 1, 2, 2);
        ctx.fillRect(tx - dir * 2, fy + 1 - tailWag, 2, 2);

        // Dorsal fin crest
        ctx.fillStyle = type === 0 ? '#fae366' : (type === 3 ? '#f7b268' : (type === 2 ? '#6ec4f5' : '#cfdbe3'));
        ctx.fillRect(fx - 2, fy - 5, 5, 2);

        // Tapered 10-12px oval body with dark crisp outline
        ctx.beginPath();
        ctx.ellipse(fx, fy, 6, 3.5, 0, 0, Math.PI * 2);
        if (type === 0) {
          ctx.fillStyle = '#f5d842'; // Yellow Tang
        } else if (type === 1) {
          ctx.fillStyle = '#f0f5f8'; // Striped Sergeant Major
        } else if (type === 2) {
          ctx.fillStyle = '#3ea0e0'; // Blue Damselfish
        } else {
          ctx.fillStyle = '#f29044'; // Orange-White Butterflyfish
        }
        ctx.fill();
        ctx.strokeStyle = '#26333d';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Species-specific bold stripes / highlights
        if (type === 0) {
          ctx.fillStyle = '#fff8b8';
          ctx.fillRect(fx - 2, fy - 2, 4, 1);
          ctx.fillStyle = '#d49e19';
          ctx.fillRect(fx - 1, fy + 1, 3, 1);
        } else if (type === 1) {
          // Bold black vertical sergeant-major stripes + yellow dorsal wash
          ctx.fillStyle = '#f0d858';
          ctx.fillRect(fx - 3, fy - 3, 6, 2);
          ctx.fillStyle = '#26333d';
          ctx.fillRect(fx - 3, fy - 2, 1, 5);
          ctx.fillRect(fx, fy - 3, 1, 6);
          ctx.fillRect(fx + 2, fy - 2, 1, 5);
        } else if (type === 2) {
          ctx.fillStyle = '#8ce0ff';
          ctx.fillRect(fx - 2, fy - 2, 5, 1);
        } else {
          // Bold white vertical band + dark eye-stripe on butterflyfish
          ctx.fillStyle = '#fff8e6';
          ctx.fillRect(fx - 1, fy - 3, 2, 6);
          ctx.fillStyle = '#26333d';
          ctx.fillRect(fx + dir * 3, fy - 2, 1, 4);
        }

        // Tiny dark eye dot near nose
        ctx.fillStyle = '#1a242b';
        ctx.fillRect(fx + dir * 3, fy - 1, 1, 1);
      }
      ctx.globalAlpha = 1;

      // B. Enlarged Hero Green Sea Turtle (~25% bigger, x: 570..640, y: 615..655)
      const t1Ang = elapsed * 0.42;
      const t1x = Math.round(604 + Math.cos(t1Ang) * 14);
      const t1y = Math.round(635 + Math.sin(t1Ang) * 6);
      const t1Flap = Math.round(Math.sin(elapsed * 2.8) * 4);
      this._drawSeaTurtle(ctx, t1x, t1y, 1.28, t1Flap);

      // C. Smaller Green Sea Turtle near west pier (x: 370..405, y: 382..402)
      const t2Ang = elapsed * 0.55 + 1.8;
      const t2x = Math.round(388 + Math.cos(t2Ang) * 7);
      const t2y = Math.round(392 + Math.sin(t2Ang) * 3);
      const t2Flap = Math.round(Math.sin(elapsed * 3.6 + 1.2) * 2);
      this._drawSeaTurtle(ctx, t2x, t2y, 0.64, t2Flap);
    },

    _drawSeaTurtle(ctx, cx, cy, sc, flap) {
      const rx = Math.round(14.5 * sc);
      const ry = Math.round(9.5 * sc);

      // Soft dark seabed shadow offset slightly below turtle
      ctx.fillStyle = '#144d59';
      ctx.globalAlpha = 0.36;
      ctx.beginPath();
      ctx.ellipse(cx + Math.round(3 * sc), cy + Math.round(8 * sc), rx + 3, ry + 1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.95;

      // Curved sweeping front flippers (organic paddle silhouettes)
      ctx.fillStyle = '#5c8c50';
      ctx.strokeStyle = '#29422e';
      ctx.lineWidth = 1;
      // Top-right sweeping flipper
      ctx.beginPath();
      ctx.moveTo(cx + Math.round(3 * sc), cy - Math.round(5 * sc));
      ctx.quadraticCurveTo(cx + Math.round(9 * sc), cy - Math.round(16 * sc) + flap, cx + Math.round(18 * sc), cy - Math.round(13 * sc) + flap);
      ctx.quadraticCurveTo(cx + Math.round(14 * sc), cy - Math.round(6 * sc) + (flap >> 1), cx + Math.round(8 * sc), cy - Math.round(2 * sc));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bottom-right sweeping flipper
      ctx.fillStyle = '#4c7842';
      ctx.beginPath();
      ctx.moveTo(cx + Math.round(2 * sc), cy + Math.round(5 * sc));
      ctx.quadraticCurveTo(cx + Math.round(8 * sc), cy + Math.round(17 * sc) - flap, cx + Math.round(17 * sc), cy + Math.round(13 * sc) - flap);
      ctx.quadraticCurveTo(cx + Math.round(13 * sc), cy + Math.round(6 * sc) - (flap >> 1), cx + Math.round(8 * sc), cy + Math.round(2 * sc));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Curved rear steering flippers
      fillQuad(
        ctx,
        cx - Math.round(11 * sc), cy - Math.round(3 * sc),
        cx - Math.round(19 * sc), cy - Math.round(8 * sc) - (flap >> 1),
        cx - Math.round(18 * sc), cy - Math.round(2 * sc),
        cx - Math.round(10 * sc), cy,
        '#4c7842', '#29422e'
      );
      fillQuad(
        ctx,
        cx - Math.round(11 * sc), cy + Math.round(3 * sc),
        cx - Math.round(19 * sc), cy + Math.round(8 * sc) + (flap >> 1),
        cx - Math.round(17 * sc), cy + Math.round(3 * sc),
        cx - Math.round(10 * sc), cy + Math.round(1 * sc),
        '#4c7842', '#29422e'
      );

      // Head reaching right-forward with subtle eye dot
      const hx = cx + Math.round(17 * sc);
      const hy = cy - Math.round(1 * sc);
      ctx.fillStyle = '#639456';
      ctx.beginPath();
      ctx.ellipse(hx, hy, Math.max(3, Math.round(5.2 * sc)), Math.max(2, Math.round(3.6 * sc)), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#29422e';
      ctx.stroke();
      ctx.fillStyle = '#1f2e22';
      ctx.fillRect(hx + Math.round(2 * sc), hy - Math.round(1 * sc), 1, 1);

      // Domed Olive-Green Carapace Shell
      ctx.fillStyle = '#4e7543';
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#29422e';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Mottled olive-gold shell scutes & ridge highlights
      ctx.fillStyle = '#7ea866';
      ctx.beginPath();
      ctx.ellipse(cx, cy - Math.round(1 * sc), Math.round(rx * 0.72), Math.round(ry * 0.64), 0, 0, Math.PI * 2);
      ctx.fill();

      // Central olive-gold hexagonal scute patches
      ctx.fillStyle = '#b8c474';
      const sw = Math.max(2, Math.round(4 * sc));
      const sh = Math.max(2, Math.round(3 * sc));
      ctx.fillRect(cx - Math.round(6 * sc), cy - Math.round(2 * sc), sw, sh);
      ctx.fillRect(cx - Math.round(1 * sc), cy - Math.round(2 * sc), sw, sh);
      ctx.fillRect(cx + Math.round(4 * sc), cy - Math.round(2 * sc), Math.max(2, Math.round(3 * sc)), sh);

      // Scute seam lines
      ctx.fillStyle = '#365430';
      ctx.fillRect(cx - Math.round(8 * sc), cy - Math.round(1 * sc), Math.round(16 * sc), 1);
      ctx.fillRect(cx - Math.round(2 * sc), cy - Math.round(5 * sc), 1, Math.round(10 * sc));
      ctx.fillRect(cx + Math.round(3 * sc), cy - Math.round(5 * sc), 1, Math.round(10 * sc));

      ctx.globalAlpha = 1;
    },

    // 3. Animated Cruising Watercraft, Snorkelers & Horizon Skiffs
    _renderWatercraftAndSwimmers(ctx, elapsed, dt, atlas) {
      const ws = atlas && atlas.worldSprites ? atlas.worldSprites : null;

      // A. Distant tiny skiffs near the sea horizon (x: 705..770, y: 212..226)
      for (let i = 0; i < SKIFF_X.length; i++) {
        const sx = Math.round(SKIFF_X[i] + Math.sin(dt * 0.18 + i * 2.0) * SKIFF_SPD[i]);
        const sy = SKIFF_Y[i];
        ctx.fillStyle = '#e8f5fa';
        ctx.globalAlpha = 0.72;
        ctx.fillRect(sx - 6, sy + 2, 14, 1);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#eef5f7';
        ctx.fillRect(sx - 4, sy, 9, 2);
        ctx.fillStyle = '#35536e';
        ctx.fillRect(sx - 2, sy - 2, 4, 2);
      }

      // B. Cruising White Speedboat in upper-right bay (x: 1110..1235, y: 258..284)
      const sbDrift = Math.sin(dt * 0.34) * 28;
      const sbX = Math.round(1172 - sbDrift);
      const sbY = Math.round(271 - sbDrift * 0.14 + Math.sin(elapsed * 2.4) * 1);

      // Multi-layered foaming V-wake trailing aft-right behind cruising speedboat
      for (let w = 0; w < 10; w++) {
        const frac = (w + ((elapsed * 3.2) % 1)) / 10;
        const wx = Math.round(sbX + 20 + frac * 62);
        const wy = Math.round(sbY + 4 + frac * 8);
        const spread = Math.round(1 + frac * 10);
        // Outer turquoise spray halo
        ctx.fillStyle = '#7ad4de';
        ctx.globalAlpha = (1 - frac) * 0.58;
        ctx.fillRect(wx - 3, wy - spread - 1, 12, 3);
        ctx.fillRect(wx - 3, wy + spread - 1, 12, 3);
        // Inner turbulent churn foam
        ctx.fillStyle = '#ccf5f7';
        ctx.globalAlpha = (1 - frac) * 0.50;
        ctx.fillRect(wx + 1, wy - 1, 10, 2);
        // Crisp white V-wake crests
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = (1 - frac) * 0.92;
        ctx.fillRect(wx, wy - spread, 8, 1);
        ctx.fillRect(wx, wy + spread, 8, 1);
      }
      ctx.globalAlpha = 1;
      if (ws && ws.cruisingSpeedboat && ws.cruisingSpeedboat.width > 0) {
        ctx.drawImage(ws.cruisingSpeedboat, sbX - 31, sbY - 15);
      }

      // C. Cruising Thai Longtail Boat across right bay (x: 1015..1185, y: 300..355)
      const ltDrift = Math.sin(dt * 0.24) * 26;
      const ltX = Math.round(1098 - ltDrift);
      const ltY = Math.round(328 - ltDrift * 0.18 + Math.sin(elapsed * 1.9 + 0.8) * 1.2);

      // Multi-layered foaming V-wake & propeller rooster-tail behind cruising longtail
      for (let w = 0; w < 13; w++) {
        const frac = (w + ((elapsed * 2.8) % 1)) / 13;
        const wx = Math.round(ltX + 46 + frac * 84);
        const wy = Math.round(ltY + 14 + frac * 20);
        const spread = Math.round(2 + frac * 17);
        // Outer turquoise spray wash
        ctx.fillStyle = '#74cfd9';
        ctx.globalAlpha = (1 - frac) * 0.62;
        ctx.fillRect(wx - 4, wy - spread - 1, 14, 3);
        ctx.fillRect(wx - 4, wy + spread - 1, 14, 3);
        // Mid-layer aerated froth
        ctx.fillStyle = '#cef7f8';
        ctx.globalAlpha = (1 - frac) * 0.66;
        ctx.fillRect(wx + 1, wy - Math.round(spread * 0.45), 11, 2);
        ctx.fillRect(wx + 1, wy + Math.round(spread * 0.45), 11, 2);
        // Crisp sunlit white V-wake crests
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = (1 - frac) * 0.94;
        ctx.fillRect(wx, wy - spread, 10, 2);
        ctx.fillRect(wx, wy + spread, 10, 2);
        // Central propeller bubble trail
        ctx.fillStyle = '#eefdfd';
        ctx.globalAlpha = (1 - frac) * 0.72;
        ctx.fillRect(wx + 2, wy, 9, 2);
      }
      ctx.globalAlpha = 1;
      if (ws && ws.cruisingLongtail && ws.cruisingLongtail.width > 0) {
        ctx.drawImage(ws.cruisingLongtail, ltX - 62, ltY - 30);
      }

      // D. Two Snorkelers swimming gently with kick ripples (x: 1130..1210, y: 405..432)
      for (let i = 0; i < SNORK_X.length; i++) {
        const ph = SNORK_PH[i];
        const sx = Math.round(SNORK_X[i] + Math.sin(elapsed * 0.5 + ph) * 6);
        const sy = Math.round(SNORK_Y[i] + Math.cos(elapsed * 0.7 + ph) * 2);
        const kick = Math.sin(elapsed * 6.0 + ph);

        ctx.fillStyle = '#e4faf8';
        ctx.globalAlpha = 0.65 + kick * 0.20;
        ctx.fillRect(sx + 8, sy + (kick > 0 ? 1 : -1), 7, 2);
        ctx.fillRect(sx + 13, sy + (kick > 0 ? -1 : 2), 5, 1);
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#2d3b46';
        ctx.fillRect(sx - 4, sy - 1, 12, 4);
        ctx.fillStyle = i === 0 ? '#d95642' : '#468cc4';
        ctx.fillRect(sx - 2, sy, 6, 2);
        ctx.fillStyle = '#f0c446';
        ctx.fillRect(sx + 6, sy + (kick > 0 ? -1 : 1), 3, 2);
        ctx.fillStyle = '#c48a5c';
        ctx.fillRect(sx - 6, sy - 1, 3, 3);
        ctx.fillStyle = '#f0c446';
        ctx.fillRect(sx - 5, sy - 5, 1, 4);
      }
    },

    // 4. Pulsing Bang Bao Lighthouse Beacon Glow (x: 918, y: 196)
    _renderLighthouseBeacon(ctx, elapsed) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 2.8);
      const bx = 918;
      const by = 196;

      ctx.fillStyle = '#ffe999';
      ctx.globalAlpha = 0.14 + pulse * 0.18;
      ctx.beginPath();
      ctx.arc(bx, by, 14 + pulse * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff5cc';
      ctx.globalAlpha = 0.12 + pulse * 0.14;
      fillQuad(ctx, bx, by - 2, bx + 42, by - 11, bx + 42, by + 11, bx, by + 2, '#fff5cc', null);

      ctx.fillStyle = '#fffce0';
      ctx.globalAlpha = 0.72 + pulse * 0.28;
      ctx.fillRect(bx - 2, by - 2, 5, 5);
      ctx.globalAlpha = 1;
    },

    // 5. Foreground Wooden Archway Sign ("BANG BAO · KOH CHANG") + Wood Grain & Coastal Bush
    //    So the player & NPCs walk cleanly UNDERNEATH the sign! (x: 1095..1278, y: 505..705)
    _renderForegroundArchwaySign(ctx) {
      // Leafy green coastal bush hugging bottom-right corner behind right post (x: 1246..1278, y: 650..705)
      for (let i = 0; i < BUSH_CX.length; i++) {
        ctx.fillStyle = BUSH_COL[i];
        ctx.beginPath();
        ctx.ellipse(BUSH_CX[i], BUSH_CY[i], BUSH_RX[i], BUSH_RY[i], 0, 0, Math.PI * 2);
        ctx.fill();
        if (i < 5) {
          ctx.strokeStyle = '#1d3b27';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      // Tiny sunlit tropical blossoms on coastal bush
      ctx.fillStyle = '#f5d258';
      ctx.fillRect(1262, 668, 3, 2);
      ctx.fillStyle = '#e86858';
      ctx.fillRect(1271, 678, 3, 2);
      ctx.fillRect(1254, 682, 2, 2);

      // Left tall timber post (1097..1108, y: 536..696)
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(1097, 536, 11, 160);
      ctx.fillStyle = '#784c2c';
      ctx.fillRect(1098, 538, 9, 157);
      ctx.fillStyle = '#a86e42';
      ctx.fillRect(1099, 538, 3, 156);
      // Warm vertical wood-grain streaks & dark knots on left post
      ctx.fillStyle = '#bf8450';
      ctx.fillRect(1099, 548, 1, 34);
      ctx.fillRect(1100, 594, 1, 42);
      ctx.fillRect(1099, 646, 1, 36);
      ctx.fillStyle = '#5c371d';
      ctx.fillRect(1103, 556, 1, 28);
      ctx.fillRect(1105, 608, 1, 38);
      ctx.fillRect(1103, 660, 1, 26);
      ctx.fillStyle = '#3d2414';
      ctx.fillRect(1102, 586, 2, 4);
      ctx.fillRect(1101, 642, 3, 3);
      // Left post cap
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(1095, 533, 15, 5);
      ctx.fillStyle = '#c48a56';
      ctx.fillRect(1096, 534, 13, 3);

      // Right tall timber post (1233..1244, y: 504..650)
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(1233, 504, 11, 146);
      ctx.fillStyle = '#784c2c';
      ctx.fillRect(1234, 506, 9, 143);
      ctx.fillStyle = '#a86e42';
      ctx.fillRect(1235, 506, 3, 142);
      // Warm vertical wood-grain streaks & dark knots on right post
      ctx.fillStyle = '#bf8450';
      ctx.fillRect(1235, 514, 1, 32);
      ctx.fillRect(1236, 558, 1, 38);
      ctx.fillRect(1235, 608, 1, 32);
      ctx.fillStyle = '#5c371d';
      ctx.fillRect(1239, 524, 1, 30);
      ctx.fillRect(1241, 572, 1, 36);
      ctx.fillRect(1239, 616, 1, 24);
      ctx.fillStyle = '#3d2414';
      ctx.fillRect(1238, 554, 2, 4);
      ctx.fillRect(1237, 604, 3, 3);
      // Right post cap
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(1231, 501, 15, 5);
      ctx.fillStyle = '#c48a56';
      ctx.fillRect(1232, 502, 13, 3);

      // Diagonal wooden corner braces under crossbeam
      fillQuad(ctx, 1106, 566, 1124, 546, 1129, 549, 1107, 574, '#8c5934', '#3d322c');
      fillQuad(ctx, 1234, 536, 1216, 524, 1212, 528, 1233, 543, '#8c5934', '#3d322c');

      // Angled top timber crossbeam spanning both posts + wood-grain highlight & knot
      fillQuad(ctx, 1088, 547, 1250, 507, 1252, 517, 1090, 557, '#8c5934', '#3d322c');
      fillQuad(ctx, 1088, 547, 1250, 507, 1250, 511, 1089, 551, '#c48a56', null);
      fillQuad(ctx, 1110, 547, 1168, 532, 1168, 534, 1110, 549, '#5c371d', null);
      fillQuad(ctx, 1184, 528, 1232, 516, 1232, 518, 1184, 530, '#5c371d', null);
      ctx.fillStyle = '#3d2414';
      ctx.fillRect(1174, 530, 4, 3);

      // Crossed hemp rope lashings & wooden joinery pegs at both post-to-beam joints
      // Left joint (x: 1097..1109, y: 544..558)
      ctx.strokeStyle = '#3d2c1e';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(1097, 545); ctx.lineTo(1108, 556);
      ctx.moveTo(1108, 544); ctx.lineTo(1097, 557);
      ctx.stroke();
      ctx.strokeStyle = '#d4b886';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(1097, 545); ctx.lineTo(1108, 556);
      ctx.moveTo(1108, 544); ctx.lineTo(1097, 557);
      ctx.stroke();
      ctx.fillStyle = '#3d2414';
      ctx.fillRect(1101, 549, 3, 3);
      ctx.fillStyle = '#d9a46c';
      ctx.fillRect(1102, 550, 1, 1);

      // Right joint (x: 1233..1245, y: 511..524)
      ctx.strokeStyle = '#3d2c1e';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(1233, 512); ctx.lineTo(1244, 523);
      ctx.moveTo(1244, 511); ctx.lineTo(1233, 524);
      ctx.stroke();
      ctx.strokeStyle = '#d4b886';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(1233, 512); ctx.lineTo(1244, 523);
      ctx.moveTo(1244, 511); ctx.lineTo(1233, 524);
      ctx.stroke();
      ctx.fillStyle = '#3d2414';
      ctx.fillRect(1237, 516, 3, 3);
      ctx.fillStyle = '#d9a46c';
      ctx.fillRect(1238, 517, 1, 1);

      // Iron / rope hanging brackets suspending the wooden sign plank
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(1126, 545, 3, 14);
      ctx.fillRect(1214, 523, 3, 14);

      // Suspended Carved Wooden Signboard ("BANG BAO · KOH CHANG")
      ctx.save();
      ctx.translate(1170, 552);
      ctx.rotate(ARCH_ANGLE);

      // Drop shadow behind sign plank
      ctx.fillStyle = '#2d241e';
      ctx.globalAlpha = 0.32;
      ctx.fillRect(-57, -11, 116, 26);
      ctx.globalAlpha = 1;

      // Outer carved dark wood frame
      ctx.fillStyle = '#3d322c';
      ctx.fillRect(-59, -14, 118, 26);
      // Warm teak plank face
      ctx.fillStyle = '#9c6238';
      ctx.fillRect(-57, -12, 114, 22);
      // Sunlit upper bevel & shaded lower bevel
      ctx.fillStyle = '#c48a56';
      ctx.fillRect(-57, -12, 114, 2);
      ctx.fillStyle = '#6b4024';
      ctx.fillRect(-57, 8, 114, 2);
      // Subtle inset cream border trim
      ctx.fillStyle = '#d9b584';
      ctx.fillRect(-54, -9, 108, 1);
      ctx.fillRect(-54, 6, 108, 1);

      // Crisp pixel-art lettering: "BANG BAO · KOH CHANG"
      if (PixelCity.PixelFont) {
        PixelCity.PixelFont.drawText(ctx, 'BANG BAO', -48, -3, ARCH_FONT_SHADOW);
        PixelCity.PixelFont.drawText(ctx, 'KOH CHANG', 4, -3, ARCH_FONT_SHADOW);
        PixelCity.PixelFont.drawText(ctx, 'BANG BAO', -49, -4, ARCH_FONT_TEXT);
        PixelCity.PixelFont.drawText(ctx, 'KOH CHANG', 3, -4, ARCH_FONT_TEXT);
        // Crisp 2x2 middle dot separator
        ctx.fillStyle = '#3d2414';
        ctx.fillRect(-2, -1, 2, 2);
        ctx.fillStyle = '#fff6e0';
        ctx.fillRect(-3, -2, 2, 2);
      }
      ctx.restore();
    },

    // 6. Gliding Coastal Seagulls (x: 280..1150, y: 55..165)
    _renderSeagulls(ctx, elapsed, dt) {
      for (let i = 0; i < GULL_X.length; i++) {
        const span = GULL_W[i];
        const half = span >> 1;
        const mid = Math.max(3, Math.round(half * 0.52));
        const gx = Math.round(GULL_X[i] + Math.sin(dt * 0.36 + GULL_PH[i]) * GULL_SPD[i]);
        const gy = Math.round(GULL_Y[i] + Math.sin(elapsed * 2.1 + GULL_PH[i]) * 3);
        const flap = Math.sin(elapsed * 5.0 + GULL_PH[i] * 2.0);
        const archH = Math.round(Math.max(2, half * 0.35) + flap * Math.max(1.5, half * 0.25));
        const tipDrop = Math.round(flap * Math.max(1.5, half * 0.22));
        const thick = span >= 18 ? 3 : 2;

        ctx.strokeStyle = '#7e9cb3';
        ctx.lineWidth = thick;
        ctx.beginPath();
        ctx.moveTo(gx - half, gy - tipDrop + 1);
        ctx.lineTo(gx - mid, gy - archH + 1);
        ctx.lineTo(gx, gy + 2);
        ctx.lineTo(gx + mid, gy - archH + 1);
        ctx.lineTo(gx + half, gy - tipDrop + 1);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = thick;
        ctx.beginPath();
        ctx.moveTo(gx - half, gy - tipDrop);
        ctx.lineTo(gx - mid, gy - archH);
        ctx.lineTo(gx, gy + 1);
        ctx.lineTo(gx + mid, gy - archH);
        ctx.lineTo(gx + half, gy - tipDrop);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(gx - 2, gy - 1, 5, thick);
        ctx.fillStyle = '#2d3b46';
        const tipLen = span >= 18 ? 3 : 2;
        ctx.fillRect(gx - half - 1, gy - tipDrop - 1, tipLen, Math.max(2, thick - 1));
        ctx.fillRect(gx + half - tipLen + 1, gy - tipDrop - 1, tipLen, Math.max(2, thick - 1));
      }
    },

    // 7. Subtle Tropical Drifting Petals & Sunlit Sea-Mist Sparkles
    _renderDriftingPetalsAndMist(ctx, elapsed) {
      for (let i = 0; i < MOTE_X.length; i++) {
        const mx = Math.round((MOTE_X[i] + elapsed * (8 + (i & 3) * 3)) % 1280);
        const my = Math.round(MOTE_Y[i] + Math.sin(elapsed * 1.4 + i * 1.1) * 10);
        if (MOTE_IS_PETAL[i] === 1) {
          ctx.fillStyle = (i & 1) === 0 ? '#ffd8c4' : '#fff5c4';
          ctx.globalAlpha = 0.65;
          ctx.fillRect(mx, my, 2, 2);
        } else {
          ctx.fillStyle = '#e8fbfc';
          ctx.globalAlpha = 0.30 + 0.18 * Math.sin(elapsed * 2.5 + i);
          ctx.fillRect(mx, my, 2, 1);
        }
      }
      ctx.globalAlpha = 1;
    }
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, MathUtils, atlas) {
    const dt = elapsed - 1.0;
    const spriteAtlas = atlas || PixelCity.SpriteAtlas;
    BangBaoEffects._renderOceanGlitterAndCaustics(ctx, elapsed);
    BangBaoEffects._renderMarineLife(ctx, elapsed);
    BangBaoEffects._renderWatercraftAndSwimmers(ctx, elapsed, dt, spriteAtlas);
    BangBaoEffects._renderLighthouseBeacon(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, MathUtils, isCustomMap) {
    if (!isCustomMap) {
      const dt = elapsed - 1.0;
      BangBaoEffects._renderForegroundArchwaySign(ctx);
      BangBaoEffects._renderSeagulls(ctx, elapsed, dt);
      BangBaoEffects._renderDriftingPetalsAndMist(ctx, elapsed);
    }
    ctx.globalAlpha = 1;
  };
})(window);
