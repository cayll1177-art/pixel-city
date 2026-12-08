/* ==========================================================================
   World Pack: Busan — sprites.js (3D-Level High-Detailing Overhaul)
   - Slim 2:1 summer Busan NPC extraSheet with soft charcoal #4A423D outlines
   - 3D-detailed Container Ship (corrugated 2-tier containers, radar mast,
     bow anchor, shaded stern bridge tower)
   - 3D Moored Trawlers, Fishing Boats, Luxury Yacht & Harbor Tugboat
     (life-rings, roof overhangs, window glints, rigging, deck crates)
   - 3D-winged Propeller Airplane (wing thickness, engine cowling, cockpit glint)
   Rebuilt fresh on every buildSprites() call for disposeWorld() safety.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds.busan;

  const SLATE_OUT = '#2e3b46';
  const HULL_LIT  = '#e8eef2';
  const HULL_MID  = '#cfd9e0';
  const HULL_SH   = '#b0c0cb';
  const NAVY      = '#35536e';
  const RUST      = '#b84b3e';
  const GLASS_DK  = '#283f54';
  const GLASS_LT  = '#9ad0eb';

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

  function drawSlimBusanCharFrame(ctx, ox, oy, pal, dir, step, out) {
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
      px(4, 3 + bob, 8, 2, out);
      px(5, 2 + bob, 6, 2, pal.hat);
      px(4, 4 + bob, 8, 1, pal.hat);
    } else if (dir === 'up') {
      px(5, 3 + bob, 6, 5, pal.hair);
      px(6, 3 + bob, 4, 1, pal.hairHi);
    } else {
      px(5, 3 + bob, 6, 2, pal.hair);
      px(6, 3 + bob, 4, 1, pal.hairHi);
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
    px(5, 10 + bob, 6, 2, pal.shirtHi);
    px(5, 14 + bob, 6, 1, pal.shirtShade);
    if (pal.accent) {
      px(7, 10 + bob, 2, 2, pal.accent);
    }

    px(3, 10 + bob + armL, 2, 5, out);
    px(3, 11 + bob + armL, 1, 3, pal.skin);
    px(11, 10 + bob + armR, 2, 5, out);
    px(12, 11 + bob + armR, 1, 3, pal.skin);

    px(5, 16 + legL, 3, 6, out);
    px(8, 16 + legR, 3, 6, out);
    px(6, 16 + legL, 2, 4, pal.pants);
    px(8, 16 + legR, 2, 4, pal.pants);
    px(6, 20 + legL, 2, 2, pal.boots);
    px(8, 20 + legR, 2, 2, pal.boots);
  }

  function buildBusanExtraSheet(atlas, extraSkins) {
    if (atlas.extraSheet && atlas.extraSheet.width > 0) {
      atlas.extraSheet.width = 0;
      atlas.extraSheet.height = 0;
    }
    const { canvas, ctx } = atlas.createOffscreen(256, extraSkins.length * 24);
    const softOut = '#4a423d';
    for (let s = 0; s < extraSkins.length; s++) {
      const sy = s * 24;
      for (let d = 0; d < NPC_DIRS.length; d++) {
        for (let f = 0; f < 4; f++) {
          const sx = (d * 4 + f) * 16;
          drawSlimBusanCharFrame(ctx, sx, sy, extraSkins[s], NPC_DIRS[d], NPC_STEPS[f], softOut);
        }
      }
    }
    atlas.extraSheet = canvas;
    atlas.extraSkinCount = extraSkins.length;
  }

  // 1. Small 3/4 Harbor Dinghy moored at upper-left pier (715, 512)
  function buildUpperDinghy(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(44, 28);
    fillPoly(ctx, [[5, 17], [28, 25], [39, 20], [16, 13]], '#26617d', null);
    fillPoly(ctx, [[4, 11], [26, 20], [38, 15], [34, 10], [14, 5]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[5, 13], [26, 21], [37, 16], [37, 14], [26, 18], [5, 11]], HULL_SH, null);
    fillPoly(ctx, [[5, 12], [26, 19], [37, 15], [36, 14], [26, 17], [6, 10]], NAVY, null);
    fillPoly(ctx, [[10, 9], [26, 15], [33, 12], [17, 7]], '#8c694a', SLATE_OUT);
    ctx.fillStyle = '#c4986c';
    ctx.fillRect(15, 9, 6, 2);
    ctx.fillRect(22, 11, 6, 2);
    return canvas;
  }

  // 2. 3D-Detailed 3/4 Busan Coastal Fishing Boat (roof overhang, life-ring, crates, rigging)
  function buildIsoFishingBoat(atlas, accentCol, trimCol, angleDir) {
    const { canvas, ctx } = atlas.createOffscreen(76, 50);
    ctx.save();
    if (angleDir < 0) {
      ctx.translate(76, 0);
      ctx.scale(-1, 1);
    }

    // Soft water reflection shadow
    fillPoly(ctx, [[6, 33], [45, 45], [69, 36], [28, 25]], '#225975', null);
    // 3/4 hull
    fillPoly(ctx, [[8, 23], [45, 35], [67, 29], [63, 22], [24, 15]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[8, 26], [45, 38], [66, 31], [67, 28], [45, 35], [8, 23]], HULL_SH, SLATE_OUT);
    fillPoly(ctx, [[9, 25], [45, 36], [65, 30], [65, 28], [45, 34], [9, 23]], accentCol, null);
    fillPoly(ctx, [[10, 28], [45, 39], [63, 33], [64, 31], [45, 37], [10, 26]], NAVY, null);
    // Wooden working deck
    fillPoly(ctx, [[13, 22], [45, 32], [60, 27], [26, 17]], '#c7b59b', SLATE_OUT);

    // 3/4 Wheelhouse Cabin with shaded roof overhang
    fillPoly(ctx, [[18, 14], [37, 20], [37, 29], [18, 23]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[37, 20], [47, 17], [47, 26], [37, 29]], HULL_SH, SLATE_OUT);
    // Roof cast shadow under eaves
    fillPoly(ctx, [[18, 15], [37, 21], [47, 18], [47, 17], [37, 20], [18, 14]], '#8fa0ad', null);
    fillPoly(ctx, [[16, 13], [37, 19], [49, 16], [28, 10]], '#f5f8fa', SLATE_OUT);
    fillPoly(ctx, [[16, 13], [37, 19], [49, 16], [48, 15], [37, 17], [17, 12]], trimCol, null);

    // Wraparound windows with specular cyan glints
    fillPoly(ctx, [[21, 17], [35, 21], [35, 24], [21, 20]], GLASS_DK, null);
    fillPoly(ctx, [[39, 20], [45, 18], [45, 22], [39, 24]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(23, 18, 3, 1);
    ctx.fillRect(30, 20, 3, 1);
    ctx.fillRect(40, 20, 2, 1);

    // Red-and-white life-ring on cabin side
    ctx.fillStyle = RUST;
    ctx.fillRect(26, 23, 4, 4);
    ctx.fillStyle = HULL_LIT;
    ctx.fillRect(27, 24, 2, 2);

    // Mast, radar antenna & taut rigging
    ctx.strokeStyle = SLATE_OUT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(29, 13); ctx.lineTo(29, 2);
    ctx.moveTo(23, 6);  ctx.lineTo(35, 6);
    ctx.moveTo(29, 3);  ctx.lineTo(60, 25);
    ctx.moveTo(29, 8);  ctx.lineTo(14, 20);
    ctx.stroke();

    // Foredeck blue & orange fish crates
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(47, 25, 6, 4);
    ctx.fillStyle = '#4e8cb8';
    ctx.fillRect(48, 26, 4, 2);
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(53, 24, 5, 4);
    ctx.fillStyle = '#e07a42';
    ctx.fillRect(54, 25, 3, 2);

    // Rubber fenders
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(20, 28, 2, 3);
    ctx.fillRect(33, 32, 2, 3);
    ctx.fillRect(47, 34, 2, 3);

    ctx.restore();
    return canvas;
  }

  // 3. Hero 3D Isometric Deep-Sea Trawler moored at lower pier (885, 558)
  function buildLowerTrawler(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(104, 84);

    fillPoly(ctx, [[8, 58], [56, 76], [94, 60], [46, 45]], '#205570', null);
    fillPoly(ctx, [[10, 45], [53, 63], [92, 47], [86, 37], [40, 29]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[10, 45], [53, 63], [53, 71], [12, 54]], HULL_MID, SLATE_OUT);
    fillPoly(ctx, [[53, 63], [92, 47], [89, 56], [53, 71]], HULL_SH, SLATE_OUT);
    fillPoly(ctx, [[11, 49], [53, 66], [91, 50], [90, 53], [53, 69], [12, 52]], NAVY, null);
    fillPoly(ctx, [[12, 52], [53, 69], [89, 54], [88, 57], [53, 72], [13, 55]], RUST, null);
    fillPoly(ctx, [[18, 44], [53, 58], [84, 45], [46, 33]], '#b8a892', SLATE_OUT);

    // Two-tier 3D white wheelhouse + rooftop radar dome
    fillPoly(ctx, [[36, 25], [61, 35], [61, 50], [36, 40]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[61, 35], [78, 28], [78, 43], [61, 50]], HULL_SH, SLATE_OUT);
    fillPoly(ctx, [[34, 24], [61, 34], [80, 26], [53, 17]], '#f5f8fa', SLATE_OUT);
    fillPoly(ctx, [[34, 25], [61, 35], [80, 27], [80, 25], [61, 33], [34, 23]], NAVY, null);

    // Bridge windows with specular glints
    fillPoly(ctx, [[40, 29], [58, 36], [58, 40], [40, 33]], GLASS_DK, null);
    fillPoly(ctx, [[63, 35], [76, 30], [76, 34], [63, 39]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(42, 31, 4, 1);
    ctx.fillRect(51, 34, 4, 1);
    ctx.fillRect(65, 34, 4, 1);

    // Two life-rings
    ctx.fillStyle = RUST;
    ctx.fillRect(48, 40, 4, 4);
    ctx.fillRect(68, 39, 4, 4);
    ctx.fillStyle = HULL_LIT;
    ctx.fillRect(49, 41, 2, 2);
    ctx.fillRect(69, 40, 2, 2);

    // Funnel behind bridge
    fillPoly(ctx, [[65, 14], [74, 17], [74, 28], [65, 25]], RUST, SLATE_OUT);
    fillPoly(ctx, [[65, 14], [74, 17], [74, 20], [65, 17]], NAVY, null);

    // Twin radar mast, crossbars & rigging
    ctx.strokeStyle = SLATE_OUT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(51, 23); ctx.lineTo(51, 4);
    ctx.moveTo(43, 9);  ctx.lineTo(59, 9);
    ctx.moveTo(45, 14); ctx.lineTo(57, 14);
    ctx.moveTo(51, 6);  ctx.lineTo(16, 45);
    ctx.moveTo(51, 6);  ctx.lineTo(86, 39);
    ctx.moveTo(51, 14); ctx.lineTo(28, 47);
    ctx.stroke();

    // Foredeck winch & stacked seafood crates
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(24, 41, 8, 5);
    ctx.fillStyle = '#4e8cb8';
    ctx.fillRect(25, 42, 6, 3);
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(34, 45, 7, 5);
    ctx.fillStyle = '#e07a42';
    ctx.fillRect(35, 46, 5, 3);

    // Rubber fenders
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(22, 52, 3, 5);
    ctx.fillRect(36, 58, 3, 5);
    ctx.fillRect(65, 60, 3, 5);
    ctx.fillRect(80, 54, 3, 5);

    return canvas;
  }

  // 4. 3D-Detailed Container Ship (2-tier corrugated containers, radar mast, bow anchor)
  function buildContainerShip(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(98, 50);

    // Water shadow
    fillPoly(ctx, [[6, 31], [68, 45], [93, 36], [28, 23]], '#215570', null);

    // 3/4 navy-and-rust hull
    fillPoly(ctx, [[8, 22], [68, 36], [92, 29], [87, 24], [24, 14]], NAVY, SLATE_OUT);
    fillPoly(ctx, [[9, 26], [68, 40], [90, 33], [92, 29], [68, 36], [8, 22]], RUST, SLATE_OUT);
    fillPoly(ctx, [[10, 22], [68, 35], [90, 28], [87, 26], [68, 33], [12, 20]], HULL_LIT, null);

    // Bow anchor hawsepipe detail
    ctx.fillStyle = '#d8e3eb';
    ctx.fillRect(82, 28, 2, 3);
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(81, 30, 4, 2);

    // Detailed white stern bridge tower + radar mast
    fillPoly(ctx, [[11, 8], [24, 11], [24, 24], [11, 21]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[24, 11], [31, 9], [31, 22], [24, 24]], HULL_SH, SLATE_OUT);
    fillPoly(ctx, [[11, 8], [24, 11], [31, 9], [18, 6]], '#f7fafc', SLATE_OUT);
    // Bridge window strips (2 decks)
    ctx.fillStyle = GLASS_DK;
    ctx.fillRect(14, 11, 9, 2);
    ctx.fillRect(14, 15, 9, 2);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(15, 11, 3, 1);
    // Funnel & radar mast
    ctx.fillStyle = RUST;
    ctx.fillRect(16, 3, 5, 5);
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(16, 3, 5, 1);
    ctx.strokeStyle = SLATE_OUT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 8); ctx.lineTo(22, 1);
    ctx.moveTo(19, 3); ctx.lineTo(25, 3);
    ctx.stroke();

    // 2 stacked tiers of individual 3D shaded shipping containers with vertical corrugation lines
    const botCols = ['#b84b3e', '#3a7d66', '#d68c3a', '#35536e', '#c95644'];
    const topCols = ['#e3b84c', '#c95644', '#4a98a3', '#e07a42', '#35536e'];
    const litCols = ['#f5d87a', '#e68070', '#7cc4cc', '#f0a272', '#5b82a6'];
    const shdCols = ['#8a3228', '#275948', '#9e6223', '#22384d', '#943a2c'];

    for (let i = 0; i < 5; i++) {
      const bx = 30 + i * 10;
      const by = 18 + i * 2.4;
      // Bottom tier container
      fillPoly(ctx, [[bx, by], [bx + 9, by + 2], [bx + 9, by + 7], [bx, by + 5]], botCols[i], SLATE_OUT);
      // Corrugation ribs on bottom tier
      ctx.fillStyle = shdCols[i];
      ctx.fillRect(bx + 3, by + 2, 1, 4);
      ctx.fillRect(bx + 6, by + 3, 1, 4);

      // Top tier container
      fillPoly(ctx, [[bx, by - 5], [bx + 9, by - 3], [bx + 9, by + 2], [bx, by]], topCols[i], SLATE_OUT);
      // Sunlit 3D roof of top container
      fillPoly(ctx, [[bx, by - 5], [bx + 9, by - 3], [bx + 12, by - 5], [bx + 3, by - 7]], litCols[i], SLATE_OUT);
      // Vertical corrugation lines
      ctx.fillStyle = SLATE_OUT;
      ctx.globalAlpha = 0.25;
      ctx.fillRect(bx + 3, by - 3, 1, 4);
      ctx.fillRect(bx + 6, by - 2, 1, 4);
      ctx.globalAlpha = 1;
    }

    return canvas;
  }

  // 5. 3D-Detailed Sleek Luxury Yacht (420, 295)
  function buildLuxuryYacht(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(56, 30);
    fillPoly(ctx, [[5, 18], [35, 25], [51, 18], [22, 13]], '#266685', null);
    fillPoly(ctx, [[4, 16], [33, 23], [51, 15], [46, 10], [18, 9]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[5, 17], [33, 24], [50, 17], [51, 15], [33, 21], [5, 15]], HULL_SH, null);
    fillPoly(ctx, [[8, 17], [33, 23], [49, 16], [49, 15], [33, 21], [9, 16]], NAVY, null);
    // Aft open teak cockpit
    fillPoly(ctx, [[36, 13], [45, 11], [48, 13], [39, 16]], '#c49d6e', SLATE_OUT);
    // Sleek 3/4 flybridge cabin
    fillPoly(ctx, [[15, 9], [34, 14], [43, 10], [27, 6]], '#ffffff', SLATE_OUT);
    fillPoly(ctx, [[15, 9], [34, 14], [34, 17], [15, 12]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[17, 10], [32, 14], [32, 16], [17, 12]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(19, 11, 5, 1);
    ctx.fillRect(26, 13, 4, 1);
    return canvas;
  }

  // 6. 3D-Detailed Harbor Tugboat (975, 485)
  function buildHarborTug(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(56, 36);
    fillPoly(ctx, [[6, 21], [33, 31], [50, 23], [24, 15]], '#205570', null);
    fillPoly(ctx, [[6, 18], [31, 27], [49, 20], [44, 14], [18, 11]], RUST, SLATE_OUT);
    fillPoly(ctx, [[7, 21], [31, 30], [48, 23], [49, 20], [31, 27], [6, 18]], NAVY, SLATE_OUT);
    fillPoly(ctx, [[8, 18], [31, 26], [47, 19], [45, 18], [31, 24], [10, 17]], HULL_LIT, null);
    // 3/4 White Wheelhouse with roof overhang & life-ring
    fillPoly(ctx, [[14, 10], [29, 15], [29, 22], [14, 17]], HULL_LIT, SLATE_OUT);
    fillPoly(ctx, [[29, 15], [38, 12], [38, 19], [29, 22]], HULL_SH, SLATE_OUT);
    fillPoly(ctx, [[13, 9], [29, 14], [39, 11], [23, 6]], '#ffffff', SLATE_OUT);
    fillPoly(ctx, [[16, 12], [27, 16], [27, 18], [16, 14]], GLASS_DK, null);
    fillPoly(ctx, [[30, 15], [36, 13], [36, 16], [30, 18]], GLASS_DK, null);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(18, 13, 3, 1);
    ctx.fillRect(31, 14, 2, 1);
    // Funnel & mast antenna
    fillPoly(ctx, [[31, 4], [38, 6], [38, 13], [31, 11]], RUST, SLATE_OUT);
    fillPoly(ctx, [[31, 4], [38, 6], [38, 8], [31, 6]], NAVY, null);
    ctx.strokeStyle = SLATE_OUT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(24, 9); ctx.lineTo(24, 2);
    ctx.stroke();
    // Rubber bumper tires
    ctx.fillStyle = SLATE_OUT;
    ctx.fillRect(14, 22, 3, 3);
    ctx.fillRect(23, 25, 3, 3);
    ctx.fillRect(38, 23, 3, 3);
    return canvas;
  }

  // 7. 3D-Winged High-Wing Propeller Airplane (3D wing thickness, engine cowling, cockpit glint)
  function buildPropPlane(atlas) {
    const { canvas, ctx } = atlas.createOffscreen(70, 36);
    const out = '#3e4c59';

    // Far swept wing with 3D leading-edge thickness
    fillPoly(ctx, [[21, 11], [43, 4], [51, 7], [29, 14]], '#e6e1d6', out);
    fillPoly(ctx, [[21, 12], [43, 5], [43, 6], [21, 13]], '#b8c4ce', null);

    // Tall tail fin & horizontal stabilizer
    fillPoly(ctx, [[52, 6], [63, 4], [65, 18], [53, 19]], '#f4f2ec', out);
    fillPoly(ctx, [[54, 7], [62, 6], [63, 13], [55, 14]], '#d66a4a', null);

    // Thickened warm-white fuselage with belly shading
    fillPoly(ctx, [[7, 16], [16, 12], [61, 14], [63, 20], [51, 24], [11, 24], [5, 20]], '#f4f2ec', out);
    // Metallic nose engine cowling
    fillPoly(ctx, [[4, 17], [11, 15], [11, 22], [4, 20]], '#c8d2dc', out);
    ctx.fillStyle = '#8fa0ad';
    ctx.fillRect(6, 19, 4, 2);
    // Belly shading (#B5C2CC)
    fillPoly(ctx, [[10, 21], [51, 22], [60, 20], [51, 24], [11, 24]], '#b5c2cc', null);
    // Coral racing stripe (#D66A4A)
    fillPoly(ctx, [[11, 17], [58, 17], [57, 20], [11, 20]], '#d66a4a', null);

    // Cockpit cabin windows with specular reflection
    fillPoly(ctx, [[17, 13], [31, 13], [33, 17], [16, 17]], '#35536e', null);
    ctx.fillStyle = '#b4e0f2';
    ctx.fillRect(18, 14, 5, 2);
    ctx.fillRect(25, 14, 4, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(19, 14, 2, 1);

    // Near angled high wing with 3D shaded underside thickness + sturdy V-struts
    fillPoly(ctx, [[13, 11], [41, 8], [46, 12], [18, 16]], '#b5c2cc', out);
    fillPoly(ctx, [[13, 9], [41, 6], [46, 10], [18, 14]], '#f4f2ec', out);
    fillPoly(ctx, [[15, 10], [41, 7], [42, 9], [16, 12]], '#d66a4a', null);
    ctx.strokeStyle = out;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(23, 14); ctx.lineTo(20, 23);
    ctx.moveTo(32, 13); ctx.lineTo(28, 23);
    ctx.moveTo(17, 24); ctx.lineTo(15, 30);
    ctx.moveTo(26, 24); ctx.lineTo(26, 30);
    ctx.stroke();

    // Landing gear wheels
    ctx.fillStyle = out;
    ctx.fillRect(13, 28, 5, 5);
    ctx.fillRect(24, 28, 5, 5);
    ctx.fillStyle = '#9aa8b3';
    ctx.fillRect(14, 29, 3, 3);
    ctx.fillRect(25, 29, 3, 3);

    return canvas;
  }

  world.buildSprites = function (atlas, cfg) {
    if (cfg && Array.isArray(cfg.extraSkins) && cfg.extraSkins.length > 0) {
      buildBusanExtraSheet(atlas, cfg.extraSkins);
    }

    atlas.worldSprites.boatUpperLeft  = buildUpperDinghy(atlas);
    atlas.worldSprites.boatUpperMid   = buildIsoFishingBoat(atlas, RUST, NAVY, -1);
    atlas.worldSprites.boatUpperRight = buildIsoFishingBoat(atlas, NAVY, RUST, -1);
    atlas.worldSprites.trawlerLower   = buildLowerTrawler(atlas);
    atlas.worldSprites.boatLowerSmall = buildIsoFishingBoat(atlas, NAVY, '#4a7ec4', 1);
    atlas.worldSprites.containerShip  = buildContainerShip(atlas);
    atlas.worldSprites.luxuryYacht    = buildLuxuryYacht(atlas);
    atlas.worldSprites.harborTug      = buildHarborTug(atlas);
    atlas.worldSprites.propPlane      = buildPropPlane(atlas);
  };
})(window);
