/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — backdrop-pass3.js (Object Detailing Overhaul)
   Pass 3: Grounded 3/4 Isometric Beach Furniture, West Pier Lanterns, Village
           Pier Props, and Sculpted 16-bit Moored Boats with Plank Seams,
           Curved Hulls, Tiered Cabins, Water Reflections & Foamy Waterlines.
   Registers the full 3-pass SceneComposer backdrop for 'bang-bao'.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  const OUT_WARM  = '#3d322c';
  const OUT_COOL  = '#2d3b46';
  const WOOD_LIT  = '#c48a56';
  const WOOD_MID  = '#9c633b';
  const WOOD_SH   = '#6b4024';
  const WOOD_DK   = '#4a2c18';
  const HULL_WHT  = '#f2f5f7';
  const HULL_MID  = '#d4dfe6';
  const HULL_SH   = '#b0c3cf';
  const RED_TRIM  = '#c24438';
  const NAVY_TRIM = '#2d4d73';
  const GLASS_DK  = '#22384d';
  const GLASS_LT  = '#9ed6ed';
  const ROPE_COL  = '#b89c72';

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

  function drawLine(ctx, x0, y0, x1, y1, col, width) {
    ctx.strokeStyle = col;
    ctx.lineWidth = width || 1;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  // --------------------------------------------------------------------------
  // 1. Subtle Warm Wood Piling Reflections in Clear Turquoise Lagoon
  // --------------------------------------------------------------------------
  function drawPilingReflections(ctx) {
    ctx.save();
    const westXs = [212, 246, 282, 318, 354, 390, 428, 466, 504, 542, 578];
    for (let i = 0; i < westXs.length; i++) {
      const px = westXs[i];
      ctx.fillStyle = '#3d5e58';
      ctx.globalAlpha = 0.24;
      ctx.fillRect(px - 2, 358, 5, 16);
      ctx.fillStyle = '#75563b';
      ctx.globalAlpha = 0.22;
      ctx.fillRect(px - 1, 360, 3, 4);
      ctx.fillRect(px, 366, 3, 4);
      ctx.fillRect(px - 1, 372, 3, 3);
      ctx.fillStyle = '#d4f5f2';
      ctx.globalAlpha = 0.45;
      ctx.fillRect(px - 4, 357, 9, 1);
    }

    const mainPilings = [
      [660, 468], [692, 488], [724, 508], [760, 526], [798, 548],
      [940, 588], [978, 610], [1022, 636], [1068, 662], [1110, 686]
    ];
    for (let i = 0; i < mainPilings.length; i++) {
      const px = mainPilings[i][0];
      const py = mainPilings[i][1];
      ctx.fillStyle = '#5c422c';
      ctx.globalAlpha = 0.24;
      ctx.fillRect(px - 2, py, 5, 14);
      ctx.fillStyle = '#d4f5f2';
      ctx.globalAlpha = 0.42;
      ctx.fillRect(px - 5, py, 11, 1);
    }
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 2. Grounded 3/4 Isometric Left Beach Furniture (Hammock & Cozy Sunbeds)
  // --------------------------------------------------------------------------
  function drawBeachFurniture(ctx) {
    // A. Natural Curving Woven Beige Hammock strung between two palms (x: 24..102, y: 382..404)
    ctx.save();
    ctx.fillStyle = '#b59868';
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.ellipse(63, 408, 34, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Suspension ropes & wooden spreader bars
    drawLine(ctx, 22, 381, 32, 387, OUT_WARM, 1.5);
    drawLine(ctx, 22, 382, 30, 391, ROPE_COL, 1.2);
    drawLine(ctx, 102, 380, 93, 386, OUT_WARM, 1.5);
    drawLine(ctx, 102, 381, 95, 390, ROPE_COL, 1.2);

    // Woven beige hammock drape
    ctx.beginPath();
    ctx.moveTo(30, 387);
    ctx.quadraticCurveTo(63, 405, 95, 386);
    ctx.quadraticCurveTo(93, 394, 88, 397);
    ctx.quadraticCurveTo(63, 408, 36, 397);
    ctx.quadraticCurveTo(31, 393, 30, 387);
    ctx.closePath();
    ctx.fillStyle = '#d9bc91';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Sunlit inner cloth crescent & shaded underside fold
    ctx.beginPath();
    ctx.moveTo(32, 388);
    ctx.quadraticCurveTo(63, 401, 93, 387);
    ctx.quadraticCurveTo(63, 396, 32, 388);
    ctx.closePath();
    ctx.fillStyle = '#eed8b4';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(35, 395);
    ctx.quadraticCurveTo(63, 406, 90, 394);
    ctx.quadraticCurveTo(63, 402, 35, 395);
    ctx.closePath();
    ctx.fillStyle = '#b38959';
    ctx.fill();

    // Subtle woven textile stripe bands
    ctx.fillStyle = '#c46445';
    ctx.fillRect(46, 395, 4, 4);
    ctx.fillRect(75, 394, 4, 4);
    ctx.fillStyle = '#4e8ca6';
    ctx.fillRect(59, 397, 7, 4);
    ctx.restore();

    // B. Two Grounded 3/4 Isometric Wooden Sunbeds (x: 110..168, y: 365..408)
    // Upper sunbed: sky-blue cushion (#5b9cc4)
    drawIsometricSunbed(ctx, 132, 366, '#5b9cc4', '#86bee0', '#e8f4fa');
    // Lower sunbed: warm orange-striped cushion (#e38b4f)
    drawIsometricSunbed(ctx, 110, 385, '#e38b4f', '#f5b884', '#fae8cf');

    // C. Coastal Details: sitting sunbather on beach towel, folded towel & driftwood
    fillPoly(ctx, [[226, 323], [244, 322], [248, 327], [229, 328]], '#4c88b8', OUT_WARM);
    ctx.fillStyle = '#d49a6a';
    ctx.fillRect(235, 316, 4, 4);
    ctx.fillStyle = '#c9483b';
    ctx.fillRect(234, 320, 6, 4);
    ctx.fillStyle = '#3d322c';
    ctx.fillRect(235, 315, 4, 2);

    fillPoly(ctx, [[172, 356], [186, 353], [190, 358], [176, 361]], '#e06c53', OUT_WARM);
    ctx.fillStyle = '#f5ebd8';
    ctx.fillRect(177, 355, 6, 2);
    fillPoly(ctx, [[192, 376], [206, 373], [207, 376], [193, 379]], '#8f6d4a', OUT_WARM);
  }

  function drawIsometricSunbed(ctx, x, y, cushionCol, cushionHi, stripeCol) {
    // Soft warm-tan sand shadow directly beneath the entire sunbed frame
    ctx.save();
    ctx.fillStyle = '#b59868';
    ctx.globalAlpha = 0.65;
    fillPoly(
      ctx,
      [[x + 2, y + 12], [x + 26, y + 21], [x + 39, y + 15], [x + 15, y + 6]],
      '#b59868',
      null
    );
    ctx.restore();

    // Short sturdy wooden corner legs seated firmly in sand shadow
    ctx.fillStyle = WOOD_DK;
    ctx.fillRect(x + 4, y + 10, 3, 4);
    ctx.fillRect(x + 14, y + 14, 3, 4);
    ctx.fillRect(x + 25, y + 17, 3, 4);
    ctx.fillRect(x + 34, y + 13, 3, 4);

    // Solid wooden slatted side rail (3D thickness facing viewer)
    fillPoly(
      ctx,
      [[x + 3, y + 8], [x + 26, y + 17], [x + 26, y + 20], [x + 3, y + 11]],
      WOOD_SH,
      OUT_WARM
    );
    fillPoly(
      ctx,
      [[x + 26, y + 17], [x + 37, y + 12], [x + 37, y + 15], [x + 26, y + 20]],
      WOOD_DK,
      OUT_WARM
    );

    // Flat wooden slatted bed base
    fillPoly(
      ctx,
      [[x + 9, y + 8], [x + 26, y + 15], [x + 37, y + 10], [x + 20, y + 3]],
      WOOD_MID,
      OUT_WARM
    );

    // Reclined angled wooden backrest on upper-left
    fillPoly(
      ctx,
      [[x, y + 4], [x + 9, y + 8], [x + 19, y + 3], [x + 10, y - 1]],
      WOOD_LIT,
      OUT_WARM
    );

    // Plush padded mattress cushion covering backrest + bed
    fillPoly(
      ctx,
      [[x + 1, y + 3], [x + 10, y + 7], [x + 18, y + 3], [x + 10, y]],
      cushionCol,
      OUT_WARM
    );
    fillPoly(
      ctx,
      [[x + 10, y + 7], [x + 26, y + 14], [x + 35, y + 10], [x + 19, y + 3]],
      cushionCol,
      OUT_WARM
    );

    // Sunlit top highlight & decorative cushion stripes / pillow
    fillPoly(
      ctx,
      [[x + 3, y + 2], [x + 9, y + 5], [x + 14, y + 2], [x + 9, y]],
      stripeCol,
      null
    );
    ctx.fillStyle = cushionHi;
    ctx.fillRect(x + 14, y + 6, 8, 2);
    ctx.fillStyle = stripeCol;
    ctx.fillRect(x + 22, y + 9, 7, 2);
  }

  // --------------------------------------------------------------------------
  // 3. West Pier Light Posts & Details (x: 266, 374, 492, y: 304..342)
  // --------------------------------------------------------------------------
  function drawWestPierLanterns(ctx) {
    const postXs = [266, 374, 492];
    for (let i = 0; i < postXs.length; i++) {
      const px = postXs[i];
      const baseY = 342;
      const topY = 304;

      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(px - 2, topY, 6, baseY - topY);
      ctx.fillStyle = WOOD_SH;
      ctx.fillRect(px - 1, topY + 1, 4, baseY - topY - 2);
      ctx.fillStyle = WOOD_LIT;
      ctx.fillRect(px - 1, topY + 1, 1, baseY - topY - 2);

      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(px - 2, topY + 2, 12, 3);
      ctx.fillStyle = WOOD_MID;
      ctx.fillRect(px - 1, topY + 3, 10, 1);

      const lx = px + 7;
      const ly = topY + 6;
      ctx.fillStyle = '#ffe999';
      ctx.globalAlpha = 0.25;
      ctx.fillRect(lx - 4, ly - 1, 10, 10);
      ctx.globalAlpha = 1;

      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(lx - 2, ly - 1, 6, 2);
      ctx.fillRect(lx - 2, ly + 1, 6, 6);
      ctx.fillStyle = '#f5d273';
      ctx.fillRect(lx - 1, ly + 1, 4, 5);
      ctx.fillStyle = '#fff7d1';
      ctx.fillRect(lx, ly + 2, 2, 3);
      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(lx - 1, ly + 6, 4, 1);
    }

    const bollardXs = [232, 315, 424, 474, 520];
    for (let i = 0; i < bollardXs.length; i++) {
      const bx = bollardXs[i];
      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(bx - 2, 343, 5, 5);
      ctx.fillStyle = WOOD_LIT;
      ctx.fillRect(bx - 1, 344, 3, 2);
    }
    ctx.fillStyle = OUT_WARM;
    ctx.fillRect(395, 342, 7, 4);
    ctx.fillStyle = ROPE_COL;
    ctx.fillRect(396, 343, 5, 2);
  }

  // --------------------------------------------------------------------------
  // 4. Main Pier Street / Village Props (Crates, Buoys, Market Racks, Dive Gear)
  // --------------------------------------------------------------------------
  function drawVillagePierProps(ctx) {
    // A. Market stalls & colorful beachwear racks
    ctx.fillStyle = OUT_WARM;
    ctx.fillRect(752, 384, 32, 2);
    const rackCols1 = ['#e05a47', '#f0c446', '#46a8b8', '#f2f0e6', '#56a662'];
    for (let i = 0; i < rackCols1.length; i++) {
      const rx = 754 + i * 6;
      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(rx, 386, 5, 11);
      ctx.fillStyle = rackCols1[i];
      ctx.fillRect(rx + 1, 387, 3, 9);
    }

    fillPoly(ctx, [[806, 418], [834, 426], [834, 434], [806, 426]], WOOD_SH, OUT_WARM);
    fillPoly(ctx, [[804, 415], [836, 423], [832, 427], [802, 419]], WOOD_LIT, OUT_WARM);
    ctx.fillStyle = '#e8b838'; ctx.fillRect(809, 414, 4, 3);
    ctx.fillStyle = '#d95240'; ctx.fillRect(816, 416, 4, 3);
    ctx.fillStyle = '#5eb058'; ctx.fillRect(823, 418, 5, 3);

    // B. Hanging Life-Rings & Colorful Buoys
    drawLifeRing(ctx, 896, 444);
    drawLifeRing(ctx, 658, 456);
    drawBuoy(ctx, 854, 440, '#468cc4', '#8cc2eb');
    drawBuoy(ctx, 862, 444, '#e6b83c', '#fae08a');
    drawBuoy(ctx, 870, 442, '#d95642', '#f2907e');

    // C. Wooden Cargo Crates stacked cleanly on open main pier walkway (x: 866..896, y: 502..522)
    drawCrate(ctx, 866, 503, 15, 13);
    drawCrate(ctx, 880, 509, 13, 11);

    // D. Wooden boarding ladder on pier side (x: 798..814, y: 506..548)
    drawLine(ctx, 801, 507, 796, 547, OUT_WARM, 3);
    drawLine(ctx, 811, 511, 806, 550, OUT_WARM, 3);
    drawLine(ctx, 801, 507, 796, 547, WOOD_LIT, 1.2);
    drawLine(ctx, 811, 511, 806, 550, WOOD_LIT, 1.2);
    for (let r = 0; r < 5; r++) {
      const rx = 800 - r * 1;
      const ry = 513 + r * 8;
      drawLine(ctx, rx, ry, rx + 10, ry + 3, WOOD_MID, 2);
    }

    // E. Fishing rods leaning on pier railings
    drawLine(ctx, 972, 536, 996, 496, OUT_COOL, 1.4);
    drawLine(ctx, 976, 538, 1003, 502, OUT_COOL, 1.2);
    drawLine(ctx, 996, 496, 1008, 524, '#dceef5', 0.8);

    // F. Blue/Yellow Dive Tanks & Cooler Boxes on Foreground Pier (x: 1030..1075, y: 588..620)
    fillPoly(ctx, [[1036, 602], [1052, 608], [1052, 619], [1036, 613]], '#3674a8', OUT_COOL);
    fillPoly(ctx, [[1052, 608], [1062, 603], [1062, 614], [1052, 619]], '#26547d', OUT_COOL);
    fillPoly(ctx, [[1035, 600], [1052, 606], [1063, 601], [1046, 595]], '#f0f5f8', OUT_COOL);

    drawDiveTank(ctx, 1042, 588, '#e8bc3c', '#fae07d');
    drawDiveTank(ctx, 1051, 591, '#e8bc3c', '#fae07d');

    fillPoly(ctx, [[1061, 607], [1073, 611], [1072, 619], [1060, 615]], '#4a5c6b', OUT_COOL);
    ctx.fillStyle = '#d95642';
    ctx.fillRect(1064, 610, 5, 2);
  }

  function drawLifeRing(ctx, cx, cy) {
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(cx - 5, cy - 5, 10, 10);
    ctx.fillStyle = '#f2f0e8';
    ctx.fillRect(cx - 4, cy - 4, 8, 8);
    ctx.fillStyle = RED_TRIM;
    ctx.fillRect(cx - 4, cy - 4, 3, 3);
    ctx.fillRect(cx + 1, cy - 4, 3, 3);
    ctx.fillRect(cx - 4, cy + 1, 3, 3);
    ctx.fillRect(cx + 1, cy + 1, 3, 3);
    ctx.fillStyle = WOOD_SH;
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
  }

  function drawBuoy(ctx, x, y, col, hi) {
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(x, y, 6, 7);
    ctx.fillStyle = col;
    ctx.fillRect(x + 1, y + 1, 4, 5);
    ctx.fillStyle = hi;
    ctx.fillRect(x + 1, y + 1, 2, 2);
  }

  function drawCrate(ctx, x, y, w, h) {
    fillPoly(ctx, [[x, y], [x + w, y + 4], [x + w + 5, y + 1], [x + 5, y - 3]], WOOD_LIT, OUT_WARM);
    fillPoly(ctx, [[x, y], [x + w, y + 4], [x + w, y + h + 4], [x, y + h]], WOOD_MID, OUT_WARM);
    fillPoly(ctx, [[x + w, y + 4], [x + w + 5, y + 1], [x + w + 5, y + h + 1], [x + w, y + h + 4]], WOOD_SH, OUT_WARM);
    drawLine(ctx, x + 2, y + 4, x + w - 2, y + 7, WOOD_DK, 1);
    drawLine(ctx, x + 2, y + 8, x + w - 2, y + 11, WOOD_DK, 1);
  }

  function drawDiveTank(ctx, x, y, col, hi) {
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(x + 1, y - 3, 4, 3);
    ctx.fillStyle = '#c8d6e0';
    ctx.fillRect(x + 2, y - 2, 2, 2);
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(x, y, 6, 15);
    ctx.fillStyle = col;
    ctx.fillRect(x + 1, y + 1, 4, 13);
    ctx.fillStyle = hi;
    ctx.fillRect(x + 1, y + 1, 2, 11);
    ctx.fillStyle = '#2d3b46';
    ctx.fillRect(x + 1, y + 6, 4, 2);
  }

  // --------------------------------------------------------------------------
  // 5. Sculpted 16-bit Moored Boats (Major Object Detailing Overhaul)
  // --------------------------------------------------------------------------

  // 5A. Small rowboat in upper-left cove (x: 330..372, y: 275..290)
  function drawCoveRowboat(ctx) {
    ctx.fillStyle = '#1f7080';
    ctx.beginPath();
    ctx.ellipse(351, 286, 19, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(331, 279);
    ctx.quadraticCurveTo(350, 289, 371, 279);
    ctx.quadraticCurveTo(356, 275, 331, 279);
    ctx.closePath();
    ctx.fillStyle = '#6b8e99';
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();
    fillPoly(ctx, [[336, 279], [346, 283], [361, 283], [366, 279], [355, 278], [341, 278]], '#7d5636', null);
    ctx.fillStyle = WOOD_LIT;
    ctx.fillRect(346, 279, 2, 4);
    ctx.fillRect(355, 279, 2, 4);
    ctx.fillStyle = '#dcf7f5';
    ctx.fillRect(334, 288, 24, 1);
  }

  // 5B. Sleek Curved Modern Fiberglass Speedboat on Left Lagoon (x: 205..322, y: 404..446)
  function drawLagoonSpeedboat(ctx) {
    // Thin mooring rope extending toward lagoon / pier
    drawLine(ctx, 320, 424, 358, 444, '#d0eceb', 0.9);

    // Soft turquoise cast reflection + white ripple ring beneath hull
    ctx.save();
    ctx.fillStyle = '#1b6d7d';
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.moveTo(204, 437);
    ctx.quadraticCurveTo(256, 450, 314, 440);
    ctx.quadraticCurveTo(324, 433, 318, 426);
    ctx.quadraticCurveTo(266, 422, 204, 437);
    ctx.closePath();
    ctx.fill();
    // Crisp white water ripple ring
    ctx.strokeStyle = '#dffaf8';
    ctx.globalAlpha = 0.80;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(206, 439);
    ctx.quadraticCurveTo(256, 447, 314, 437);
    ctx.stroke();
    ctx.restore();

    // Detailed dark-gray outboard motor mounted at stern on left (x: 202..214, y: 417..436)
    fillPoly(ctx, [[202, 422], [212, 419], [214, 431], [204, 434]], '#384654', OUT_COOL);
    ctx.fillStyle = '#6e8091';
    ctx.fillRect(204, 422, 6, 3);
    ctx.fillStyle = '#25313b';
    ctx.fillRect(206, 431, 4, 5);

    // Sleek curved fiberglass white hull with graceful swooping upturned bow on right
    ctx.beginPath();
    ctx.moveTo(208, 424);
    ctx.quadraticCurveTo(246, 422, 286, 419);
    ctx.quadraticCurveTo(310, 418, 322, 422);
    ctx.quadraticCurveTo(318, 434, 302, 438);
    ctx.quadraticCurveTo(256, 444, 210, 436);
    ctx.closePath();
    ctx.fillStyle = HULL_WHT;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Softly shaded lower hull curve
    ctx.beginPath();
    ctx.moveTo(210, 432);
    ctx.quadraticCurveTo(256, 438, 316, 429);
    ctx.quadraticCurveTo(312, 436, 300, 439);
    ctx.quadraticCurveTo(256, 444, 210, 436);
    ctx.closePath();
    ctx.fillStyle = HULL_MID;
    ctx.fill();

    // Graceful tapering navy blue hull racing stripe (#2c5b8c)
    ctx.strokeStyle = '#2c5b8c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(211, 431);
    ctx.quadraticCurveTo(258, 436, 315, 427);
    ctx.stroke();
    ctx.strokeStyle = '#4e85bd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(212, 428);
    ctx.quadraticCurveTo(256, 432, 308, 425);
    ctx.stroke();

    // Visible cushioned interior cockpit seats (aft-left open deck)
    fillPoly(ctx, [[215, 421], [238, 420], [236, 427], [213, 427]], '#e8dec8', OUT_COOL);
    ctx.fillStyle = '#c4b496';
    ctx.fillRect(216, 424, 18, 2);

    // Curved fiberglass foredeck & cabin roof
    ctx.beginPath();
    ctx.moveTo(228, 418);
    ctx.quadraticCurveTo(246, 404, 274, 406);
    ctx.quadraticCurveTo(289, 410, 298, 418);
    ctx.quadraticCurveTo(268, 423, 228, 418);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Curved wrap-around dark tinted windshield with crisp white specular glint
    ctx.beginPath();
    ctx.moveTo(234, 418);
    ctx.quadraticCurveTo(248, 408, 272, 409);
    ctx.quadraticCurveTo(283, 412, 291, 418);
    ctx.quadraticCurveTo(268, 422, 234, 418);
    ctx.closePath();
    ctx.fillStyle = GLASS_DK;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Specular sky reflection & crisp white glass glint
    ctx.beginPath();
    ctx.moveTo(240, 416);
    ctx.quadraticCurveTo(252, 410, 269, 411);
    ctx.lineTo(264, 416);
    ctx.closePath();
    ctx.fillStyle = GLASS_LT;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(249, 411, 10, 2);
    ctx.fillRect(274, 413, 6, 1);

    // Swept-back white sport arch over cockpit
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(224, 422);
    ctx.quadraticCurveTo(222, 410, 234, 408);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(224, 422);
    ctx.quadraticCurveTo(222, 410, 234, 408);
    ctx.stroke();
  }

  // 5C. Three Distinct Curved Thai Longtail Boats Moored Under West Pier (x: 408..540, y: 350..418)
  function drawWestPierLongtails(ctx) {
    // Boat 1 (leftmost, angled SW): rich mahogany + red trim + stern engine block
    drawSculptedWestLongtail(ctx, 438, 353, 416, 415, '#8c4b27', '#592d14', '#c9483b', 'engine');
    // Boat 2 (center, angled SE): warm teak + navy-blue trim + steering bench & stern engine
    drawSculptedWestLongtail(ctx, 468, 352, 488, 415, '#9c5f34', '#63381b', '#2d5885', 'engine');
    // Boat 3 (rightmost, compact SE): weathered cedar + folded teal tarp at stern
    drawSculptedWestLongtail(ctx, 505, 354, 526, 410, '#7d4c2e', '#4d2d19', '#428ea1', 'tarp');
  }

  function drawSculptedWestLongtail(ctx, topX, topY, botX, botY, woodCol, shadeCol, accentCol, sternStyle) {
    // Mooring rope up to west pier
    drawLine(ctx, topX, topY, topX - 2, 344, ROPE_COL, 1.1);

    const mx = (topX + botX) * 0.5;
    const my = (topY + botY) * 0.5;

    // Deep dark-teal water shadow beneath curved hull
    ctx.save();
    ctx.fillStyle = '#185e6e';
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.moveTo(topX, topY + 6);
    ctx.quadraticCurveTo(mx + 16, my, botX + 12, botY + 2);
    ctx.quadraticCurveTo(botX, botY + 7, botX - 11, botY + 2);
    ctx.quadraticCurveTo(mx - 15, my, topX, topY + 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Smoothly curved outer wooden hull (tapered bow & rounded stern)
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(mx + 15, my - 4, botX + 10, botY - 8);
    ctx.quadraticCurveTo(botX + 6, botY + 3, botX, botY + 3);
    ctx.quadraticCurveTo(botX - 6, botY + 3, botX - 10, botY - 8);
    ctx.quadraticCurveTo(mx - 15, my - 4, topX, topY);
    ctx.closePath();
    ctx.fillStyle = woodCol;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Shaded lower chine along right/bottom hull edge
    ctx.beginPath();
    ctx.moveTo(mx + 12, my - 2);
    ctx.quadraticCurveTo(botX + 10, botY - 6, botX, botY + 3);
    ctx.quadraticCurveTo(botX - 8, botY - 2, botX - 8, botY - 8);
    ctx.quadraticCurveTo(botX, botY - 1, mx + 10, my - 2);
    ctx.closePath();
    ctx.fillStyle = shadeCol;
    ctx.fill();

    // Deep recessed dark hull interior
    ctx.beginPath();
    ctx.moveTo(topX, topY + 8);
    ctx.quadraticCurveTo(mx + 10, my - 2, botX + 6, botY - 9);
    ctx.quadraticCurveTo(botX, botY - 2, botX - 6, botY - 9);
    ctx.quadraticCurveTo(mx - 10, my - 2, topX, topY + 8);
    ctx.closePath();
    ctx.fillStyle = '#3b2110';
    ctx.fill();

    // Subtle interior timber ribs + 3 horizontal wooden thwart benches
    for (let i = 1; i <= 3; i++) {
      const f = i / 4.2;
      const bx = topX + (botX - topX) * f;
      const by = topY + (botY - topY) * f;
      const bw = i === 2 ? 15 : 12;
      ctx.fillStyle = OUT_WARM;
      ctx.fillRect(Math.round(bx - bw * 0.5), Math.round(by), bw, 4);
      ctx.fillStyle = WOOD_LIT;
      ctx.fillRect(Math.round(bx - bw * 0.5 + 1), Math.round(by + 1), bw - 2, 2);
    }

    // Accent trim band inside gunwale
    ctx.fillStyle = accentCol;
    ctx.fillRect(Math.round(botX - 6), Math.round(botY - 8), 12, 3);

    // Stern detail: gray metal engine block OR folded teal canvas tarp
    if (sternStyle === 'engine') {
      ctx.fillStyle = OUT_COOL;
      ctx.fillRect(Math.round(botX - 4), Math.round(botY - 12), 8, 7);
      ctx.fillStyle = '#7c8f9e';
      ctx.fillRect(Math.round(botX - 3), Math.round(botY - 11), 6, 4);
      ctx.fillStyle = '#c4d4e0';
      ctx.fillRect(Math.round(botX - 2), Math.round(botY - 11), 3, 2);
      // Short angled propeller shaft resting aft
      drawLine(ctx, botX, botY - 5, botX - 4, botY + 6, OUT_COOL, 1.5);
    } else {
      fillPoly(
        ctx,
        [[botX - 6, botY - 13], [botX + 6, botY - 13], [botX + 5, botY - 6], [botX - 5, botY - 6]],
        '#4c94b0',
        OUT_COOL
      );
      ctx.fillStyle = '#7ec4de';
      ctx.fillRect(Math.round(botX - 4), Math.round(botY - 12), 8, 2);
    }

    // Upturned carved bow prow tip + vibrant tiny Thai garland ribbons
    ctx.fillStyle = OUT_WARM;
    ctx.fillRect(topX - 2, topY - 9, 5, 11);
    ctx.fillStyle = WOOD_LIT;
    ctx.fillRect(topX - 1, topY - 8, 3, 9);
    ctx.fillStyle = '#e04238'; ctx.fillRect(topX - 3, topY - 7, 2, 3);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(topX + 2, topY - 6, 2, 3);
    ctx.fillStyle = '#48b878'; ctx.fillRect(topX - 2, topY - 4, 2, 2);

    // Crisp broken white waterline foam highlights around stern
    ctx.fillStyle = '#dcfaf7';
    ctx.fillRect(Math.round(botX - 9), Math.round(botY + 3), 10, 1);
    ctx.fillRect(Math.round(botX + 3), Math.round(botY + 2), 6, 1);
  }

  // 5D. Two Crisp 16-bit Harbor Boats Moored Below Lighthouse Pier (x: 830..924, y: 280..325)
  function drawLighthouseHarborBoats(ctx) {
    // Boat 1 (lower, x: 834..898, y: 300..324): Curved wooden Thai harbor longtail with blue canopy
    drawLine(ctx, 840, 307, 829, 295, ROPE_COL, 0.9);
    // Deep teal reflection & white waterline glints
    ctx.fillStyle = '#195c6c';
    ctx.beginPath();
    ctx.ellipse(866, 318, 28, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Curved upturned bow on left
    ctx.beginPath();
    ctx.moveTo(834, 298);
    ctx.quadraticCurveTo(838, 307, 845, 312);
    ctx.lineTo(841, 314);
    ctx.quadraticCurveTo(835, 308, 832, 299);
    ctx.closePath();
    ctx.fillStyle = WOOD_LIT;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#e04238'; ctx.fillRect(834, 301, 2, 3);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(835, 304, 2, 2);
    // Curved mahogany hull
    ctx.beginPath();
    ctx.moveTo(838, 307);
    ctx.quadraticCurveTo(866, 318, 895, 311);
    ctx.quadraticCurveTo(892, 318, 865, 320);
    ctx.quadraticCurveTo(844, 319, 838, 307);
    ctx.closePath();
    ctx.fillStyle = WOOD_MID;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();
    // Dark recessed interior & red waterline stripe
    fillPoly(ctx, [[845, 308], [866, 313], [889, 310], [886, 307], [856, 306]], '#472814', null);
    ctx.strokeStyle = RED_TRIM;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(841, 314);
    ctx.quadraticCurveTo(866, 320, 892, 314);
    ctx.stroke();
    // Tiny blue-and-cream sunshade canopy on thin stanchions
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(855, 302, 1, 8);
    ctx.fillRect(874, 302, 1, 8);
    fillPoly(ctx, [[852, 301], [876, 303], [880, 299], [856, 298]], '#4f8cc2', OUT_COOL);
    fillPoly(ctx, [[852, 301], [876, 303], [876, 305], [852, 303]], '#26527d', null);
    ctx.fillStyle = '#dffaf8';
    ctx.fillRect(844, 320, 20, 1);
    ctx.fillRect(870, 319, 16, 1);

    // Boat 2 (upper, x: 872..924, y: 280..302): Curved white-and-navy coastal launch with canopy
    drawLine(ctx, 916, 287, 924, 276, ROPE_COL, 0.9);
    // Deep teal water shadow
    ctx.fillStyle = '#1b6478';
    ctx.beginPath();
    ctx.ellipse(897, 296, 23, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Curved white hull with upturned bow on left
    ctx.beginPath();
    ctx.moveTo(872, 286);
    ctx.quadraticCurveTo(896, 296, 922, 290);
    ctx.quadraticCurveTo(918, 296, 895, 297);
    ctx.quadraticCurveTo(877, 296, 872, 286);
    ctx.closePath();
    ctx.fillStyle = HULL_WHT;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();
    // Navy hull stripe & dark recessed cabin interior
    ctx.strokeStyle = NAVY_TRIM;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(875, 292);
    ctx.quadraticCurveTo(896, 297, 919, 292);
    ctx.stroke();
    // Cabin & shaded white canopy roof on thin posts
    fillPoly(ctx, [[884, 285], [906, 287], [906, 292], [884, 290]], GLASS_DK, OUT_COOL);
    ctx.fillStyle = GLASS_LT;
    ctx.fillRect(887, 287, 6, 1);
    ctx.fillRect(896, 288, 5, 1);
    fillPoly(ctx, [[881, 283], [909, 285], [912, 282], [885, 280]], '#ffffff', OUT_COOL);
    fillPoly(ctx, [[881, 283], [909, 285], [909, 286], [881, 284]], '#8faec4', null);
    ctx.fillStyle = '#e4faf8';
    ctx.fillRect(878, 297, 18, 1);
    ctx.fillRect(901, 296, 14, 1);
  }

  // 5E. Hero Foreground Blue-and-Wood Thai Longtail Tour Boat (x: 695..925, y: 545..665)
  function drawHeroLongtailBoat(ctx) {
    // Taut mooring ropes tied from stern/side to main pier pilings
    drawLine(ctx, 916, 580, 962, 588, ROPE_COL, 1.5);
    drawLine(ctx, 910, 598, 954, 608, ROPE_COL, 1.4);

    // Deep layered dark turquoise-teal cast reflection & foamy waterline
    ctx.save();
    ctx.fillStyle = '#195c6c';
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.moveTo(704, 626);
    ctx.quadraticCurveTo(758, 666, 836, 662);
    ctx.quadraticCurveTo(896, 656, 926, 620);
    ctx.quadraticCurveTo(884, 604, 744, 608);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#144858';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(716, 624);
    ctx.quadraticCurveTo(760, 652, 836, 648);
    ctx.quadraticCurveTo(890, 644, 922, 614);
    ctx.quadraticCurveTo(876, 606, 748, 610);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#195c6c';
    ctx.globalAlpha = 0.45;
    ctx.fillRect(742, 654, 42, 2);
    ctx.fillRect(796, 658, 56, 2);
    ctx.fillRect(858, 646, 36, 2);
    ctx.fillStyle = '#d8faf6';
    ctx.globalAlpha = 0.88;
    ctx.fillRect(712, 628, 18, 2);
    ctx.fillRect(736, 636, 28, 2);
    ctx.fillRect(772, 643, 38, 2);
    ctx.fillRect(818, 642, 34, 2);
    ctx.fillRect(860, 634, 26, 2);
    ctx.fillRect(894, 622, 20, 2);
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.94;
    ctx.fillRect(742, 637, 16, 1);
    ctx.fillRect(782, 642, 26, 1);
    ctx.fillRect(866, 633, 16, 1);
    ctx.restore();

    // High Curved Thai Bow Prow on the left
    ctx.beginPath();
    ctx.moveTo(695, 565);
    ctx.quadraticCurveTo(700, 560, 705, 565);
    ctx.quadraticCurveTo(714, 592, 738, 611);
    ctx.lineTo(728, 624);
    ctx.quadraticCurveTo(706, 604, 695, 565);
    ctx.closePath();
    ctx.fillStyle = WOOD_LIT;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(703, 566);
    ctx.quadraticCurveTo(713, 593, 736, 611);
    ctx.lineTo(732, 615);
    ctx.quadraticCurveTo(710, 596, 701, 568);
    ctx.closePath();
    ctx.fillStyle = '#4d2812';
    ctx.fill();

    // Vibrant Thai Garland Ribbons & Flower Offering wrapped on bow prow
    ctx.fillStyle = '#e04238'; ctx.fillRect(696, 571, 6, 7);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(698, 577, 7, 7);
    ctx.fillStyle = '#48b878'; ctx.fillRect(695, 583, 6, 8);
    ctx.fillStyle = '#4288c9'; ctx.fillRect(701, 585, 5, 7);
    drawLine(ctx, 697, 588, 694, 601, '#e04238', 2);
    drawLine(ctx, 700, 589, 699, 604, '#f5ca42', 2);
    drawLine(ctx, 703, 590, 704, 602, '#48b878', 1.5);

    // Graceful Curving Thai Longtail Mahogany Hull (#8a4e28, #6b3a1c, #4d2812)
    ctx.beginPath();
    ctx.moveTo(714, 598);
    ctx.quadraticCurveTo(746, 622, 816, 619);
    ctx.quadraticCurveTo(882, 616, 924, 586);
    ctx.quadraticCurveTo(920, 575, 904, 575);
    ctx.quadraticCurveTo(820, 580, 742, 588);
    ctx.closePath();
    ctx.fillStyle = '#8a4e28';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Lower curved mahogany belly (#6b3a1c)
    ctx.beginPath();
    ctx.moveTo(714, 598);
    ctx.quadraticCurveTo(746, 622, 816, 619);
    ctx.quadraticCurveTo(882, 616, 924, 586);
    ctx.quadraticCurveTo(920, 604, 906, 613);
    ctx.quadraticCurveTo(862, 636, 796, 639);
    ctx.quadraticCurveTo(744, 640, 722, 618);
    ctx.closePath();
    ctx.fillStyle = '#6b3a1c';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Horizontal mahogany plank seams curving naturally along hull
    ctx.strokeStyle = '#4d2812';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(717, 603);
    ctx.quadraticCurveTo(748, 625, 816, 622);
    ctx.quadraticCurveTo(880, 619, 920, 591);
    ctx.moveTo(720, 609);
    ctx.quadraticCurveTo(749, 631, 816, 628);
    ctx.quadraticCurveTo(878, 625, 917, 597);
    ctx.stroke();

    // Sunlit gunwale rail + blue & cream trim
    ctx.strokeStyle = WOOD_LIT;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(716, 598);
    ctx.quadraticCurveTo(746, 620, 816, 617);
    ctx.quadraticCurveTo(880, 614, 922, 585);
    ctx.stroke();

    ctx.strokeStyle = NAVY_TRIM;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(719, 608);
    ctx.quadraticCurveTo(748, 630, 816, 627);
    ctx.quadraticCurveTo(878, 624, 918, 596);
    ctx.stroke();

    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(721, 612);
    ctx.quadraticCurveTo(749, 634, 816, 631);
    ctx.quadraticCurveTo(876, 628, 916, 600);
    ctx.stroke();

    // Crisp tiny hull lettering near bow
    ctx.fillStyle = '#f5ebd8';
    ctx.fillRect(732, 614, 3, 2);
    ctx.fillRect(737, 616, 4, 2);
    ctx.fillRect(743, 618, 3, 2);
    ctx.fillRect(748, 619, 5, 2);
    ctx.fillRect(755, 620, 4, 2);

    // Curved red waterline bottom stripe
    ctx.strokeStyle = RED_TRIM;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(724, 618);
    ctx.quadraticCurveTo(750, 638, 816, 635);
    ctx.quadraticCurveTo(874, 632, 913, 605);
    ctx.stroke();

    // Recessed interior timber deck & wooden cross benches
    ctx.beginPath();
    ctx.moveTo(732, 595);
    ctx.quadraticCurveTo(754, 611, 818, 608);
    ctx.quadraticCurveTo(872, 605, 906, 584);
    ctx.quadraticCurveTo(848, 581, 748, 588);
    ctx.closePath();
    ctx.fillStyle = '#4a2915';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    fillPoly(ctx, [[768, 596], [794, 607], [800, 605], [774, 594]], WOOD_LIT, OUT_WARM);
    fillPoly(ctx, [[802, 594], [828, 605], [834, 603], [808, 592]], WOOD_LIT, OUT_WARM);
    fillPoly(ctx, [[836, 592], [860, 602], [866, 600], [842, 590]], WOOD_LIT, OUT_WARM);

    // Yellow dry-bags & dive gear resting inside forward hull
    fillPoly(ctx, [[735, 593], [749, 598], [749, 605], [735, 600]], '#e8bc3c', OUT_WARM);
    ctx.fillStyle = '#fae07d'; ctx.fillRect(737, 594, 9, 2);
    fillPoly(ctx, [[747, 598], [758, 601], [758, 607], [747, 604]], '#e07a3b', OUT_WARM);
    ctx.fillStyle = '#f5b07a'; ctx.fillRect(749, 599, 6, 2);

    // Properly Proportioned Scuba Diver / Boatman Working Gear (x: 754..778, y: 564..605)
    // Dark wetsuit legs planted on deck
    fillPoly(ctx, [[761, 591], [765, 591], [764, 602], [760, 602]], '#26394d', OUT_COOL);
    fillPoly(ctx, [[766, 591], [770, 591], [771, 602], [767, 602]], '#26394d', OUT_COOL);
    // Bright yellow scuba tank strapped cleanly at an angle on back
    fillPoly(ctx, [[755, 577], [761, 576], [762, 590], [756, 591]], '#e8bc3c', OUT_COOL);
    ctx.fillStyle = '#fae07d'; ctx.fillRect(757, 578, 2, 10);
    ctx.fillStyle = '#c8d6e0'; ctx.fillRect(757, 574, 3, 2); // silver tank valve
    // Curved dark wetsuit torso leaning slightly forward
    fillPoly(ctx, [[760, 577], [769, 576], [771, 591], [761, 591]], '#2b435c', OUT_COOL);
    ctx.fillStyle = '#426b94'; ctx.fillRect(762, 578, 6, 4); // shoulder highlight
    ctx.fillStyle = '#1c2a38'; ctx.fillRect(762, 580, 2, 10); // black harness strap
    // Bent arms working dive gear forward-right
    fillPoly(ctx, [[768, 579], [775, 584], [774, 588], [767, 584]], '#2b435c', OUT_COOL);
    ctx.fillStyle = '#c48a5c'; ctx.fillRect(774, 585, 3, 3); // hand
    // Rounded head, dark hair & dive mask on forehead
    ctx.fillStyle = '#c48a5c';
    ctx.beginPath();
    ctx.arc(766, 572, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#2d241e';
    ctx.fillRect(762, 567, 7, 3); // dark hair
    ctx.fillStyle = '#243a4f';
    ctx.fillRect(767, 570, 3, 2); // dive mask

    // Stern Engine Cowling & Exhaust Detail
    fillPoly(ctx, [[888, 574], [906, 572], [908, 585], [890, 587]], '#556673', OUT_COOL);
    ctx.fillStyle = '#9aaab8'; ctx.fillRect(891, 575, 12, 3);
    ctx.fillStyle = '#3a4854'; ctx.fillRect(893, 580, 9, 4);

    // 3D Curved Arched Blue Canvas Canopy on Thin Metal Support Poles
    const poles = [[792, 576, 606], [834, 573, 605], [876, 569, 598], [908, 558, 586]];
    for (let i = 0; i < poles.length; i++) {
      ctx.fillStyle = '#526270';
      ctx.fillRect(poles[i][0], poles[i][1], 2, poles[i][2] - poles[i][1]);
      ctx.fillStyle = '#c8d6e0';
      ctx.fillRect(poles[i][0], poles[i][1], 1, poles[i][2] - poles[i][1]);
    }
    // Deep canopy underside shadow
    fillPoly(ctx, [[788, 577], [878, 571], [914, 558], [824, 564]], '#1f466b', OUT_COOL);
    // Gently arched curved blue canvas roof
    ctx.beginPath();
    ctx.moveTo(786, 571);
    ctx.quadraticCurveTo(832, 563, 876, 564);
    ctx.lineTo(914, 551);
    ctx.quadraticCurveTo(870, 551, 826, 557);
    ctx.closePath();
    ctx.fillStyle = '#4f8cc2';
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();
    // Sunlit curved canopy crown highlight
    ctx.beginPath();
    ctx.moveTo(796, 567);
    ctx.quadraticCurveTo(836, 560, 874, 560);
    ctx.lineTo(902, 552);
    ctx.quadraticCurveTo(868, 553, 832, 558);
    ctx.closePath();
    ctx.fillStyle = '#73b0e0';
    ctx.fill();
    // Shaded front & side scalloped canvas valance
    fillPoly(ctx, [[786, 571], [876, 564], [876, 573], [786, 579]], '#2d6294', OUT_COOL);
    fillPoly(ctx, [[876, 564], [914, 551], [914, 560], [876, 573]], '#1f466b', OUT_COOL);
    // Curved canopy frame ribs & white canvas piping
    drawLine(ctx, 816, 569, 854, 555, '#8ec6f0', 1.2);
    drawLine(ctx, 846, 567, 884, 553, '#8ec6f0', 1.2);
    drawLine(ctx, 788, 576, 875, 570, '#dcecf7', 1);

    // Stern Thai Flag fluttering on pole (x: 904, y: 532..554)
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(903, 532, 2, 22);
    ctx.fillStyle = '#c93b3b'; ctx.fillRect(905, 533, 13, 2);
    ctx.fillStyle = '#f5f7f9'; ctx.fillRect(905, 535, 13, 2);
    ctx.fillStyle = '#284c82'; ctx.fillRect(905, 537, 13, 4);
    ctx.fillStyle = '#f5f7f9'; ctx.fillRect(905, 541, 13, 2);
    ctx.fillStyle = '#c93b3b'; ctx.fillRect(905, 543, 13, 2);
  }

  // 5F. Second Foreground Longtail Boat (x: 785..1005, y: 595..705)
  function drawSecondForegroundLongtail(ctx) {
    // Deep layered turquoise-teal cast reflection & foamy wake bubbles around propeller shaft
    ctx.save();
    ctx.fillStyle = '#195c6c';
    ctx.globalAlpha = 0.64;
    ctx.beginPath();
    ctx.moveTo(826, 684);
    ctx.quadraticCurveTo(882, 708, 942, 684);
    ctx.quadraticCurveTo(982, 664, 998, 624);
    ctx.quadraticCurveTo(960, 622, 850, 666);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#144858';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(834, 680);
    ctx.quadraticCurveTo(886, 696, 938, 675);
    ctx.quadraticCurveTo(976, 656, 994, 622);
    ctx.quadraticCurveTo(962, 624, 854, 666);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#195c6c';
    ctx.globalAlpha = 0.48;
    ctx.fillRect(786, 692, 42, 2);
    ctx.fillRect(862, 698, 52, 2);
    // Frothy white wake bubbles kicked up around submerged propeller tip + waterline glints
    ctx.fillStyle = '#d8faf6';
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.ellipse(782, 690, 12, 3.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(796, 682, 22, 2);
    ctx.fillRect(834, 684, 28, 2);
    ctx.fillRect(872, 691, 34, 2);
    ctx.fillRect(916, 680, 28, 2);
    ctx.fillRect(952, 660, 24, 2);
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.94;
    ctx.fillRect(775, 689, 8, 2);
    ctx.fillRect(786, 687, 5, 1);
    ctx.fillRect(842, 685, 18, 1);
    ctx.fillRect(880, 690, 22, 1);
    ctx.restore();

    // Angled stainless steel propeller shaft extending aft-left from stern swivel pivot
    drawLine(ctx, 844, 661, 780, 690, OUT_COOL, 3.8);
    drawLine(ctx, 844, 661, 781, 689, '#dce8f0', 1.5);
    ctx.fillStyle = '#9aaab8';
    ctx.fillRect(777, 688, 4, 4);

    // Smoothly curved mahogany longtail hull angled SW -> NE toward main pier
    ctx.beginPath();
    ctx.moveTo(832, 664);
    ctx.quadraticCurveTo(876, 682, 926, 664);
    ctx.quadraticCurveTo(972, 646, 996, 608);
    ctx.quadraticCurveTo(970, 616, 916, 634);
    ctx.quadraticCurveTo(868, 648, 832, 664);
    ctx.closePath();
    ctx.fillStyle = '#8c522d';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    // Shaded curved lower mahogany hull + plank seam
    ctx.beginPath();
    ctx.moveTo(832, 664);
    ctx.quadraticCurveTo(876, 682, 926, 664);
    ctx.quadraticCurveTo(972, 646, 996, 608);
    ctx.quadraticCurveTo(988, 632, 964, 658);
    ctx.quadraticCurveTo(920, 684, 882, 691);
    ctx.quadraticCurveTo(848, 690, 834, 676);
    ctx.closePath();
    ctx.fillStyle = '#5c341a';
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.strokeStyle = '#f0e2c8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(836, 672);
    ctx.quadraticCurveTo(880, 688, 930, 669);
    ctx.quadraticCurveTo(972, 650, 991, 618);
    ctx.stroke();

    ctx.strokeStyle = WOOD_LIT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(834, 663);
    ctx.quadraticCurveTo(876, 680, 926, 662);
    ctx.quadraticCurveTo(970, 644, 994, 610);
    ctx.stroke();

    // Organic curved wooden Thai bow prow at top-right + colorful tied ribbons
    ctx.beginPath();
    ctx.moveTo(993, 599);
    ctx.quadraticCurveTo(1000, 595, 1002, 601);
    ctx.quadraticCurveTo(996, 619, 983, 629);
    ctx.lineTo(977, 624);
    ctx.quadraticCurveTo(989, 612, 993, 599);
    ctx.closePath();
    ctx.fillStyle = WOOD_LIT;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#e04238'; ctx.fillRect(995, 601, 4, 4);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(993, 605, 4, 4);
    ctx.fillStyle = '#48b878'; ctx.fillRect(991, 608, 4, 3);
    drawLine(ctx, 998, 602, 1018, 608, ROPE_COL, 1.4);

    // Deep dark wooden hull interior with interior hull ribs & wooden cross-benches
    ctx.beginPath();
    ctx.moveTo(846, 662);
    ctx.quadraticCurveTo(882, 674, 926, 658);
    ctx.quadraticCurveTo(962, 644, 980, 622);
    ctx.quadraticCurveTo(950, 629, 864, 653);
    ctx.closePath();
    ctx.fillStyle = '#3b2010';
    ctx.fill();
    // Interior curved hull ribs
    drawLine(ctx, 874, 656, 882, 668, '#5c341a', 1.2);
    drawLine(ctx, 908, 644, 916, 658, '#5c341a', 1.2);
    drawLine(ctx, 942, 632, 950, 646, '#5c341a', 1.2);
    // Wooden thwart benches
    fillPoly(ctx, [[868, 660], [886, 666], [892, 663], [874, 657]], WOOD_LIT, OUT_WARM);
    fillPoly(ctx, [[894, 651], [912, 657], [918, 654], [900, 648]], WOOD_LIT, OUT_WARM);
    fillPoly(ctx, [[924, 639], [942, 645], [948, 642], [930, 636]], WOOD_LIT, OUT_WARM);

    // Realistic Multi-Part Gray Metal Longtail Engine Block on Stern Pivot
    // Swivel post
    ctx.fillStyle = OUT_COOL; ctx.fillRect(844, 661, 4, 7);
    // Engine block housing + cylinder head + exhaust pipe
    fillPoly(ctx, [[833, 650], [849, 654], [849, 665], [833, 661]], '#5d6e7d', OUT_COOL);
    fillPoly(ctx, [[836, 647], [847, 650], [847, 654], [836, 651]], '#9aaab8', OUT_COOL);
    ctx.fillStyle = '#36434f'; ctx.fillRect(835, 655, 11, 3);
    // Metallic exhaust pipe & tiller handle
    drawLine(ctx, 849, 656, 862, 652, '#36434f', 2);
    drawLine(ctx, 837, 648, 834, 643, '#b8c8d4', 1.4);

    // Shaded Arched Blue Canvas Bimini on Thin Metal Poles
    ctx.fillStyle = '#526270';
    ctx.fillRect(880, 633, 2, 28);
    ctx.fillRect(928, 622, 2, 26);
    ctx.fillRect(942, 618, 2, 24);
    ctx.beginPath();
    ctx.moveTo(874, 631);
    ctx.quadraticCurveTo(904, 620, 932, 616);
    ctx.lineTo(948, 622);
    ctx.quadraticCurveTo(920, 627, 890, 638);
    ctx.closePath();
    ctx.fillStyle = '#4f8cc2';
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();
    fillPoly(ctx, [[874, 631], [890, 638], [890, 643], [874, 636]], '#2d6294', OUT_COOL);
    fillPoly(ctx, [[890, 638], [948, 622], [948, 627], [890, 643]], '#1f466b', OUT_COOL);
    drawLine(ctx, 902, 623, 918, 629, '#8ec6f0', 1);
  }

  // 5G. White Dive / Fishing Boat with Tiered Marine Cabin & Thai Bow (x: 1030..1205, y: 455..546)
  function drawRightDiveBoat(ctx) {
    // Mooring rope from stern to main pier
    drawLine(ctx, 1044, 526, 1022, 534, ROPE_COL, 1.4);

    // Deep layered turquoise-teal cast reflection & crisp white bow-wave foam
    ctx.save();
    ctx.fillStyle = '#195c6c';
    ctx.globalAlpha = 0.62;
    ctx.beginPath();
    ctx.moveTo(1032, 532);
    ctx.quadraticCurveTo(1082, 554, 1138, 540);
    ctx.quadraticCurveTo(1184, 524, 1200, 496);
    ctx.quadraticCurveTo(1156, 490, 1050, 516);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#144858';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(1038, 528);
    ctx.quadraticCurveTo(1082, 546, 1134, 532);
    ctx.quadraticCurveTo(1176, 518, 1194, 494);
    ctx.quadraticCurveTo(1154, 492, 1054, 516);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d8faf6';
    ctx.globalAlpha = 0.88;
    ctx.fillRect(1038, 530, 26, 2);
    ctx.fillRect(1070, 540, 34, 2);
    ctx.fillRect(1112, 536, 36, 2);
    ctx.fillRect(1156, 518, 24, 2);
    ctx.fillRect(1180, 499, 14, 2);
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.94;
    ctx.fillRect(1076, 539, 22, 1);
    ctx.fillRect(1120, 535, 22, 1);
    ctx.fillRect(1162, 515, 16, 1);
    ctx.restore();

    // High Curved Thai Wooden Prow at right (x: 1184..1204, y: 455..502)
    ctx.beginPath();
    ctx.moveTo(1196, 455);
    ctx.quadraticCurveTo(1203, 454, 1204, 460);
    ctx.quadraticCurveTo(1196, 488, 1180, 504);
    ctx.lineTo(1172, 498);
    ctx.quadraticCurveTo(1189, 478, 1196, 455);
    ctx.closePath();
    ctx.fillStyle = WOOD_LIT;
    ctx.fill();
    ctx.strokeStyle = OUT_WARM;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#e04238'; ctx.fillRect(1196, 460, 5, 6);
    ctx.fillStyle = '#f5ca42'; ctx.fillRect(1194, 466, 6, 6);
    ctx.fillStyle = '#48b878'; ctx.fillRect(1193, 472, 5, 6);

    // Smoothly Curved White Dive Boat Hull + Dark-Red Lower Hull Stripe
    ctx.beginPath();
    ctx.moveTo(1034, 508);
    ctx.quadraticCurveTo(1068, 526, 1126, 516);
    ctx.quadraticCurveTo(1174, 506, 1193, 481);
    ctx.lineTo(1174, 477);
    ctx.lineTo(1062, 498);
    ctx.closePath();
    ctx.fillStyle = HULL_WHT;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(1034, 508);
    ctx.quadraticCurveTo(1068, 526, 1126, 516);
    ctx.quadraticCurveTo(1174, 506, 1193, 481);
    ctx.quadraticCurveTo(1188, 497, 1164, 516);
    ctx.quadraticCurveTo(1122, 536, 1080, 538);
    ctx.lineTo(1036, 520);
    ctx.closePath();
    ctx.fillStyle = HULL_MID;
    ctx.fill();
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.strokeStyle = NAVY_TRIM;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(1036, 515);
    ctx.quadraticCurveTo(1076, 533, 1130, 522);
    ctx.quadraticCurveTo(1172, 512, 1188, 489);
    ctx.stroke();

    ctx.strokeStyle = '#a8342a';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(1037, 522);
    ctx.quadraticCurveTo(1078, 540, 1132, 528);
    ctx.quadraticCurveTo(1172, 517, 1186, 494);
    ctx.stroke();

    // Stainless Bow Deck Safety Railing
    ctx.strokeStyle = '#dce6ed';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(1144, 494); ctx.lineTo(1182, 480);
    ctx.moveTo(1152, 491); ctx.lineTo(1152, 500);
    ctx.moveTo(1168, 485); ctx.lineTo(1168, 495);
    ctx.stroke();

    // Tiered Marine Cabin & Wheelhouse (lower forward cuddy step + main wheelhouse)
    // Lower forward cuddy step
    fillPoly(ctx, [[1132, 492], [1152, 486], [1152, 499], [1132, 505]], HULL_MID, OUT_COOL);
    fillPoly(ctx, [[1126, 489], [1152, 486], [1142, 481], [1120, 484]], '#eef4f7', OUT_COOL);
    // Main wheelhouse aft-left wall & sloped right wall
    fillPoly(ctx, [[1064, 480], [1096, 492], [1096, 518], [1064, 506]], HULL_WHT, OUT_COOL);
    fillPoly(ctx, [[1096, 492], [1135, 480], [1143, 490], [1143, 506], [1096, 518]], HULL_SH, OUT_COOL);
    // Upper sun-visor roof overhang
    fillPoly(ctx, [[1058, 478], [1096, 491], [1140, 478], [1103, 466]], '#ffffff', OUT_COOL);
    fillPoly(ctx, [[1058, 478], [1096, 491], [1140, 478], [1140, 481], [1096, 494], [1058, 481]], NAVY_TRIM, null);

    // Deeply Recessed Dark Side & Front Windows with Crisp Mullions & Diagonal Sky-Blue Highlights
    fillPoly(ctx, [[1069, 486], [1092, 494], [1092, 504], [1069, 496]], GLASS_DK, OUT_COOL);
    fillPoly(ctx, [[1100, 494], [1133, 483], [1139, 492], [1100, 504]], GLASS_DK, OUT_COOL);
    // Diagonal sky-blue glass highlights
    fillPoly(ctx, [[1072, 488], [1079, 490], [1076, 496], [1071, 494]], GLASS_LT, null);
    fillPoly(ctx, [[1104, 494], [1112, 491], [1109, 499], [1103, 501]], GLASS_LT, null);
    fillPoly(ctx, [[1118, 489], [1126, 486], [1123, 494], [1117, 496]], GLASS_LT, null);
    // Crisp dark vertical mullions
    ctx.fillStyle = OUT_COOL;
    ctx.fillRect(1080, 490, 2, 11);
    ctx.fillRect(1113, 489, 2, 12);
    ctx.fillRect(1126, 485, 2, 12);

    // Roof Radar Arch, Orange-and-White Life-Ring & VHF Antenna
    ctx.strokeStyle = OUT_COOL;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(1084, 475); ctx.lineTo(1088, 464); ctx.lineTo(1112, 464); ctx.lineTo(1116, 475);
    ctx.stroke();
    ctx.strokeStyle = '#eef4f7';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(1084, 475); ctx.lineTo(1088, 464); ctx.lineTo(1112, 464); ctx.lineTo(1116, 475);
    ctx.stroke();
    // Radar dome atop arch
    fillPoly(ctx, [[1096, 460], [1105, 460], [1106, 464], [1095, 464]], '#ffffff', OUT_COOL);
    // Orange-and-white life-ring mounted on cabin side
    ctx.fillStyle = OUT_COOL; ctx.fillRect(1075, 500, 8, 8);
    ctx.fillStyle = '#e86838'; ctx.fillRect(1076, 501, 6, 6);
    ctx.fillStyle = '#f5f7f9'; ctx.fillRect(1078, 501, 2, 6);
    ctx.fillStyle = HULL_WHT; ctx.fillRect(1078, 503, 2, 2);

    // Detailed Boatman Standing on Bow Deck (x: 1152..1168, y: 467..495)
    // Legs
    ctx.fillStyle = '#26394d'; ctx.fillRect(1156, 486, 3, 7); ctx.fillRect(1160, 486, 3, 7);
    // Navy shirt + yellow life/dive vest
    fillPoly(ctx, [[1155, 476], [1164, 476], [1164, 486], [1155, 486]], '#2b4a6e', OUT_COOL);
    ctx.fillStyle = '#f0c446'; ctx.fillRect(1156, 477, 7, 5);
    // Arm holding bow rope
    drawLine(ctx, 1164, 479, 1170, 484, '#c48a5c', 2);
    // Rounded head & red cap
    ctx.fillStyle = '#c48a5c';
    ctx.beginPath();
    ctx.arc(1159, 472, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d9483b'; ctx.fillRect(1156, 468, 7, 2);

    // VHF Antenna & Angled Fishing Rod
    drawLine(ctx, 1110, 464, 1110, 442, OUT_COOL, 1.1);
    drawLine(ctx, 1068, 488, 1044, 465, OUT_COOL, 1.2);
  }

  // --------------------------------------------------------------------------
  // Pass 3 Entry Point
  // --------------------------------------------------------------------------
  function bangBaoPass3(ctx, mask, cfg, kits) {
    drawPilingReflections(ctx);
    drawBeachFurniture(ctx);
    drawWestPierLanterns(ctx);
    drawVillagePierProps(ctx);
    drawCoveRowboat(ctx);
    drawLagoonSpeedboat(ctx);
    drawWestPierLongtails(ctx);
    drawLighthouseHarborBoats(ctx);
    drawHeroLongtailBoat(ctx);
    drawSecondForegroundLongtail(ctx);
    drawRightDiveBoat(ctx);
  }

  // Register full 3-pass backdrop for 'bang-bao'
  PixelCity.SceneComposer.defineBackdrop('bang-bao', function (composer, cfg, kits) {
    composer.pass(1, 'layout-and-piers', function (ctx, mask) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.bangBaoPass1 === 'function') {
        PixelCity.CityPasses.bangBaoPass1(ctx, mask, cfg, kits);
      }
    });
    composer.pass(2, 'architecture-and-palms', function (ctx, mask) {
      if (PixelCity.CityPasses && typeof PixelCity.CityPasses.bangBaoPass2 === 'function') {
        PixelCity.CityPasses.bangBaoPass2(ctx, mask, cfg, kits);
      }
    });
    composer.pass(3, 'props-and-boats', function (ctx, mask) {
      bangBaoPass3(ctx, mask, cfg, kits);
    });
  });
})(window);
