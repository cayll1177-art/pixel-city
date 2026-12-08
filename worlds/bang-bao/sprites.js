/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — sprites.js (Object Detailing Overhaul)
   - Slim 2:1 tropical island NPC extraSheet with warm-charcoal #3d322c outlines
   - High-detail 16-bit 3/4 isometric offscreen sprites for cruising watercraft:
     * cruisingLongtail (curved planked hull, shaded blue canopy, crew figure,
       vibrant Thai prow ribbons, Thai flag & pivoted longtail engine/shaft)
     * cruisingSpeedboat (sleek curved white hull, crimson trim, wrap-around
       tinted windshield with glint, helmsman & stern outboard motor)
   Rebuilt fresh on every buildSprites() call for SpriteAtlas.disposeWorld() safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.Worlds || !PixelCity.Worlds['bang-bao']) return;
  const world = PixelCity.Worlds['bang-bao'];

  const OUT_WARM  = '#3d322c';
  const OUT_COOL  = '#2d3b46';
  const WOOD_LIT  = '#c48a56';
  const WOOD_MID  = '#94562e';
  const WOOD_SH   = '#5c3218';
  const CANOPY_LT = '#5d9ad0';
  const CANOPY_MD = '#366ea3';
  const CANOPY_DK = '#21476b';
  const HULL_WHT  = '#f2f6f8';
  const HULL_SH   = '#bed0dc';
  const RED_TRIM  = '#c9483b';
  const GLASS_DK  = '#243a4f';
  const GLASS_LT  = '#a6dbf2';

  const NPC_DIRS = ['down', 'up', 'left', 'right'];
  const NPC_STEPS = [0, 1, 0, 2];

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

  function drawSlimIslandCharFrame(ctx, ox, oy, pal, dir, step, out) {
    const bob = step === 0 ? 0 : -1;
    const legL = step === 1 ? -1 : 0;
    const legR = step === 2 ? -1 : 0;
    const armL = step === 1 ? -1 : (step === 2 ? 1 : 0);
    const armR = -armL;

    const px = (x, y, w, h, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(ox + x, oy + y, w, h);
    };

    if (pal.pack && dir === 'up') {
      px(5, 11 + bob, 6, 5, out);
      px(6, 12 + bob, 4, 3, pal.pack);
    } else if (pal.pack && dir === 'left') {
      px(10, 11 + bob, 3, 5, out);
      px(11, 12 + bob, 1, 3, pal.pack);
    } else if (pal.pack && dir === 'right') {
      px(3, 11 + bob, 3, 5, out);
      px(4, 12 + bob, 1, 3, pal.pack);
    }

    px(6, 2 + bob, 4, 1, out);
    px(5, 3 + bob, 6, 6, out);
    px(6, 4 + bob, 4, 4, pal.skin);

    if (pal.hat) {
      px(3, 3 + bob, 10, 2, out);
      px(5, 2 + bob, 6, 2, pal.hat);
      px(4, 4 + bob, 8, 1, pal.hat);
    } else if (dir === 'up') {
      px(5, 3 + bob, 6, 5, pal.hair);
      px(6, 3 + bob, 4, 1, pal.hairHi || pal.hair);
    } else {
      px(5, 3 + bob, 6, 2, pal.hair);
      px(6, 3 + bob, 4, 1, pal.hairHi || pal.hair);
      if (dir === 'left') px(9, 4 + bob, 2, 4, pal.hair);
      if (dir === 'right') px(5, 4 + bob, 2, 4, pal.hair);
    }

    if (dir === 'down') {
      px(6, 6 + bob, 1, 1, out);
      px(9, 6 + bob, 1, 1, out);
    } else if (dir === 'left') {
      px(6, 6 + bob, 1, 1, out);
    } else if (dir === 'right') {
      px(9, 6 + bob, 1, 1, out);
    }

    px(4, 9 + bob, 8, 7, out);
    px(5, 10 + bob, 6, 5, pal.shirt);
    px(5, 10 + bob, 6, 2, pal.shirtHi || pal.shirt);
    px(5, 14 + bob, 6, 1, pal.shirtShade || pal.shirt);
    if (pal.accent) {
      px(7, 10 + bob, 2, 2, pal.accent);
    }

    px(3, 10 + bob + armL, 2, 5, out);
    px(3, 11 + bob + armL, 1, 3, pal.skin);
    px(11, 10 + bob + armR, 2, 5, out);
    px(12, 11 + bob + armR, 1, 3, pal.skin);

    px(5, 16 + legL, 3, 6, out);
    px(8, 16 + legR, 3, 6, out);
    px(6, 16 + legL, 2, 3, pal.pants);
    px(8, 16 + legR, 2, 3, pal.pants);
    px(6, 19 + legL, 2, 1, pal.shorts ? pal.skin : pal.pants);
    px(8, 19 + legR, 2, 1, pal.shorts ? pal.skin : pal.pants);
    px(6, 20 + legL, 2, 2, pal.boots);
    px(8, 20 + legR, 2, 2, pal.boots);
  }

  function buildBangBaoExtraSheet(atlas, extraSkins) {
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
          drawSlimIslandCharFrame(ctx, sx, sy, extraSkins[s], NPC_DIRS[d], NPC_STEPS[f], OUT_WARM);
        }
      }
    }
    atlas.extraSheet = canvas;
    atlas.extraSkinCount = extraSkins.length;
  }

  // 1. High-Detail Cruising 3/4 Isometric Thai Longtail Boat (right bay, moving WNW)
  function buildCruisingLongtail(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(124, 60);

    // Layered deep-teal water shadow beneath hull
    ctx.fillStyle = '#185e70';
    ctx.beginPath();
    ctx.moveTo(12, 36);
    ctx.quadraticCurveTo(44, 51, 90, 48);
    ctx.quadraticCurveTo(100, 42, 92, 35);
    ctx.quadraticCurveTo(48, 32, 12, 36);
    ctx.closePath();
    ctx.fill();

    // Pivoted longtail stainless steel propeller shaft extending aft-right
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(89, 32);
    ctx.lineTo(120, 47);
    ctx.stroke();
    ctx.strokeStyle = '#d4e2eb';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(89, 32);
    ctx.lineTo(119, 46);
    ctx.stroke();

    // High curved Thai bow prow on left with organic curve
    ctx.beginPath();
    ctx.moveTo(6, 9);
    ctx.quadraticCurveTo(10, 6, 13, 10);
    ctx.quadraticCurveTo(18, 24, 30, 32);
    ctx.lineTo(22, 36);
    ctx.quadraticCurveTo(12, 26, 6, 9);
    ctx.closePath();
    ctx.fillStyle = WOOD_LIT;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Vibrant Thai bow garland ribbons (red, gold, emerald, blue)
    ctx.fillStyle = '#e04238'; ctx.fillRect(9, 12, 4, 4);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(11, 16, 4, 4);
    ctx.fillStyle = '#48b878'; ctx.fillRect(10, 20, 4, 4);
    ctx.fillStyle = '#4288c9'; ctx.fillRect(13, 21, 3, 4);

    // Smoothly curved mahogany hull body
    ctx.beginPath();
    ctx.moveTo(16, 26);
    ctx.quadraticCurveTo(46, 38, 92, 37);
    ctx.quadraticCurveTo(98, 32, 94, 27);
    ctx.quadraticCurveTo(56, 24, 28, 25);
    ctx.closePath();
    ctx.fillStyle = WOOD_MID;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Curved lower shaded mahogany hull belly
    ctx.beginPath();
    ctx.moveTo(16, 26);
    ctx.quadraticCurveTo(46, 38, 92, 37);
    ctx.quadraticCurveTo(96, 42, 88, 45);
    ctx.quadraticCurveTo(48, 47, 22, 36);
    ctx.closePath();
    ctx.fillStyle = WOOD_SH;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Curved cream gunwale accent + red waterline stripe + plank seam
    ctx.strokeStyle = '#f2e8d5';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(18, 28);
    ctx.quadraticCurveTo(48, 39, 92, 38);
    ctx.stroke();

    ctx.strokeStyle = RED_TRIM;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(21, 33);
    ctx.quadraticCurveTo(48, 44, 90, 42);
    ctx.stroke();

    // Recessed dark interior deck & benches
    ctx.beginPath();
    ctx.moveTo(26, 26);
    ctx.quadraticCurveTo(52, 34, 88, 33);
    ctx.lineTo(90, 29);
    ctx.quadraticCurveTo(54, 26, 32, 25);
    ctx.closePath();
    ctx.fillStyle = '#472814';
    ctx.fill();

    // Tiny crew / helmsman silhouette at stern & passenger seated midship
    // Midship passenger
    ctx.fillStyle = '#e86848'; ctx.fillRect(48, 25, 4, 4);
    ctx.fillStyle = '#c48a5c'; ctx.fillRect(49, 22, 3, 3);
    // Helmsman at stern tiller
    ctx.fillStyle = '#2d3b46'; ctx.fillRect(78, 24, 5, 6);
    ctx.fillStyle = '#f0c446'; ctx.fillRect(79, 25, 3, 4);
    ctx.fillStyle = '#c48a5c'; ctx.fillRect(79, 21, 3, 3);
    ctx.fillStyle = '#e6c882'; ctx.fillRect(78, 20, 5, 2); // straw hat

    // Shaded 3D arched blue canopy on thin metal stanchions
    ctx.fillStyle = '#526270';
    ctx.fillRect(41, 21, 1, 12);
    ctx.fillRect(58, 22, 1, 12);
    ctx.fillRect(74, 21, 1, 12);

    // Canopy underside shadow & sunlit arched roof
    fillPoly(ctx, [[38, 21], [76, 22], [82, 18], [44, 17]], CANOPY_DK, OUT_COOL);
    fillPoly(ctx, [[37, 19], [76, 20], [82, 16], [44, 15]], CANOPY_LT, OUT_COOL);
    fillPoly(ctx, [[37, 19], [76, 20], [76, 23], [37, 22]], CANOPY_MD, OUT_COOL);
    fillPoly(ctx, [[76, 20], [82, 16], [82, 19], [76, 23]], CANOPY_DK, OUT_COOL);
    // Canopy highlight ribs
    ctx.fillStyle = '#8cc4f0';
    ctx.fillRect(46, 17, 24, 1);

    // Gray metal longtail engine block on stern pivot
    fillPoly(ctx, [[84, 27], [94, 28], [94, 34], [84, 33]], '#5a6b78', OUT_COOL);
    ctx.fillStyle = '#a2b4c2';
    ctx.fillRect(86, 28, 5, 2);

    // Crisp Thai flag fluttering on canopy mast
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(68, 7, 1, 10);
    ctx.fillStyle = '#c93b3b'; ctx.fillRect(69, 7, 8, 1);
    ctx.fillStyle = '#f5f7f9'; ctx.fillRect(69, 8, 8, 1);
    ctx.fillStyle = '#284c82'; ctx.fillRect(69, 9, 8, 2);
    ctx.fillStyle = '#f5f7f9'; ctx.fillRect(69, 11, 8, 1);
    ctx.fillStyle = '#c93b3b'; ctx.fillRect(69, 12, 8, 1);

    // Crisp bow spray foam highlight
    ctx.fillStyle = '#eefcfa';
    ctx.fillRect(14, 33, 14, 1);
    ctx.fillRect(28, 41, 22, 1);

    return canvas;
  }

  // 2. High-Detail Cruising White Tropical Speedboat (upper-right bay)
  function buildCruisingSpeedboat(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(62, 30);

    // Water shadow
    ctx.fillStyle = '#196278';
    ctx.beginPath();
    ctx.moveTo(6, 18);
    ctx.quadraticCurveTo(30, 26, 54, 20);
    ctx.quadraticCurveTo(36, 14, 16, 14);
    ctx.closePath();
    ctx.fill();

    // Sleek curved white fiberglass hull
    ctx.beginPath();
    ctx.moveTo(4, 14);
    ctx.quadraticCurveTo(22, 22, 52, 17);
    ctx.lineTo(50, 12);
    ctx.quadraticCurveTo(26, 10, 12, 11);
    ctx.closePath();
    ctx.fillStyle = HULL_WHT;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Shaded lower hull & crimson racing stripe
    ctx.beginPath();
    ctx.moveTo(6, 15);
    ctx.quadraticCurveTo(24, 23, 51, 18);
    ctx.lineTo(50, 20);
    ctx.quadraticCurveTo(24, 25, 8, 17);
    ctx.closePath();
    ctx.fillStyle = HULL_SH;
    ctx.fill();

    ctx.strokeStyle = RED_TRIM;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(9, 16);
    ctx.quadraticCurveTo(26, 22, 50, 18);
    ctx.stroke();

    // Curved cabin deck & wraparound tinted windshield
    fillPoly(ctx, [[18, 10], [34, 12], [41, 9], [26, 7]], '#ffffff', OUT_COOL);
    fillPoly(ctx, [[16, 11], [30, 14], [32, 16], [15, 13]], GLASS_DK, OUT_COOL);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(18, 12, 6, 1);
    ctx.fillRect(26, 13, 3, 1);

    // Tiny helmsman silhouette inside open rear cockpit
    ctx.fillStyle = '#2d3b46'; ctx.fillRect(35, 10, 4, 4);
    ctx.fillStyle = '#c48a5c'; ctx.fillRect(36, 8, 2, 2);

    // Sleek white stern radar arch & dark outboard motor
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(42, 14); ctx.lineTo(39, 8); ctx.lineTo(44, 8);
    ctx.stroke();
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(50, 12, 5, 6);
    ctx.fillStyle = '#c8d6e0';
    ctx.fillRect(51, 13, 3, 2);

    // Crisp bow spray glint
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(6, 17, 12, 1);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    if (cfg && Array.isArray(cfg.extraSkins) && cfg.extraSkins.length > 0) {
      buildBangBaoExtraSheet(atlas, cfg.extraSkins);
    }

    atlas.worldSprites.cruisingLongtail  = buildCruisingLongtail(atlas);
    atlas.worldSprites.cruisingSpeedboat = buildCruisingSpeedboat(atlas);
  };
})(window);
