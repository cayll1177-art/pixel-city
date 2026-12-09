/* ==========================================================================
   World Pack: Preikestolen — sprites.js (6th Pinpoint Pass)
   - Harmonized 16x24 Nordic hiker sprites (atlas.extraSheet): balanced head,
     rounded trekking backpack & slender leg proportions matching the static
     plateau hikers with warm #f7d08a golden rimlight & soft sunset shadow
   - Luminous 76x36 Lysefjord Sightseeing Cruise Ship (atlas.props.fjordCruise)
     preserved 100% intact from 4th/5th pass
   Rebuilt fresh on every buildSprites() call for disposeWorld() safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds.preikestolen;

  const NPC_DIRS = ['down', 'up', 'left', 'right'];
  const NPC_STEPS = [0, 1, 0, 2];

  const SUN_RIM = '#f7d08a';

  function fillPoly(ctx, pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawNordicHikerFrame(ctx, ox, oy, pal, dir, step) {
    const bob  = step === 0 ? 0 : -1;
    const legL = step === 1 ? -1 : 0;
    const legR = step === 2 ? -1 : 0;
    const armL = step === 1 ? -1 : (step === 2 ? 1 : 0);
    const armR = -armL;

    const skin       = pal.skin       || '#ebc098';
    const skinShade  = '#c4946e';
    const hair       = pal.hair       || '#4a3a2f';
    const hairHi     = pal.hairHi     || '#725c4a';
    const shirt      = pal.shirt      || '#b8543a';
    const shirtHi    = pal.shirtHi    || '#d87656';
    const shirtShade = pal.shirtShade || '#7c3220';
    const accent     = pal.accent     || '#e4cfa2';
    const pack       = pal.pack       || '#3c4f63';
    const packShade  = '#2a3948';
    const pants      = pal.pants      || '#3d444e';
    const pantsShade = '#2c313b';
    const boots      = pal.boots      || '#4c382c';
    const hat        = pal.hat        || null;

    const px = function (x, y, w, h, col) {
      ctx.fillStyle = col;
      ctx.fillRect(ox + x, oy + y, w, h);
    };

    // Soft elongated 210° sunset cast shadow matching static plateau hikers
    ctx.save();
    ctx.fillStyle = '#362b32';
    ctx.globalAlpha = 0.44;
    ctx.fillRect(ox + 1, oy + 22, 11, 2);
    ctx.globalAlpha = 0.28;
    ctx.fillRect(ox + 0, oy + 23, 9, 1);
    ctx.restore();

    // Rounded trekking backpack (side views)
    if (pack && dir === 'left') {
      px(10, 9 + bob, 2, 6, packShade);
      px(11, 9 + bob, 2, 5, pack);
      px(11, 9 + bob, 2, 1, accent);
      px(12, 10 + bob, 1, 4, SUN_RIM);
    } else if (pack && dir === 'right') {
      px(3, 9 + bob, 3, 6, packShade);
      px(3, 9 + bob, 2, 5, pack);
      px(3, 9 + bob, 2, 1, accent);
    }

    // Balanced realistic head & neck proportions (matching static hikers)
    px(7, 7 + bob, 2, 1, skinShade);
    px(6, 3 + bob, 4, 4, skin);
    px(6, 4 + bob, 1, 3, skinShade);
    if (hat) {
      px(6, 2 + bob, 4, 2, hat);
      px(5, 3 + bob, 6, 1, hat);
      px(9, 2 + bob, 1, 2, SUN_RIM);
    } else if (dir === 'up') {
      px(6, 2 + bob, 4, 5, hair);
      px(5, 3 + bob, 6, 3, hair);
      px(7, 2 + bob, 3, 2, hairHi);
    } else {
      px(6, 2 + bob, 4, 2, hair);
      px(5, 3 + bob, 6, 1, hair);
      px(7, 2 + bob, 3, 1, hairHi);
      if (dir === 'left') px(9, 3 + bob, 1, 3, hair);
      if (dir === 'right') px(6, 3 + bob, 1, 3, hair);
    }
    px(9, 3 + bob, 1, 4, SUN_RIM);

    if (dir === 'down') {
      px(7, 5 + bob, 1, 1, '#684e3e');
      px(8, 5 + bob, 1, 1, '#684e3e');
    } else if (dir === 'left') {
      px(6, 5 + bob, 1, 1, '#684e3e');
    } else if (dir === 'right') {
      px(8, 5 + bob, 1, 1, '#684e3e');
    }

    // Sloped-shoulder hiking jacket torso
    px(6, 8 + bob, 4, 1, shirtHi);
    px(5, 9 + bob, 6, 6, shirtShade);
    px(6, 9 + bob, 4, 5, shirt);
    px(7, 9 + bob, 3, 4, shirtHi);
    px(10, 9 + bob, 1, 5, SUN_RIM);

    if (dir === 'down') {
      px(7, 9 + bob, 2, 4, accent);
      if (pack) {
        px(5, 9 + bob, 1, 4, packShade);
        px(10, 9 + bob, 1, 4, pack);
      }
    }

    // Natural slim swinging arms
    px(4, 10 + bob + armL, 1, 3, shirtShade);
    px(4, 13 + bob + armL, 1, 1, skinShade);
    px(11, 10 + bob + armR, 1, 3, shirtHi);
    px(11, 10 + bob + armR, 1, 2, SUN_RIM);
    px(11, 13 + bob + armR, 1, 1, skin);

    // Back-view rounded trekking pack
    if (pack && dir === 'up') {
      px(5, 9 + bob, 6, 6, packShade);
      px(6, 9 + bob, 4, 5, pack);
      px(6, 9 + bob, 4, 1, accent);
      px(10, 9 + bob, 1, 4, SUN_RIM);
    }

    // Slender articulated hiking legs & boots (6px leg + 2px boot)
    px(5, 15 + legL, 2, 6, pantsShade);
    px(6, 15 + legL, 1, 5, pants);
    px(8, 15 + legR, 2, 6, pants);
    px(9, 15 + legR, 1, 5, '#968674');
    px(5, 21 + legL, 2, 2, boots);
    px(8, 21 + legR, 2, 2, boots);
  }

  function buildPreikestolenExtraSheet(atlas, extraSkins) {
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
          drawNordicHikerFrame(ctx, sx, sy, extraSkins[s], NPC_DIRS[d], NPC_STEPS[f]);
        }
      }
    }
    atlas.extraSheet = canvas;
    atlas.extraSkinCount = extraSkins.length;
  }

  function buildFjordCruise(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(76, 36);

    fillPoly(ctx, [[10, 24], [45, 34], [70, 29], [65, 27], [44, 31], [12, 22]], '#142634');

    fillPoly(ctx, [[9, 22], [45, 32], [73, 27], [69, 25], [45, 30], [11, 20]], '#eef6f8');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(67, 25, 6, 2);
    ctx.fillRect(63, 27, 6, 2);
    ctx.fillRect(72, 26, 3, 1);

    fillPoly(ctx, [[10, 20], [45, 30], [70, 26], [68, 22], [45, 26], [11, 17]], '#1f334a');
    fillPoly(ctx, [[45, 26], [68, 22], [70, 26], [45, 30]], '#162638');

    fillPoly(ctx, [[10, 17], [45, 26], [68, 22], [65, 16], [44, 19], [12, 11]], '#faf4e8');
    fillPoly(ctx, [[45, 26], [68, 22], [65, 16], [44, 19]], '#e6dcc8');
    fillPoly(ctx, [[11, 11], [44, 19], [65, 16], [62, 14], [44, 17], [13, 10]], '#fffdf6');

    ctx.fillStyle = '#253b52';
    for (let i = 0; i < 8; i++) {
      const wx = 15 + i * 4;
      const wy = Math.round(14 + i * 1.05);
      ctx.fillRect(wx, wy, 2, 1);
    }
    ctx.fillStyle = '#3c5e7c';
    ctx.fillRect(48, 20, 3, 1);
    ctx.fillRect(53, 19, 3, 1);
    ctx.fillRect(58, 18, 3, 1);

    fillPoly(ctx, [[15, 11], [44, 18], [60, 15], [57, 9], [43, 11], [18, 5]], '#faf4e8');
    fillPoly(ctx, [[44, 18], [60, 15], [57, 9], [43, 11]], '#e6dcc8');
    fillPoly(ctx, [[18, 5], [43, 11], [57, 9], [39, 4]], '#fffdf6');

    ctx.fillStyle = '#253b52';
    for (let i = 0; i < 6; i++) {
      const wx = 20 + i * 4;
      const wy = Math.round(8 + i * 1.05);
      ctx.fillRect(wx, wy, 2, 1);
    }
    ctx.fillStyle = '#4c7494';
    ctx.fillRect(46, 12, 4, 1);
    ctx.fillRect(52, 11, 4, 1);

    fillPoly(ctx, [[22, 1], [28, 2], [28, 7], [22, 6]], '#c94c38');
    ctx.fillStyle = '#f59573';
    ctx.fillRect(24, 2, 3, 2);
    ctx.fillStyle = '#1e2a36';
    ctx.fillRect(22, 1, 6, 1);

    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(40, 1, 1, 6);
    ctx.fillRect(38, 2, 5, 1);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    if (cfg && Array.isArray(cfg.extraSkins) && cfg.extraSkins.length > 0) {
      buildPreikestolenExtraSheet(atlas, cfg.extraSkins);
    }

    const cruise = buildFjordCruise(atlas);
    atlas.props.fjordCruise = cruise;
    atlas.worldSprites.fjordCruise = cruise;
  };
})(window);
