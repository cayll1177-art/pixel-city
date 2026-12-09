/* ==========================================================================
   World Pack: Niagara Falls — sprites.js (Iteration 2 Masterpiece)
   - Natural 16-bit human sightseer NPC extraSheet:
     * Warm varied skin tones with chin/neck shading (zero marshmallow pawns!)
     * Distinct, fuller hair & cap silhouettes framing natural faces
     * Tailored jackets/shirts, backpacks, swinging sleeves & dark jeans/shoes
   - Upgraded Maid of the Mist / Niagara City Cruises sightseeing tour boats:
     * Organically clustered, staggered blue-poncho crowds (#3b78b8, #5496d6,
       #28578a) with varied heights, horizontal + vertical jitter & zero grid
     * Subtle crisp hull lettering ("NIAGARA CITY CRUISES") on white hulls
     * Rounded curved bows/sterns, dark-green waterline stripe & wheelhouses
   Rebuilt fresh on every buildSprites() call for disposeWorld() safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds && PixelCity.Worlds.niagara;
  if (!world) return;

  const INK = '#2b3640';
  const CHARCOAL = '#38302c';
  const HULL_LIT = '#f4f6f2';
  const HULL_MID = '#dde5e8';
  const HULL_SH = '#c4d2d8';
  const STRIPE_GREEN = '#326654';
  const STRIPE_DK = '#1f4437';
  const GLASS_DK = '#243a4d';
  const GLASS_LT = '#96cce6';
  const PONCHO_1 = '#3b78b8';
  const PONCHO_2 = '#5496d6';
  const PONCHO_3 = '#28578a';
  const PONCHO_HI = '#78b4ea';
  const TEAL_REFLECT = '#245d6e';
  const TEAL_REFLECT_LT = '#3b7c8e';

  const NPC_DIRS = ['down', 'up', 'left', 'right'];
  const NPC_STEPS = [0, 1, 0, 2];

  // Organic crowd staggering: varied heights, X/Y jitter, hair & hood mix
  const CROWD_DH = [0, -2, 2, -1, 2, -2, 1, -1, 2, -2, 0, 1, -2, 2, -1, 1, 0];
  const CROWD_DX = [0, 2, -2, 1, -1, 2, -2, 1, 0, -2, 2, -1, 1, -2, 2, -1, 0];
  const CROWD_DY = [0, -1, 1, 0, -1, 1, -1, 1, 0, 1, -1, 0, 1, -1, 0, 1, -1];
  const CROWD_HEAD = [
    '#e4b48c', '#5496d6', '#3d2c22', '#3b78b8', '#d69f78', '#28578a', '#5c4230', '#ecc09b', '#2b221c'
  ];

  function fillPoly(ctx, pts, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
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

  // --------------------------------------------------------------------------
  // 1. Natural 16-Bit Human Sightseer NPC Extra Sheet (16x24 frames)
  //    Warm skin tones, fuller distinct hair/caps, tailored jackets & jeans
  // --------------------------------------------------------------------------
  function drawSlimNiagaraCharFrame(ctx, ox, oy, pal, dir, step, out) {
    const bob = step === 0 ? 0 : -1;
    const legL = step === 1 ? -1 : 0;
    const legR = step === 2 ? -1 : 0;
    const armL = step === 1 ? -1 : (step === 2 ? 1 : 0);
    const armR = -armL;

    const skin = pal.skin || '#e5b58d';
    const skinSh = pal.skinShade || '#c8926a';
    const hair = pal.hair || '#3b2c22';
    const hairHi = pal.hairHi || '#5c4435';
    const shirt = pal.shirt || '#4a7ea8';
    const shirtHi = pal.shirtHi || '#6c9ec4';
    const shirtShade = pal.shirtShade || '#355f82';
    const pants = pal.pants || '#384b61';
    const pantsSh = '#283647';
    const boots = pal.boots || '#362e2a';

    const px = (x, y, w, h, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(ox + x, oy + y, w, h);
    };

    // Grounded elliptical contact shadow under shoes
    ctx.fillStyle = '#1c2620';
    ctx.globalAlpha = 0.30;
    ctx.fillRect(ox + 4, oy + 21, 8, 2);
    ctx.fillRect(ox + 5, oy + 22, 6, 1);
    ctx.globalAlpha = 1;

    // Backpack (when visible from behind or side)
    if (pal.pack && dir === 'up') {
      px(5, 10 + bob, 6, 6, out);
      px(6, 11 + bob, 4, 4, pal.pack);
    } else if (pal.pack && dir === 'left') {
      px(10, 10 + bob, 3, 5, out);
      px(11, 11 + bob, 1, 3, pal.pack);
    } else if (pal.pack && dir === 'right') {
      px(3, 10 + bob, 3, 5, out);
      px(4, 11 + bob, 1, 3, pal.pack);
    }

    // Natural legs & shoes (dark denim/slacks with inner shadow)
    px(5, 15 + legL, 3, 7, out);
    px(8, 15 + legR, 3, 7, out);
    px(6, 15 + legL, 2, 5, pants);
    px(8, 15 + legR, 2, 5, pants);
    px(7, 16 + legL, 1, 4, pantsSh);
    px(6, 20 + legL, 2, 2, boots);
    px(8, 20 + legR, 2, 2, boots);

    // Tailored jacket / torso with collar & shoulder highlight
    px(4, 8 + bob, 8, 8, out);
    px(5, 9 + bob, 6, 6, shirt);
    px(5, 9 + bob, 6, 2, shirtHi);
    px(5, 14 + bob, 6, 1, shirtShade);
    if (pal.accent && dir === 'down') {
      px(7, 9 + bob, 2, 4, pal.accent);
    } else if (dir === 'up') {
      px(6, 10 + bob, 4, 1, shirtShade);
    }

    // Natural arms with jacket sleeves & warm-toned hands
    px(3, 9 + bob + armL, 2, 6, out);
    px(3, 10 + bob + armL, 1, 3, shirt);
    px(3, 13 + bob + armL, 1, 2, skin);
    px(11, 9 + bob + armR, 2, 6, out);
    px(12, 10 + bob + armR, 1, 3, shirtShade);
    px(12, 13 + bob + armR, 1, 2, skinSh);

    // Human neck & rounded head (warm skin + chin shade so head never reads pale/white)
    px(7, 8 + bob, 2, 1, skinSh);
    px(5, 2 + bob, 6, 1, out);
    px(4, 3 + bob, 8, 5, out);
    px(5, 4 + bob, 6, 4, skin);
    px(5, 7 + bob, 6, 1, skinSh);

    // Fuller natural hair or baseball cap framing face cleanly
    if (pal.hat) {
      px(5, 2 + bob, 6, 2, out);
      px(5, 2 + bob, 6, 2, pal.hat);
      px(4, 4 + bob, 8, 1, pal.hat);
      if (dir === 'up') {
        px(5, 5 + bob, 6, 3, hair);
      } else if (dir === 'left') {
        px(9, 5 + bob, 2, 2, hair);
      } else if (dir === 'right') {
        px(5, 5 + bob, 2, 2, hair);
      }
    } else if (dir === 'up') {
      px(5, 2 + bob, 6, 6, hair);
      px(6, 3 + bob, 4, 2, hairHi);
    } else if (dir === 'down') {
      px(5, 2 + bob, 6, 3, hair);
      px(6, 2 + bob, 4, 1, hairHi);
      px(5, 4 + bob, 1, 2, hair);
      px(10, 4 + bob, 1, 2, hair);
    } else if (dir === 'left') {
      px(5, 2 + bob, 6, 3, hair);
      px(6, 2 + bob, 3, 1, hairHi);
      px(8, 4 + bob, 3, 3, hair);
    } else {
      px(5, 2 + bob, 6, 3, hair);
      px(7, 2 + bob, 3, 1, hairHi);
      px(5, 4 + bob, 3, 3, hair);
    }

    // Crisp subtle eyes
    if (dir === 'down') {
      px(6, 6 + bob, 1, 1, out);
      px(9, 6 + bob, 1, 1, out);
    } else if (dir === 'left') {
      px(6, 6 + bob, 1, 1, out);
    } else if (dir === 'right') {
      px(9, 6 + bob, 1, 1, out);
    }
  }

  function buildNiagaraExtraSheet(atlas, extraSkins) {
    if (atlas.extraSheet && atlas.extraSheet.width > 0) {
      atlas.extraSheet.width = 0;
      atlas.extraSheet.height = 0;
    }
    const { canvas, ctx } = atlas.createOffscreen(256, extraSkins.length * 24);
    for (let s = 0; s < extraSkins.length; s++) {
      const sy = s * 24;
      for (let d = 0; d < NPC_DIRS.length; d++) {
        for (let f = 0; f < 4; f++) {
          const sx = (d * 4 + f) * 16;
          drawSlimNiagaraCharFrame(ctx, sx, sy, extraSkins[s], NPC_DIRS[d], NPC_STEPS[f], CHARCOAL);
        }
      }
    }
    atlas.extraSheet = canvas;
    atlas.extraSkinCount = extraSkins.length;
  }

  // Organic varied blue-poncho tourist figure (#3b78b8, #5496d6, #28578a)
  // Staggered heights, horizontal + vertical jitter & 3-tone poncho shading
  function drawPonchoTourist(ctx, x, y, idx, scale) {
    const dh = CROWD_DH[idx % CROWD_DH.length];
    const dx = CROWD_DX[idx % CROWD_DX.length];
    const dy = CROWD_DY[idx % CROWD_DY.length];
    const ix = Math.round(x + dx);
    const iy = Math.round(y + dy);
    const variant = idx % 3;
    const col = variant === 0 ? PONCHO_1 : (variant === 1 ? PONCHO_2 : PONCHO_3);
    const w = Math.max(4, Math.round((4.6 + ((idx % 3) === 1 ? 1.1 : 0)) * scale));
    const h = Math.max(6, Math.round((7.2 + dh * 0.85) * scale));

    // Rounded poncho shoulders & torso
    ctx.fillStyle = '#1b354f';
    ctx.fillRect(ix - 1, iy - h + 2, w + 2, h - 1);
    ctx.fillRect(ix, iy - h + 1, w, 1);
    ctx.fillStyle = col;
    ctx.fillRect(ix, iy - h + 2, w, h - 2);
    // Sunlit upper-left shoulder highlight
    ctx.fillStyle = PONCHO_HI;
    ctx.fillRect(ix, iy - h + 2, Math.max(2, w - 2), 2);
    // Darker poncho drape shadow on right side
    ctx.fillStyle = PONCHO_3;
    ctx.fillRect(ix + w - 1, iy - h + 3, 1, Math.max(2, h - 4));

    // Varied head / hood / hair
    const headShift = (idx & 1) === 0 ? 0 : 1;
    const headW = Math.max(2, w - 2);
    ctx.fillStyle = '#1b354f';
    ctx.fillRect(ix + headShift - 1, iy - h - 2, headW + 2, 3);
    ctx.fillStyle = CROWD_HEAD[idx % CROWD_HEAD.length];
    ctx.fillRect(ix + headShift, iy - h - 1, headW, 2);
  }

  // --------------------------------------------------------------------------
  // 2. Farther/Left Maid of the Mist Boat (166x96px, facing SE)
  // --------------------------------------------------------------------------
  function buildTourBoatSmall(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(166, 96);

    ctx.fillStyle = TEAL_REFLECT;
    ctx.globalAlpha = 0.52;
    ctx.beginPath();
    ctx.moveTo(14, 59);
    ctx.quadraticCurveTo(64, 78, 112, 90);
    ctx.quadraticCurveTo(148, 93, 158, 76);
    ctx.quadraticCurveTo(146, 66, 56, 46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = TEAL_REFLECT_LT;
    ctx.globalAlpha = 0.40;
    ctx.fillRect(26, 66, 48, 2);
    ctx.fillRect(62, 77, 64, 2);
    ctx.fillRect(98, 86, 44, 2);
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.moveTo(14, 51);
    ctx.quadraticCurveTo(12, 57, 22, 61);
    ctx.lineTo(106, 85);
    ctx.quadraticCurveTo(142, 89, 155, 71);
    ctx.quadraticCurveTo(157, 63, 146, 56);
    ctx.lineTo(52, 32);
    ctx.quadraticCurveTo(20, 34, 14, 51);
    ctx.closePath();
    ctx.fillStyle = HULL_LIT;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(15, 53);
    ctx.lineTo(106, 80);
    ctx.quadraticCurveTo(140, 84, 154, 68);
    ctx.quadraticCurveTo(148, 84, 106, 86);
    ctx.lineTo(20, 60);
    ctx.quadraticCurveTo(14, 57, 15, 53);
    ctx.closePath();
    ctx.fillStyle = HULL_SH;
    ctx.fill();

    ctx.strokeStyle = STRIPE_GREEN;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(16, 55);
    ctx.lineTo(106, 82);
    ctx.quadraticCurveTo(138, 85, 152, 71);
    ctx.stroke();

    ctx.strokeStyle = STRIPE_DK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(18, 58);
    ctx.lineTo(106, 85);
    ctx.quadraticCurveTo(138, 88, 151, 74);
    ctx.stroke();

    ctx.save();
    ctx.translate(48, 62);
    ctx.rotate(0.28);
    ctx.fillStyle = '#395566';
    ctx.font = 'bold 4px monospace';
    ctx.fillText('NIAGARA CITY CRUISES', 0, 0);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(17, 39);
    ctx.lineTo(106, 66);
    ctx.quadraticCurveTo(136, 68, 150, 57);
    ctx.lineTo(149, 68);
    ctx.quadraticCurveTo(136, 78, 106, 77);
    ctx.lineTo(17, 50);
    ctx.closePath();
    ctx.fillStyle = HULL_MID;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let i = 0; i < 9; i++) {
      const wx = 21 + i * 9;
      const wy = 42 + Math.round(i * 2.75);
      fillPoly(ctx, [
        [wx, wy], [wx + 7, wy + 2], [wx + 7, wy + 9], [wx, wy + 7]
      ], GLASS_DK, null);
      ctx.fillStyle = GLASS_LT;
      ctx.fillRect(wx + 1, wy + 2, 3, 2);
      ctx.fillStyle = PONCHO_1;
      ctx.fillRect(wx + 3, wy + 5, 2, 2);
    }
    fillPoly(ctx, [[110, 68], [123, 68], [123, 74], [110, 74]], GLASS_DK, null);
    fillPoly(ctx, [[126, 67], [139, 65], [139, 71], [126, 73]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(112, 69, 4, 2);
    ctx.fillRect(128, 68, 4, 2);
    drawPonchoTourist(ctx, 142, 65, 1, 0.78);
    drawPonchoTourist(ctx, 148, 62, 6, 0.76);

    ctx.beginPath();
    ctx.moveTo(17, 36);
    ctx.lineTo(106, 62);
    ctx.quadraticCurveTo(136, 63, 147, 52);
    ctx.lineTo(56, 26);
    ctx.quadraticCurveTo(24, 26, 17, 36);
    ctx.closePath();
    ctx.fillStyle = HULL_LIT;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Organically staggered blue-poncho crowd (irregular clusters, zero grid rows)
    const smallCrowd = [
      [29, 31, 0.84], [35, 32, 0.86], [42, 35, 0.86], [51, 37, 0.85], [57, 38, 0.88],
      [66, 42, 0.86], [73, 43, 0.88], [80, 46, 0.87], [89, 48, 0.86], [96, 50, 0.88],
      [25, 35, 0.88], [32, 38, 0.90], [39, 39, 0.88], [47, 42, 0.90], [54, 44, 0.92],
      [62, 46, 0.90], [70, 49, 0.92], [78, 50, 0.90], [85, 53, 0.92], [93, 55, 0.90], [100, 57, 0.92],
      [21, 40, 0.92], [28, 42, 0.94], [36, 44, 0.92], [43, 47, 0.95], [50, 48, 0.94],
      [59, 51, 0.95], [67, 53, 0.94], [75, 56, 0.95], [82, 57, 0.94], [91, 60, 0.95], [98, 61, 0.94]
    ];
    for (let i = 0; i < smallCrowd.length; i++) {
      const c = smallCrowd[i];
      drawPonchoTourist(ctx, c[0], c[1], i * 3 + 1, c[2]);
    }

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, 31);
    ctx.lineTo(106, 57);
    ctx.quadraticCurveTo(126, 58, 136, 55);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(18, 30);
    ctx.lineTo(106, 56);
    for (let p = 0; p < 10; p++) {
      const rx = 21 + p * 9;
      const ry = 31 + Math.round(p * 2.65);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + 8);
    }
    ctx.stroke();

    fillPoly(ctx, [
      [103, 38], [130, 42], [138, 38], [138, 55], [130, 59], [103, 55]
    ], HULL_LIT, INK);
    fillPoly(ctx, [
      [101, 37], [130, 41], [140, 37], [112, 33]
    ], '#ffffff', INK);
    fillPoly(ctx, [
      [101, 37], [130, 41], [140, 37], [140, 41], [130, 45], [101, 41]
    ], STRIPE_GREEN, STRIPE_DK);
    fillPoly(ctx, [[106, 44], [128, 46], [128, 51], [106, 49]], GLASS_DK, null);
    fillPoly(ctx, [[130, 46], [136, 43], [136, 49], [130, 51]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(108, 45, 5, 2);
    ctx.fillRect(118, 46, 5, 2);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(120, 36); ctx.lineTo(120, 18);
    ctx.moveTo(114, 24); ctx.lineTo(126, 24);
    ctx.moveTo(116, 29); ctx.lineTo(124, 29);
    ctx.stroke();
    ctx.fillStyle = '#f0cc48';
    ctx.fillRect(121, 19, 7, 4);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(22, 31); ctx.lineTo(22, 12);
    ctx.stroke();
    ctx.fillStyle = '#f0cc48';
    ctx.fillRect(23, 13, 8, 5);
    ctx.fillStyle = '#c94438';
    ctx.fillRect(26, 14, 2, 3);

    return canvas;
  }

  // --------------------------------------------------------------------------
  // 3. Closer/Front Maid of the Mist Boat (228x136px, facing NE)
  // --------------------------------------------------------------------------
  function buildTourBoatLarge(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(228, 136);

    ctx.fillStyle = TEAL_REFLECT;
    ctx.globalAlpha = 0.54;
    ctx.beginPath();
    ctx.moveTo(20, 96);
    ctx.quadraticCurveTo(42, 126, 72, 126);
    ctx.lineTo(164, 114);
    ctx.quadraticCurveTo(206, 98, 214, 78);
    ctx.quadraticCurveTo(192, 66, 46, 80);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = TEAL_REFLECT_LT;
    ctx.globalAlpha = 0.42;
    ctx.fillRect(46, 118, 72, 2);
    ctx.fillRect(92, 112, 84, 2);
    ctx.fillRect(148, 102, 48, 2);
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.moveTo(21, 86);
    ctx.quadraticCurveTo(18, 98, 42, 110);
    ctx.quadraticCurveTo(56, 118, 74, 116);
    ctx.lineTo(158, 104);
    ctx.quadraticCurveTo(198, 90, 213, 66);
    ctx.quadraticCurveTo(215, 58, 198, 54);
    ctx.lineTo(42, 68);
    ctx.quadraticCurveTo(22, 72, 21, 86);
    ctx.closePath();
    ctx.fillStyle = HULL_LIT;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(21, 90);
    ctx.quadraticCurveTo(46, 111, 70, 112);
    ctx.lineTo(158, 100);
    ctx.quadraticCurveTo(194, 86, 210, 68);
    ctx.quadraticCurveTo(196, 92, 158, 106);
    ctx.lineTo(66, 118);
    ctx.quadraticCurveTo(34, 112, 21, 96);
    ctx.closePath();
    ctx.fillStyle = HULL_SH;
    ctx.fill();

    ctx.strokeStyle = STRIPE_GREEN;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(22, 92);
    ctx.quadraticCurveTo(48, 113, 70, 114);
    ctx.lineTo(158, 102);
    ctx.quadraticCurveTo(194, 88, 209, 70);
    ctx.stroke();

    ctx.strokeStyle = STRIPE_DK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(24, 96);
    ctx.quadraticCurveTo(50, 116, 70, 117);
    ctx.lineTo(158, 105);
    ctx.quadraticCurveTo(193, 91, 206, 75);
    ctx.stroke();

    ctx.save();
    ctx.translate(92, 106);
    ctx.rotate(-0.14);
    ctx.fillStyle = '#334e5e';
    ctx.font = 'bold 5px monospace';
    ctx.fillText('NIAGARA CITY CRUISES', 0, 0);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(23, 72);
    ctx.quadraticCurveTo(44, 88, 66, 90);
    ctx.lineTo(161, 79);
    ctx.quadraticCurveTo(188, 70, 198, 59);
    ctx.lineTo(197, 75);
    ctx.quadraticCurveTo(186, 86, 161, 94);
    ctx.lineTo(66, 105);
    ctx.quadraticCurveTo(38, 100, 23, 86);
    ctx.closePath();
    ctx.fillStyle = HULL_MID;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let s = 0; s < 3; s++) {
      const sx = 28 + s * 10;
      const sy = 77 + s * 4;
      fillPoly(ctx, [
        [sx, sy], [sx + 8, sy + 3], [sx + 8, sy + 11], [sx, sy + 8]
      ], GLASS_DK, null);
      ctx.fillStyle = GLASS_LT;
      ctx.fillRect(sx + 1, sy + 3, 3, 2);
    }

    for (let i = 0; i < 9; i++) {
      const wx = 69 + i * 13;
      const wy = 92 - Math.round(i * 2.4);
      fillPoly(ctx, [
        [wx, wy], [wx + 10, wy - 2], [wx + 10, wy + 7], [wx, wy + 9]
      ], GLASS_DK, null);
      ctx.fillStyle = GLASS_LT;
      ctx.fillRect(wx + 2, wy + 1, 4, 2);
      ctx.fillStyle = PONCHO_2;
      ctx.fillRect(wx + 5, wy + 4, 3, 3);
    }

    ctx.beginPath();
    ctx.moveTo(22, 67);
    ctx.quadraticCurveTo(44, 83, 66, 85);
    ctx.lineTo(161, 74);
    ctx.quadraticCurveTo(188, 65, 198, 55);
    ctx.lineTo(151, 43);
    ctx.lineTo(46, 52);
    ctx.quadraticCurveTo(24, 56, 22, 67);
    ctx.closePath();
    ctx.fillStyle = HULL_LIT;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Organically staggered blue-poncho tourist crowd (varied clusters, zero grid rows)
    const largeCrowd = [
      [38, 56, 1.00], [46, 55, 1.04], [55, 54, 1.00], [64, 53, 1.05], [75, 51, 1.02],
      [83, 51, 1.04], [93, 50, 1.00], [102, 48, 1.06], [112, 47, 1.02], [123, 46, 1.04], [134, 45, 1.02],
      [34, 62, 1.06], [42, 61, 1.08], [52, 61, 1.06], [61, 59, 1.10], [70, 58, 1.08],
      [80, 57, 1.10], [89, 55, 1.08], [99, 55, 1.10], [109, 53, 1.08], [118, 52, 1.10], [129, 50, 1.08], [139, 49, 1.06],
      [29, 69, 1.14], [38, 70, 1.16], [48, 68, 1.14], [57, 68, 1.18], [67, 66, 1.15],
      [76, 65, 1.18], [86, 64, 1.14], [96, 62, 1.18], [106, 61, 1.15], [116, 60, 1.18], [127, 58, 1.16], [138, 57, 1.14],
      [183, 58, 1.02], [191, 56, 1.00], [199, 54, 0.96]
    ];
    for (let i = 0; i < largeCrowd.length; i++) {
      const c = largeCrowd[i];
      drawPonchoTourist(ctx, c[0], c[1], i * 5 + 2, c[2]);
    }

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(23, 60);
    ctx.quadraticCurveTo(46, 76, 66, 78);
    ctx.lineTo(154, 67);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(23, 59);
    ctx.quadraticCurveTo(46, 75, 66, 77);
    ctx.lineTo(154, 66);
    for (let p = 0; p < 12; p++) {
      const rx = 30 + p * 11;
      const ry = p < 3 ? (63 + p * 5) : (76 - Math.round((p - 3) * 1.2));
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + 10);
    }
    ctx.stroke();

    fillPoly(ctx, [
      [142, 37], [174, 34], [188, 40], [188, 60], [174, 64], [142, 62]
    ], HULL_LIT, INK);
    fillPoly(ctx, [
      [142, 37], [158, 40], [158, 62], [142, 61]
    ], HULL_SH, INK);
    fillPoly(ctx, [
      [140, 36], [174, 32], [190, 38], [156, 41]
    ], '#ffffff', INK);
    fillPoly(ctx, [
      [140, 36], [174, 33], [190, 38], [190, 43], [174, 38], [140, 41]
    ], STRIPE_GREEN, STRIPE_DK);

    fillPoly(ctx, [[160, 44], [174, 42], [174, 50], [160, 52]], GLASS_DK, null);
    fillPoly(ctx, [[176, 42], [186, 45], [186, 53], [176, 50]], GLASS_DK, null);
    fillPoly(ctx, [[145, 44], [156, 45], [156, 51], [145, 50]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(162, 45, 5, 2);
    ctx.fillRect(178, 45, 4, 2);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(164, 34); ctx.lineTo(164, 10);
    ctx.moveTo(155, 18); ctx.lineTo(173, 18);
    ctx.moveTo(159, 25); ctx.lineTo(169, 25);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(160, 12, 8, 4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1;
    ctx.strokeRect(160.5, 12.5, 7, 3);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(30, 62); ctx.lineTo(30, 30);
    ctx.stroke();
    ctx.fillStyle = '#f0cc48';
    ctx.fillRect(20, 32, 10, 5);
    ctx.fillStyle = '#d4a62a';
    ctx.fillRect(20, 36, 10, 1);

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(22, 85); ctx.lineTo(14, 72);
    ctx.stroke();
    ctx.fillStyle = '#c93a35';
    ctx.fillRect(4, 73, 12, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(4, 75, 12, 1);
    ctx.fillRect(4, 77, 12, 1);
    ctx.fillRect(4, 79, 12, 1);
    ctx.fillStyle = '#2b4d82';
    ctx.fillRect(4, 73, 5, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(5, 74, 1, 1);
    ctx.fillRect(7, 74, 1, 1);
    ctx.fillRect(6, 75, 1, 1);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    if (cfg && Array.isArray(cfg.extraSkins) && cfg.extraSkins.length > 0) {
      buildNiagaraExtraSheet(atlas, cfg.extraSkins);
    }
    atlas.worldSprites.tourBoatSmall = buildTourBoatSmall(atlas);
    atlas.worldSprites.tourBoatLarge = buildTourBoatLarge(atlas);
  };
})(window);
