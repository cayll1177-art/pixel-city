/* ==========================================================================
   World Pack: Preikestolen — backdrop-pass3.js (7th Master Finish)
   - Registers SceneComposer.defineBackdrop('preikestolen', ...) with 3 passes
   - [Finish #3] Mossy Granite Boulder (x=195..345, y=460..575): ZERO smooth
     clay! Dense 2x2 pixel-cluster ridge2+fbm2 granite texture matching the SW
     outcrop (#cab68c/#a89a78 sunlit facets, #7a8444/#525e30/#364022 rough moss,
     #585450/#3e3b3c rugged side rock, 2 sharp #242126 rock cracks, plus
     matching coarse granite shading on 3 lower-right companion rocks)
   - [Finish #4] Foreground Hero Cairn (x=95..170, y=545..645): Rough 2x2
     granite surface pitting + warm #e2c08c upper-right sunset highlight;
     Cliff-edge seated 5 hikers (x=560..745) with gently curved forward-hunched
     backs, rounder shoulders & strong #f7d08a golden rimlight
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  if (!PixelCity || !PixelCity.SceneComposer) return;

  function hash2(ix, iy) {
    let n = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263)) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) * 2.3283064365386963e-10;
  }

  function vnoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm2(x, y) {
    return 0.6667 * vnoise(x, y) + 0.3333 * vnoise(x * 2.05 + 13.7, y * 2.03 + 7.9);
  }

  function ridge2(x, y) {
    const a = 1.0 - Math.abs(vnoise(x, y) * 2.0 - 1.0);
    const b = 1.0 - Math.abs(vnoise(x * 2.07 + 19.3, y * 2.05 + 11.1) * 2.0 - 1.0);
    return a * 0.65 + b * 0.35;
  }

  function snap2(v) {
    return (Math.round(v) >> 1) << 1;
  }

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

  function fillEllipse(ctx, cx, cy, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function drawCastShadow(ctx, footX, footY, length, width) {
    ctx.save();
    ctx.fillStyle = '#342930';
    ctx.globalAlpha = 0.48;
    const dx = -length * 0.90;
    const dy =  length * 0.28;
    const hw = width * 0.5;
    fillPoly(ctx, [
      [footX - hw, footY - 2],
      [footX + hw, footY + 2],
      [footX + dx + hw * 0.60, footY + dy + 4],
      [footX + dx - hw * 0.60, footY + dy - 1]
    ], '#342930');
    ctx.restore();
  }

  // ==========================================================================
  // 1. Seamless Twin Waterfalls (Preserved 100% intact)
  // ==========================================================================
  function drawTwinWaterfalls(ctx) {
    ctx.save();
    for (let y = 382; y <= 422; y += 2) {
      const t = (y - 382) / 40;
      const cx = Math.round(1248 - t * 4 + Math.sin(y * 0.35) * 1.1);
      const w = t < 0.25 ? 2 : (t > 0.8 ? 4 : 3);
      ctx.fillStyle = '#92a8b4';
      ctx.globalAlpha = 0.60;
      ctx.fillRect(snap2(cx - 1), y, w + 2, 2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#d8e2e8';
      ctx.fillRect(snap2(cx), y, w, 2);
      if ((y & 2) === 0 || t > 0.7) {
        ctx.fillStyle = '#f5f8fa';
        ctx.fillRect(snap2(cx), y, 2, 2);
      }
    }

    const midSpray = [
      [1238, 420, 0.45], [1242, 418, 0.38], [1246, 422, 0.50],
      [1236, 424, 0.30], [1244, 424, 0.35], [1250, 420, 0.28]
    ];
    ctx.fillStyle = '#dce4e8';
    for (let i = 0; i < midSpray.length; i++) {
      ctx.globalAlpha = midSpray[i][2];
      ctx.fillRect(midSpray[i][0], midSpray[i][1], 2, 2);
    }
    ctx.globalAlpha = 1;

    for (let y = 424; y <= 466; y += 2) {
      const t = (y - 424) / 42;
      const cx = Math.round(1230 - t * 8 + Math.sin(y * 0.28 + 1.1) * 1.3);
      const w = Math.round(3 + t * 4);
      ctx.fillStyle = '#869ca8';
      ctx.globalAlpha = 0.48;
      ctx.fillRect(snap2(cx - 2), y, w + 4, 2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#d8e2e8';
      ctx.fillRect(snap2(cx), y, w, 2);
      ctx.fillStyle = '#f5f8fa';
      ctx.fillRect(snap2(cx + 2), y, Math.max(2, w - 4), 2);
    }

    const botSpray = [
      [1216, 464, 0.42], [1222, 462, 0.52], [1228, 464, 0.46], [1234, 462, 0.34],
      [1214, 468, 0.36], [1220, 468, 0.54], [1226, 468, 0.48], [1232, 468, 0.38],
      [1238, 466, 0.26], [1218, 472, 0.30], [1224, 472, 0.34], [1230, 472, 0.28],
      [1212, 470, 0.24], [1236, 470, 0.22], [1224, 460, 0.40], [1220, 466, 0.58]
    ];
    ctx.fillStyle = '#dce4e8';
    for (let i = 0; i < botSpray.length; i++) {
      ctx.globalAlpha = botSpray[i][2];
      ctx.fillRect(botSpray[i][0], botSpray[i][1], 2, 2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // ==========================================================================
  // 2. Coarse 2x2 Pixel-Cluster Granite Mossy Boulder (x=195..345, y=460..575)
  //    ZERO smooth clay! True ridge2+fbm2 normal-mapped granite matching the
  //    SW outcrop (#cab68c/#a89a78 sunlit, #585450/#3e3b3c side rock, rough
  //    moss #7a8444/#525e30/#364022, 2 sharp #242126 rock cracks)
  // ==========================================================================
  function drawPixelBoulder(ctx, cx, cy, rx, ry, seed, hasMoss, isHero) {
    ctx.save();
    ctx.fillStyle = '#242126';
    ctx.globalAlpha = 0.70;
    fillEllipse(ctx, cx - rx * 0.18, cy + ry * 0.74, rx * 1.04, ry * 0.36, '#242126');
    ctx.globalAlpha = 0.44;
    fillEllipse(ctx, cx - rx * 0.38, cy + ry * 0.80, rx * 0.82, ry * 0.26, '#242126');
    ctx.restore();

    const x0 = snap2(cx - rx - 6);
    const x1 = snap2(cx + rx + 6);
    const y0 = snap2(cy - ry - 6);
    const y1 = snap2(cy + ry + 6);

    for (let y = y0; y <= y1; y += 2) {
      for (let x = x0; x <= x1; x += 2) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const ang = Math.atan2(dy, dx);
        const facetWarp = Math.cos(ang * 3 + seed) * 0.12 + Math.sin(ang * 5 - seed) * 0.08;
        const n1 = fbm2(x * 0.075 + seed, y * 0.075 - seed);
        const r = Math.hypot(dx, dy * (dy > 0 ? 1.18 : 0.94)) + facetWarp + (n1 - 0.5) * 0.15;

        if (r <= 0.98) {
          // Rugged 2x2 granite normal-mapped relief matching the SW outcrop
          const h0 = ridge2(x * 0.055 + seed, y * 0.062 - seed) * 0.65 + fbm2(x * 0.14 + 3.1, y * 0.14 + 5.7) * 0.35;
          const hx = ridge2((x + 3.0) * 0.055 + seed, y * 0.062 - seed) * 0.65 + fbm2((x + 3.0) * 0.14 + 3.1, y * 0.14 + 5.7) * 0.35;
          const hy = ridge2(x * 0.055 + seed, (y + 3.0) * 0.062 - seed) * 0.65 + fbm2(x * 0.14 + 3.1, (y + 3.0) * 0.14 + 5.7) * 0.35;

          const cragNormal = (hx - h0) * 4.4 - (hy - h0) * 4.2;
          const finePits = (vnoise(x * 0.28 + seed, y * 0.28 - seed) - 0.5) * 0.28;
          const lit = 0.44 + dx * 0.38 - dy * 0.34 + cragNormal + (h0 - 0.5) * 0.34 + finePits;

          // 2 sharp jagged dark rock fractures slicing across hero boulder facets
          const w1 = (n1 - 0.5) * 0.22;
          const w2 = (fbm2(x * 0.11 + 4.4, y * 0.11 + 1.9) - 0.5) * 0.20;
          const isCrack1 = isHero && dy > -0.10 && dy < 0.72 &&
            Math.abs((dx * 0.78 - dy * 0.52) - 0.08 + w1) < 0.036;
          const isCrack2 = isHero && dy > 0.06 && dy < 0.64 && dx > -0.45 && dx < 0.55 &&
            Math.abs((dx * 0.42 + dy * 0.85) - 0.32 + w2) < 0.032;

          // Bumpy organic 2x2 pixel-cluster olive moss draped irregularly over top-left
          const mossN = fbm2(x * 0.095 + seed * 2.3, y * 0.095 + 4.1) * 0.62 +
                        vnoise(x * 0.24 + 1.3, y * 0.24 + 7.2) * 0.38;
          const mossZone = (-dy * 0.62 - dx * 0.32 + 0.12);
          const isMoss = hasMoss && (mossZone + (mossN - 0.5) * 0.78) > 0.36 && dy < 0.26 && h0 < 0.74;

          if (isCrack1 || isCrack2) {
            ctx.fillStyle = '#242126';
          } else if (isMoss) {
            if (lit > 0.64) ctx.fillStyle = '#7a8444';
            else if (lit > 0.40) ctx.fillStyle = '#525e30';
            else ctx.fillStyle = '#364022';
          } else {
            if (lit > 0.80) ctx.fillStyle = '#cab68c';
            else if (lit > 0.62) ctx.fillStyle = '#a89a78';
            else if (lit > 0.44) ctx.fillStyle = '#787168';
            else if (lit > 0.28) ctx.fillStyle = '#585450';
            else if (lit > 0.14) ctx.fillStyle = '#3e3b3c';
            else ctx.fillStyle = '#262328';
          }
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }

  function drawFacetedMossyBoulder(ctx) {
    ctx.save();
    drawPixelBoulder(ctx, 260, 512, 62, 48, 1.7, true, true);
    // 3 rugged granite companion rocks with matching coarse 2x2 relief
    drawPixelBoulder(ctx, 332, 544, 22, 15, 3.2, true, false);
    drawPixelBoulder(ctx, 302, 558, 18, 12, 5.1, false, false);
    drawPixelBoulder(ctx, 356, 554, 14, 10, 7.4, false, false);
    ctx.restore();
  }

  // ==========================================================================
  // 3. Rough Granite Cobblestone Cairns (Varde) — Coarse 2x2 Granite Pitting
  //    + Warm #e2c08c Upper-Right Sunset Rim (ZERO smooth pancake discs!)
  // ==========================================================================
  function drawPixelCobble(ctx, cx, cy, rx, ry, seed) {
    const x0 = snap2(cx - rx - 4);
    const x1 = snap2(cx + rx + 4);
    const y0 = snap2(cy - ry - 4);
    const y1 = snap2(cy + ry + 4);

    for (let y = y0; y <= y1; y += 2) {
      for (let x = x0; x <= x1; x += 2) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const ang = Math.atan2(dy, dx);
        const bump = Math.cos(ang * 3 + seed) * 0.10 + Math.sin(ang * 5 - seed) * 0.06;
        const n = fbm2(x * 0.16 + seed * 3.1, y * 0.16 - seed * 2.3);
        const pit = vnoise(x * 0.34 + seed, y * 0.34 + seed);
        const r = Math.hypot(dx, dy * 1.06) + bump + (n - 0.5) * 0.24;

        if (r <= 0.96) {
          const lit = dx * 0.48 - dy * 0.56 + 0.44 + (n - 0.5) * 0.34 + (pit - 0.5) * 0.24;
          if (lit > 0.80) ctx.fillStyle = '#e2c08c';      // warm sunset granite highlight
          else if (lit > 0.62) ctx.fillStyle = '#c4a882'; // sunlit granite
          else if (lit > 0.44) ctx.fillStyle = '#8e8274'; // mid granite
          else if (lit > 0.26) ctx.fillStyle = '#5e5652'; // rough shadow facet
          else if (lit > 0.12) ctx.fillStyle = '#3c3638'; // deep underside
          else ctx.fillStyle = '#262126';                 // dark stone crevice
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }

  function drawCairns(ctx) {
    ctx.save();

    // Foreground Hero Cairn (x=125, y=545..645) — 7 rugged granite cobblestones
    drawCastShadow(ctx, 122, 646, 98, 60);
    drawPixelCobble(ctx, 125, 638, 44, 16, 11);
    drawPixelCobble(ctx, 124, 618, 37, 15, 12);
    drawPixelCobble(ctx, 127, 599, 30, 13, 13);
    drawPixelCobble(ctx, 124, 583, 25, 12, 14);
    drawPixelCobble(ctx, 126, 569, 20, 10, 15);
    drawPixelCobble(ctx, 125, 557, 14,  8, 16);
    drawPixelCobble(ctx, 125, 548,  9,  6, 17);

    // Mid-ground Cliff Ledge Cairn (x=45..80, y=272..312)
    drawCastShadow(ctx, 58, 310, 32, 18);
    drawPixelCobble(ctx, 60, 306, 13, 5, 21);
    drawPixelCobble(ctx, 60, 297, 11, 5, 22);
    drawPixelCobble(ctx, 61, 289,  9, 4, 23);
    drawPixelCobble(ctx, 60, 282,  7, 4, 24);
    drawPixelCobble(ctx, 61, 276,  5, 3, 25);

    ctx.restore();
  }

  // ==========================================================================
  // 4. Muted Dusty Rose-Purple Highland Heather & Backlit Olive Scrub
  // ==========================================================================
  function drawMutedHeatherPatch(ctx, cx, cy, rx, ry, seed) {
    for (let y = cy - ry; y <= cy + ry; y += 2) {
      if (y >= 720) continue;
      for (let x = cx - rx; x <= cx + rx; x += 2) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const r2 = dx * dx + dy * dy;
        const n = hash2(x * 3 + seed, y * 5 - seed);
        if (r2 < 0.85 + (n - 0.5) * 0.45) {
          if (n > 0.84) ctx.fillStyle = '#a6687e';
          else if (n > 0.70) ctx.fillStyle = '#8a4e68';
          else if (n > 0.56) ctx.fillStyle = '#5c3548';
          else if (n > 0.28) ctx.fillStyle = '#364026';
          else ctx.fillStyle = '#252d1c';
          ctx.fillRect(snap2(x), snap2(y), 2, 2);
        }
      }
    }
  }

  function drawBacklitScrub(ctx) {
    ctx.save();
    drawMutedHeatherPatch(ctx,  44, 686, 36, 20, 301);
    drawMutedHeatherPatch(ctx, 102, 700, 30, 16, 302);
    drawMutedHeatherPatch(ctx, 352, 672, 34, 20, 304);
    drawMutedHeatherPatch(ctx, 404, 694, 28, 16, 305);

    const scrubCenters = [
      [338, 616, 24, 24, 401],
      [366, 602, 26, 28, 402],
      [392, 622, 22, 22, 403],
      [318, 632, 18, 16, 404]
    ];
    for (let i = 0; i < scrubCenters.length; i++) {
      const sc = scrubCenters[i];
      const cx = sc[0], cy = sc[1], rx = sc[2], ry = sc[3], sd = sc[4];
      for (let y = cy - ry; y <= cy + ry; y += 2) {
        for (let x = cx - rx; x <= cx + rx; x += 2) {
          const dx = (x - cx) / rx;
          const dy = (y - cy) / ry;
          const r2 = dx * dx + dy * dy;
          const n = hash2(x * 3 + sd, y * 5 + sd);
          if (r2 < 0.84 + (n - 0.5) * 0.50) {
            const rim = (dx > 0.22 || dy < -0.25);
            if (rim && n > 0.62) ctx.fillStyle = n > 0.84 ? '#bfb458' : '#8e8a3e';
            else if (n > 0.45) ctx.fillStyle = '#5e6a30';
            else if (n > 0.24) ctx.fillStyle = '#3b4926';
            else ctx.fillStyle = '#242e1d';
            ctx.fillRect(snap2(x), snap2(y), 2, 2);
          }
        }
      }
      ctx.fillStyle = '#a89c52';
      for (let b = 0; b < 3; b++) {
        const bx = cx - 8 + b * 8;
        const by = cy - ry + 4;
        ctx.fillRect(snap2(bx), snap2(by - 8), 2, 8);
        ctx.fillRect(snap2(bx + 2), snap2(by - 12), 2, 4);
      }
    }
    ctx.restore();
  }

  // ==========================================================================
  // 5. Weathered Timber Trail Signpost (x=215..325, y=345..425)
  // ==========================================================================
  function drawSignpost(ctx) {
    ctx.save();
    drawCastShadow(ctx, 270, 422, 62, 14);

    ctx.fillStyle = '#3d2c1e';
    ctx.fillRect(264, 354, 12, 70);
    ctx.fillStyle = '#6e543a';
    ctx.fillRect(266, 354, 8, 70);
    ctx.fillStyle = '#9a7852';
    ctx.fillRect(270, 354, 4, 70);
    ctx.fillStyle = '#d6ae76';
    ctx.fillRect(274, 354, 2, 68);
    ctx.fillStyle = '#4a3828';
    ctx.fillRect(268, 364, 2, 18);
    ctx.fillRect(270, 392, 2, 22);

    fillPoly(ctx, [[218, 368], [308, 354], [324, 364], [310, 378], [220, 392]], '#3d2c1e');
    fillPoly(ctx, [[220, 370], [307, 356], [321, 364], [309, 376], [222, 390]], '#6e5238');
    fillPoly(ctx, [[220, 370], [307, 356], [321, 364], [307, 360], [220, 373]], '#c89e68');
    ctx.fillStyle = '#58402b';
    ctx.fillRect(226, 381, 78, 1);
    ctx.fillRect(234, 374, 74, 1);

    ctx.translate(226, 381);
    ctx.rotate(-0.145);
    ctx.font = 'bold 9px monospace';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2d1e14';
    ctx.fillText('PREIKESTOLEN · 604m', 1, 1);
    ctx.fillStyle = '#fff4d8';
    ctx.fillText('PREIKESTOLEN · 604m', 0, 0);
    ctx.restore();
  }

  // ==========================================================================
  // 6. Master-Finish 16-bit Static Hikers
  //    - Foreground 2 preserved cleanly at (96, 530) & (148, 522)
  //    - Cliff-edge seated 5 (esp. rightmost 3 at x=668..722) with relaxed
  //      curved forward-hunched backs, round shoulders & #f7d08a rimlight
  // ==========================================================================
  function drawOrganicStandingHiker(ctx, cfg) {
    const x = Math.round(cfg.x);
    const y = Math.round(cfg.y);
    const s = cfg.scale || 1.0;
    const stride = cfg.stride || 0;

    drawCastShadow(ctx, x, y, Math.round(70 * s), Math.round(18 * s));

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    if (cfg.poles) {
      ctx.strokeStyle = '#36302e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11, -35);
      ctx.lineTo(-16, 2);
      ctx.moveTo(11, -34);
      ctx.lineTo(15, 1);
      ctx.stroke();
    }

    const lkX = -2.5 - stride * 0.40;
    const lfX = -6.5 - stride * 1.25;
    fillPoly(ctx, [
      [-6, -32], [-1, -32], [lkX + 2.5, -17], [lfX + 3, -6], [lfX - 2.5, -6], [lkX - 3, -17]
    ], cfg.pantsDark || '#262930');
    fillPoly(ctx, [
      [-4, -32], [-1, -32], [lkX + 2.5, -17], [lfX + 2.5, -6], [lfX, -6], [lkX, -17]
    ], cfg.pants || '#383d46');
    ctx.fillStyle = '#1e2028';
    ctx.fillRect(Math.round(lkX - 2), -18, 4, 1.5);
    fillPoly(ctx, [[lfX - 3, -6], [lfX + 3, -6], [lfX + 5.5, 0], [lfX - 4, 0]], '#3b2b22');

    const rkX = 6.5 + stride * 0.95;
    const rfX = 4.0 + stride * 1.15;
    fillPoly(ctx, [
      [0, -32], [6, -32], [rkX + 3, -17], [rfX + 3, -6], [rfX - 2, -6], [rkX - 2.5, -17]
    ], cfg.pants || '#383d46');
    fillPoly(ctx, [
      [4, -32], [6, -32], [rkX + 3, -17], [rfX + 3, -6], [rfX + 1, -6], [rkX + 1, -17]
    ], '#a49078');
    ctx.fillStyle = '#22262e';
    ctx.fillRect(Math.round(rkX - 1), -18, 4, 1.5);
    fillPoly(ctx, [[rfX - 2, -6], [rfX + 4, -6], [rfX + 7.5, 0], [rfX - 2, 0]], '#4a3528');

    fillPoly(ctx, [[-7, -56], [7, -56], [9, -48], [7, -30], [-7, -30], [-9, -48]], cfg.jacketShade);
    fillPoly(ctx, [[-5, -56], [6, -56], [8, -48], [6, -31], [-4, -31], [-6, -48]], cfg.jacket);
    fillPoly(ctx, [[-1, -56], [6, -56], [8, -48], [6, -32], [1, -32]], cfg.jacketHi);
    ctx.fillStyle = cfg.jacketShade;
    ctx.fillRect(-5, -36, 10, 1.5);
    ctx.fillRect(-4, -44, 7, 1.2);
    fillPoly(ctx, [[4.5, -56], [7.2, -55], [9.4, -47], [7.2, -31], [4.8, -31], [7.0, -47]], '#f7d08a');

    fillPoly(ctx, [[-8, -53], [-5, -52], [-10, -42], [-12, -35], [-9, -34], [-7, -42]], cfg.jacketShade);
    fillEllipse(ctx, -11, -34, 2.2, 2.2, cfg.skin || '#e6b892');
    fillPoly(ctx, [[6, -53], [9, -52], [12, -42], [13, -35], [10, -34], [9, -42]], cfg.jacketHi);
    fillPoly(ctx, [[8, -52], [9.5, -51], [12.5, -41], [13, -35], [11.5, -35]], '#f7d08a');
    fillEllipse(ctx, 11.5, -34, 2.2, 2.2, cfg.skin || '#f0c6a0');

    if (cfg.pack) {
      if (cfg.packSide === 'back') {
        fillEllipse(ctx, -0.5, -45, 9.6, 13.4, cfg.packShade || '#223240');
        fillEllipse(ctx, 0.8, -45, 8.0, 11.6, cfg.pack);
        fillEllipse(ctx, 3.0, -47, 4.4, 7.6, cfg.packHi || '#50687e');
        fillPoly(ctx, [[-7, -57], [7, -57], [8, -51], [-7, -51]], cfg.packAccent || '#9c8668');
        fillPoly(ctx, [[-5, -58.5], [6, -58.5], [7, -55], [-5, -55]], '#ecd2a4');
        fillPoly(ctx, [[-8, -46], [-5, -46], [-5, -36], [-8, -36]], cfg.packShade || '#223240');
        fillPoly(ctx, [[6, -46], [9, -46], [9, -36], [6, -36]], cfg.pack);
        ctx.fillStyle = '#1c242c';
        ctx.fillRect(-7, -38, 15, 2.5);
        ctx.fillRect(-6, -48, 13, 1.5);
        ctx.fillStyle = '#f7d08a';
        ctx.fillRect(7.2, -54, 2.0, 16);
      } else {
        const px = cfg.packSide === 'left' ? -8.5 : 7.5;
        fillEllipse(ctx, px, -46, 5.4, 11.4, cfg.packShade || '#223240');
        fillEllipse(ctx, px + (cfg.packSide === 'left' ? 1 : -1), -46, 4.2, 9.8, cfg.pack);
        ctx.fillStyle = cfg.packAccent || '#9c8668';
        ctx.fillRect(px - 3, -55, 6, 3);
        ctx.fillStyle = cfg.packShade || '#223240';
        ctx.fillRect(-4, -54, 2, 16);
      }
    }

    ctx.fillStyle = cfg.skin || '#e6b892';
    ctx.fillRect(-2.5, -60, 5, 4);
    fillEllipse(ctx, 0, -65, 5.2, 5.6, cfg.skin || '#e6b892');

    if (cfg.hat) {
      fillEllipse(ctx, 0, -68.5, 5.6, 3.8, cfg.hat);
      fillEllipse(ctx, 1, -69.5, 3.6, 2.2, cfg.hatHi || cfg.hat);
    } else {
      fillEllipse(ctx, -0.5, -67.5, 5.6, 4.6, cfg.hair || '#4a382c');
      fillEllipse(ctx, 1.5, -68.5, 3.4, 2.6, cfg.hairHi || '#7c5c44');
    }
    fillPoly(ctx, [[3.4, -69], [5.6, -67], [5.4, -62], [3.6, -61]], '#f7d08a');

    ctx.restore();
  }

  function drawOrganicSeatedHiker(ctx, cfg) {
    const x = Math.round(cfg.x);
    const y = Math.round(cfg.y);
    const s = cfg.scale || 0.78;
    const hunch = cfg.hunch || 1.0;

    drawCastShadow(ctx, x - 4, y + 2, Math.round(54 * s), Math.round(18 * s));

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    if (cfg.legs === 'right') {
      fillPoly(ctx, [[-6, -6], [6, -16], [12, -14], [16, -2], [11, 0], [6, -9], [-5, 1]], cfg.pants || '#363c46');
      fillPoly(ctx, [[3, -15], [10, -13], [14, -3], [11, -2]], '#646c78');
      fillPoly(ctx, [[10, -2], [18, 0], [17, 3], [9, 2]], '#3e2d24');
    } else if (cfg.legs === 'dangle') {
      fillPoly(ctx, [[-7, -7], [8, -9], [13, -5], [14, 9], [8, 10], [6, -2], [-7, 0]], cfg.pants || '#343a44');
      fillPoly(ctx, [[2, -6], [7, -6], [9, 7], [4, 8]], '#262b34');
      fillPoly(ctx, [[8, 8], [15, 8], [16, 12], [8, 12]], '#3a2a22');
      fillPoly(ctx, [[3, 6], [8, 7], [9, 10], [3, 10]], '#2c201a');
    } else {
      fillPoly(ctx, [[-7, -7], [7, -12], [11, -1], [4, 2], [-7, 0]], cfg.pants || '#383e4a');
      fillPoly(ctx, [[5, -2], [12, 0], [10, 3], [4, 2]], '#443228');
    }

    // Relaxed curved forward-hunched back & round shoulders gazing out over fjord
    const lean = 2.6 * hunch;
    fillPoly(ctx, [
      [-10, -14], [-9.5, -23], [-3.5 + lean * 0.4, -29], [4.5 + lean, -28],
      [11 + lean * 0.8, -20], [7, -6], [-6, -5]
    ], cfg.jacketShade);
    fillPoly(ctx, [
      [-8, -14], [-7, -23], [-2 + lean * 0.4, -28.5], [4 + lean, -28],
      [10 + lean * 0.8, -20], [6, -6], [-4, -6]
    ], cfg.jacket);
    // Rounded shoulder dome & sunlit upper back
    fillEllipse(ctx, 1.5 + lean * 0.6, -24.5, 6.2, 4.6, cfg.jacketHi);
    fillPoly(ctx, [
      [3.5 + lean, -28], [6.5 + lean, -27], [11.2 + lean * 0.8, -19],
      [7.2, -7], [5.0, -7], [8.8 + lean * 0.8, -19]
    ], '#f7d08a');

    // Forward-resting arm bracing on knee
    fillPoly(ctx, [[4 + lean * 0.7, -22], [8 + lean * 0.7, -21], [13.5, -11], [9.5, -10]], cfg.jacketHi);
    fillEllipse(ctx, 11.5, -10.5, 2.0, 1.8, cfg.skin || '#e8bc96');

    // Natural head & hair leaned forward toward the sunset horizon
    fillEllipse(ctx, 4.6 + lean, -33.2, 4.7, 4.9, cfg.skin || '#e8bc96');
    fillEllipse(ctx, 3.2 + lean, -35.6, 5.2, 3.8, cfg.hair || '#4a382c');
    fillPoly(ctx, [
      [7.0 + lean, -36.2], [9.2 + lean, -34.2], [8.8 + lean, -30.2], [7.0 + lean, -30.2]
    ], '#f7d08a');

    ctx.restore();
  }

  function drawStaticHikers(ctx) {
    // Foreground Hiker 1 & 2 (preserved intact at 96,530 & 148,522)
    drawOrganicStandingHiker(ctx, {
      x: 96, y: 530, scale: 1.06, stride: 4.5, poles: true,
      jacket: '#b84834', jacketHi: '#d4644c', jacketShade: '#7a2c20',
      pack: '#364d62', packHi: '#526e88', packShade: '#223342', packAccent: '#c49c66', packSide: 'back',
      pants: '#383b42', pantsDark: '#26282e', hat: '#465462', hatHi: '#627484'
    });
    drawOrganicStandingHiker(ctx, {
      x: 148, y: 522, scale: 1.00, stride: 3.0, poles: true,
      jacket: '#46586b', jacketHi: '#c89646', jacketShade: '#2d3946',
      pack: '#424c56', packHi: '#5e6b78', packShade: '#2a323a', packAccent: '#d4a24e', packSide: 'back',
      pants: '#343b44', pantsDark: '#242930', hair: '#c49b52', hairHi: '#e4be72'
    });

    // Mid-left rocky gap hiker
    drawOrganicStandingHiker(ctx, {
      x: 184, y: 470, scale: 0.52, stride: 2, poles: false,
      jacket: '#a84232', jacketHi: '#c85e48', jacketShade: '#6e281e',
      pack: '#3a4652', packShade: '#242c34', packSide: 'left',
      pants: '#343840', pantsDark: '#22262c', hair: '#3e322a'
    });

    // Plateau entry hiker
    drawOrganicStandingHiker(ctx, {
      x: 364, y: 486, scale: 0.88, stride: 4, poles: false,
      jacket: '#c6903a', jacketHi: '#deb05a', jacketShade: '#885e20',
      pack: '#384654', packShade: '#242e38', packSide: 'left',
      pants: '#363b44', pantsDark: '#252930', hair: '#4a382c'
    });

    // Plateau center standing hiker
    drawOrganicStandingHiker(ctx, {
      x: 544, y: 434, scale: 0.90, stride: 0, poles: false,
      jacket: '#9c4a36', jacketHi: '#c0664a', jacketShade: '#642c20',
      pack: '#3a4450', packShade: '#252c34', packSide: 'left',
      pants: '#32363e', pantsDark: '#22252b', hat: '#5c4034', hatHi: '#7e5846'
    });

    // Cliff-edge seated 5 hikers (relaxed hunched posture, especially rightmost 3!)
    drawOrganicSeatedHiker(ctx, {
      x: 572, y: 430, scale: 0.80, legs: 'right', hunch: 0.9,
      jacket: '#c4643c', jacketHi: '#e08456', jacketShade: '#843c22',
      pants: '#364454', hair: '#b88c4e'
    });
    drawOrganicSeatedHiker(ctx, {
      x: 616, y: 414, scale: 0.74, legs: 'right', hunch: 1.0,
      jacket: '#486078', jacketHi: '#6884a0', jacketShade: '#2e4052',
      pants: '#32363e', hair: '#3e322a'
    });
    drawOrganicSeatedHiker(ctx, {
      x: 668, y: 420, scale: 0.78, legs: 'dangle', hunch: 1.25,
      jacket: '#7c909c', jacketHi: '#a2b4be', jacketShade: '#4e5e68',
      pants: '#343a44', hair: '#4c3a2e'
    });
    drawOrganicSeatedHiker(ctx, {
      x: 696, y: 424, scale: 0.78, legs: 'dangle', hunch: 1.35,
      jacket: '#c45834', jacketHi: '#e2784e', jacketShade: '#82341c',
      pants: '#363b44', hair: '#6a4a34'
    });
    drawOrganicSeatedHiker(ctx, {
      x: 722, y: 426, scale: 0.78, legs: 'dangle', hunch: 1.20,
      jacket: '#3c4c60', jacketHi: '#5c728c', jacketShade: '#263240',
      pants: '#2e323a', hair: '#3a2e28'
    });

    // Resting daypack on sunlit granite
    drawCastShadow(ctx, 634, 444, 24, 12);
    fillEllipse(ctx, 633, 440, 9, 6, '#2d3640');
    fillEllipse(ctx, 634, 439, 7, 4.5, '#485a6a');
    ctx.fillStyle = '#e8c484';
    ctx.fillRect(639, 437, 3, 5);
  }

  function renderPass3(ctx, mask, cfg, kits) {
    drawTwinWaterfalls(ctx);
    drawFacetedMossyBoulder(ctx);
    drawCairns(ctx);
    drawBacklitScrub(ctx);
    drawSignpost(ctx);
    drawStaticHikers(ctx);
    ctx.globalAlpha = 1;
  }

  PixelCity.SceneComposer.defineBackdrop('preikestolen', function (composer, cfg, kits) {
    composer.pass(1, 'sky_water', function (ctx, mask, c, k) {
      if (PixelCity.PreikestolenPasses && PixelCity.PreikestolenPasses.pass1) {
        PixelCity.PreikestolenPasses.pass1(ctx, mask, c, k);
      }
    });

    composer.pass(2, 'mountains_plateau', function (ctx, mask, c, k) {
      if (PixelCity.PreikestolenPasses && PixelCity.PreikestolenPasses.pass2) {
        PixelCity.PreikestolenPasses.pass2(ctx, mask, c, k);
      }
    });

    composer.pass(3, 'details_props', function (ctx, mask, c, k) {
      renderPass3(ctx, mask, c, k);
    });
  });
})(window);
