/* ==========================================================================
   PixelCity Engine — kits/arch-kit.js (City-Agnostic)
   Reusable 16-Bit Skylines, Commercial Buildings, Residential Houses,
   Apartment Blocks, Multi-Style Bridges & Street Furniture Kit
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity = global.PixelCity || {};

  const ArchKit = {
    drawDistantSkyline(ctx, opts) {
      if (!ctx) return;
      const MathUtils = PixelCity.MathUtils;
      const o = opts || {};
      const x0 = typeof o.x0 === 'number' ? Math.round(o.x0) : 0;
      const x1 = typeof o.x1 === 'number' ? Math.round(o.x1) : 800;
      const step = Math.max(4, Math.round(o.step || 8));
      const baseY = typeof o.baseY === 'number' ? Math.round(o.baseY) : 225;
      const minH = typeof o.minH === 'number' ? o.minH : 8;
      const maxH = typeof o.maxH === 'number' ? o.maxH : 38;
      const rangeH = Math.max(2, maxH - minH);
      const seed = typeof o.seed === 'number' ? o.seed : 201;
      const shadeCol = o.shadeCol || '#8b9188';
      const litCol = o.litCol || '#aeb3a6';
      const windowCol = o.windowCol || '#f2d99b';
      const windowProb = typeof o.windowProb === 'number' ? o.windowProb : 0.48;

      for (let x = x0; x < x1; x += step) {
        const r = MathUtils.hash2D(x * 3, seed);
        const h = Math.floor(minH + r * r * rangeH);
        const w = Math.max(4, step - 3 + (Math.abs(x) % Math.max(2, Math.floor(step * 0.75))));
        const y = baseY - h;

        ctx.fillStyle = shadeCol;
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = litCol;
        ctx.fillRect(x, y, Math.max(2, w - 2), h);

        if (h > 15 && MathUtils.hash2D(x * 7 + 5, seed + 13) < windowProb) {
          ctx.fillStyle = windowCol;
          ctx.fillRect(x + 1, y + 3, 1, 1);
          ctx.fillRect(x + 1, y + 8, 1, 1);
          if (h > 24 && w >= 7) {
            ctx.fillRect(x + 3, y + 13, 1, 1);
          }
        }
      }
    },

    drawCommercialBuilding(ctx, spec) {
      if (!ctx || !spec) return;
      const x = Math.round(spec.x);
      const baseY = Math.round(spec.baseY);
      const w = Math.max(16, Math.round(spec.w));
      const h = Math.max(20, Math.round(spec.h));
      const ty = baseY - h;
      const sideW = Math.max(5, Math.floor(w * 0.22));
      const frontW = w - sideW;

      const outline = spec.outline || '#1e1916';
      const wall = spec.wall || '#c7b8a1';
      const shade = spec.shade || '#857a6b';
      const roof = spec.roof || '#45545c';
      const rimCol = spec.rimCol || '#ded2be';
      const windowCol = spec.windowCol || '#fae09e';
      const glassCol = spec.glassCol || '#8cc4c2';
      const doorCol = spec.doorCol || '#475c63';
      const sign1 = spec.sign1 || null;
      const sign2 = spec.sign2 || null;
      const isGlass = !!spec.isGlass;
      const rooftopBillboard = spec.rooftopBillboard !== undefined ? !!spec.rooftopBillboard : !!sign1;

      // Crisp 1px outer silhouette, sunlit front wall, shaded 3/4 right side, flat roof
      ctx.fillStyle = outline;
      ctx.fillRect(x - 1, ty - 1, w + 2, h + 1);
      ctx.fillStyle = wall;
      ctx.fillRect(x, ty + 4, frontW, h - 4);
      ctx.fillStyle = shade;
      ctx.fillRect(x + frontW, ty + 4, sideW, h - 4);
      ctx.fillStyle = roof;
      ctx.fillRect(x, ty, w, 5);
      ctx.fillStyle = rimCol;
      ctx.fillRect(x, ty, frontW, 1);

      // Curtain-wall glass bands or punched commercial window grid
      if (isGlass) {
        for (let wy = ty + 10; wy < baseY - 12; wy += 9) {
          ctx.fillStyle = glassCol;
          ctx.fillRect(x + 3, wy, Math.max(4, frontW - 6), 5);
          ctx.fillStyle = windowCol;
          ctx.fillRect(x + 5, wy + 1, Math.max(4, frontW - 14), 3);
        }
      } else {
        for (let wy = ty + 12; wy < baseY - 12; wy += 9) {
          ctx.fillStyle = windowCol;
          for (let wx = x + 4; wx < x + frontW - 6; wx += 9) {
            ctx.fillRect(wx, wy, 6, 5);
          }
        }
      }

      // Rooftop steel billboard frame or compact mechanical penthouse
      if (rooftopBillboard && frontW >= 18) {
        const bbW = Math.max(10, frontW - 10);
        ctx.fillStyle = '#2d363b';
        ctx.fillRect(x + 4, ty - 5, bbW, 5);
        ctx.fillStyle = sign1 || windowCol;
        ctx.fillRect(x + 5, ty - 4, Math.max(6, bbW - 2), 3);
        ctx.fillStyle = '#fff5d6';
        ctx.fillRect(x + 7, ty - 3, Math.max(4, bbW - 8), 1);
      } else if (frontW >= 16) {
        ctx.fillStyle = '#3b454a';
        ctx.fillRect(x + 4, ty - 4, 8, 4);
        ctx.fillStyle = '#8b9699';
        ctx.fillRect(x + 5, ty - 3, 5, 2);
      }

      // Recessed ground-floor showcase window & entrance doorway
      if (frontW >= 12) {
        ctx.fillStyle = '#241c18';
        ctx.fillRect(x + 3, baseY - 12, frontW - 6, 11);
        ctx.fillStyle = '#ffe5a3';
        ctx.fillRect(x + 4, baseY - 11, frontW - 8, 9);
        ctx.fillStyle = doorCol;
        ctx.fillRect(x + Math.floor(frontW * 0.5) - 2, baseY - 10, 4, 8);
      }

      // Optional striped shop awning above ground-floor showcase
      if (spec.awningCols && spec.awningCols.length > 0 && frontW >= 14) {
        const aw0 = spec.awningCols[0];
        const aw1 = spec.awningCols[1] || '#fff5e0';
        const awW = frontW - 4;
        for (let ax = 0; ax < awW; ax += 4) {
          ctx.fillStyle = ((ax >> 2) & 1) === 0 ? aw0 : aw1;
          ctx.fillRect(x + 2 + ax, baseY - 15, Math.min(4, awW - ax), 4);
        }
      }

      // Horizontal facade signboard with pixel lettering specks
      if (sign1 && frontW >= 14) {
        ctx.fillStyle = '#1f1814';
        ctx.fillRect(x + 3, ty + 6, frontW - 6, 6);
        ctx.fillStyle = sign1;
        ctx.fillRect(x + 4, ty + 7, frontW - 8, 4);
        ctx.fillStyle = '#fff8e3';
        for (let lx = x + 6; lx < x + frontW - 6; lx += 4) {
          ctx.fillRect(lx, ty + 8, 2, 2);
        }
      }

      // Optional protruding vertical neon blade sign
      if (sign2) {
        const bladeH = Math.min(22, Math.max(10, h - 14));
        const bladeX = spec.bladeSide === 'right' ? x + w : x - 7;
        ctx.fillStyle = '#1f1814';
        ctx.fillRect(bladeX, ty + 10, 7, bladeH);
        ctx.fillStyle = sign2;
        ctx.fillRect(bladeX + 1, ty + 11, 5, bladeH - 2);
        ctx.fillStyle = '#1f1814';
        for (let ly = ty + 13; ly < ty + 10 + bladeH - 3; ly += 4) {
          ctx.fillRect(bladeX + 2, ly, 3, 1);
        }
      }
    },

    drawResidentialHouse(ctx, spec) {
      if (!ctx || !spec) return;
      const DrawUtils = PixelCity.DrawUtils;
      const x = Math.round(spec.x);
      const baseY = Math.round(spec.baseY);
      const w = Math.max(12, Math.round(spec.w));
      const h = Math.max(14, Math.round(spec.h));
      const ty = baseY - h;
      const sw = Math.max(3, Math.floor(w * 0.24));
      const fw = w - sw;

      const outline = spec.outline || '#1e1916';
      const wall = spec.wall || '#c7b59b';
      const shade = spec.shade || '#877a68';
      const roof = spec.roof || '#4e6948';
      const rimCol = spec.rimCol || '#dfd2be';
      const windowWarm = spec.windowWarm || '#fae09e';
      const windowCool = spec.windowCool || '#9ec2c0';
      const doorCol = spec.doorCol || '#e0a656';
      const style = spec.style || 'flat';

      // Body outline + sunlit front + shaded 3/4 right face
      ctx.fillStyle = outline;
      ctx.fillRect(x - 1, ty - 1, w + 2, h + 1);
      ctx.fillStyle = wall;
      ctx.fillRect(x, ty + 4, fw, h - 4);
      ctx.fillStyle = shade;
      ctx.fillRect(x + fw, ty + 4, sw, h - 4);

      // Roof treatment
      if (style === 'gable') {
        const peakX = x + Math.floor(w * 0.5);
        ctx.fillStyle = outline;
        DrawUtils.fillPoly(ctx, [[x - 1, ty + 5], [peakX, ty - 4], [x + w + 1, ty + 5]]);
        ctx.fillStyle = roof;
        DrawUtils.fillPoly(ctx, [[x, ty + 5], [peakX, ty - 3], [x + w, ty + 5]]);
      } else if (style === 'mansard') {
        ctx.fillStyle = outline;
        DrawUtils.fillPoly(ctx, [[x - 1, ty + 5], [x + 3, ty - 5], [x + w - 3, ty - 5], [x + w + 1, ty + 5]]);
        ctx.fillStyle = roof;
        DrawUtils.fillPoly(ctx, [[x, ty + 4], [x + 4, ty - 4], [x + w - 4, ty - 4], [x + w, ty + 4]]);
        // Central mansard dormer window
        if (fw >= 10) {
          const dx = x + Math.floor(fw * 0.5) - 2;
          ctx.fillStyle = outline;
          ctx.fillRect(dx - 1, ty - 3, 6, 5);
          ctx.fillStyle = windowWarm;
          ctx.fillRect(dx, ty - 2, 4, 3);
        }
      } else {
        ctx.fillStyle = roof;
        ctx.fillRect(x, ty, w, 4);
        ctx.fillStyle = rimCol;
        ctx.fillRect(x, ty, fw, 1);

        if (style === 'rooftopLights') {
          ctx.fillStyle = '#1f1814';
          ctx.fillRect(x + 1, ty - 5, 1, 5);
          ctx.fillRect(x + fw - 1, ty - 5, 1, 5);
          ctx.fillStyle = '#ffe599';
          for (let lx = x + 3; lx < x + fw - 1; lx += 3) {
            ctx.fillRect(lx, ty - 4 + (lx & 1), 2, 1);
          }
        } else {
          // Compact rooftop water tank or AC unit
          ctx.fillStyle = roof;
          ctx.fillRect(x + 2, ty - 3, 4, 3);
        }
      }

      // Cozy framed windows
      for (let wy = ty + 7; wy < baseY - 5; wy += 6) {
        ctx.fillStyle = '#33241c';
        ctx.fillRect(x + 2, wy, Math.max(4, fw - 4), 4);
        ctx.fillStyle = ((x + wy) % 3 === 0) ? windowCool : windowWarm;
        ctx.fillRect(x + 3, wy + 1, Math.max(2, Math.floor((fw - 6) * 0.45)), 2);
        if (fw >= 14) {
          ctx.fillRect(x + fw - 6, wy + 1, 3, 2);
        }
      }

      // Front door with warm doorway glow
      ctx.fillStyle = '#291c15';
      ctx.fillRect(x + 2, baseY - 5, 4, 5);
      ctx.fillStyle = doorCol;
      ctx.fillRect(x + 3, baseY - 4, 2, 4);
    },

    drawApartmentBlock(ctx, spec) {
      if (!ctx || !spec) return;
      const MathUtils = PixelCity.MathUtils;
      const x = Math.round(spec.x);
      const y = Math.round(spec.y);
      const w = Math.max(16, Math.round(spec.w));
      const h = Math.max(20, Math.round(spec.h));
      const topY = y - h;
      const sideW = Math.max(6, Math.floor(w * 0.25));
      const frontW = w - sideW;

      const col = spec.col || '#c7bca8';
      const shade = spec.shade || '#8a8275';
      const outline = spec.outline || '#3b3c36';
      const rimCol = spec.rimCol || '#ebe1cf';
      const windowWarm = spec.windowWarm || '#fae09e';
      const windowCool = spec.windowCool || '#9ec2c0';
      const windowDark = spec.windowDark || '#474c48';
      const isFront = !!spec.isFront;
      const rooftopUnit = spec.rooftopUnit !== undefined ? !!spec.rooftopUnit : true;

      // Outer frame, sunlit front facade, shaded side face
      ctx.fillStyle = outline;
      ctx.fillRect(x - 1, topY - 1, w + 2, h + 1);
      ctx.fillStyle = col;
      ctx.fillRect(x, topY, frontW, h);
      ctx.fillStyle = shade;
      ctx.fillRect(x + frontW, topY, sideW, h);

      // Sunlit rooftop coping ledge & optional mechanical penthouse
      ctx.fillStyle = rimCol;
      ctx.fillRect(x, topY, frontW, 2);
      if (rooftopUnit && frontW >= 18) {
        ctx.fillStyle = '#4f514b';
        ctx.fillRect(x + 5, topY - 5, 11, 5);
        ctx.fillStyle = '#b5aea0';
        ctx.fillRect(x + 6, topY - 4, 7, 4);
        if (w >= 40) {
          ctx.fillStyle = '#6c726d';
          ctx.fillRect(x + frontW - 11, topY - 4, 6, 4);
        }
      }

      // Floor balcony slabs & deterministic window matrix
      const rowStep = isFront ? 6 : 5;
      const colStep = isFront ? 5 : 4;
      const winSize = isFront ? 3 : 2;
      const centerX = x + Math.floor(frontW * 0.5);

      for (let wy = topY + 5; wy < y - 6; wy += rowStep) {
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = '#46443c';
        ctx.fillRect(x + 1, wy + 3, frontW - 2, 1);
        ctx.globalAlpha = 1;

        for (let wx = x + 2; wx < x + frontW - 3; wx += colStep) {
          if (w >= 40 && Math.abs(wx - centerX) < 2) {
            ctx.fillStyle = '#575a54';
            ctx.fillRect(wx, wy, 2, 3);
            continue;
          }
          const hVal = MathUtils.hash2D(wx * 5, wy * 3);
          if (hVal > 0.72) ctx.fillStyle = windowWarm;
          else if (hVal > 0.44) ctx.fillStyle = windowCool;
          else ctx.fillStyle = windowDark;
          ctx.fillRect(wx, wy, winSize, winSize);
        }
      }
    },

    drawBridge(ctx, spec) {
      if (!ctx || !spec) return;
      const DrawUtils = PixelCity.DrawUtils;
      const x1 = Math.round(spec.x1);
      const y1 = Math.round(spec.y1);
      const x2 = Math.round(spec.x2);
      const y2 = Math.round(spec.y2);
      const w = Math.max(4, Math.round(spec.w || 10));
      const piers = Math.max(2, Math.round(spec.piers || 7));
      const style = spec.style || 'girder';
      const deckCol = spec.deckCol || '#b5a894';
      const shadowCol = spec.shadowCol || '#5c5850';
      const highlightCol = spec.highlightCol || '#ebe2d3';
      const trussCol = spec.trussCol || '#69645c';
      const pierLightCol = spec.pierLightCol || '#a89c8a';
      const reflCol = spec.waterReflectionCol || '#2a484c';

      // Support piers & subtle water shadows beneath
      for (let i = 1; i < piers; i++) {
        const t = i / piers;
        const px = Math.round(x1 + (x2 - x1) * t);
        const py = Math.round(y1 + (y2 - y1) * t);
        ctx.fillStyle = shadowCol;
        ctx.fillRect(px - 2, py + 2, 6, 10);
        ctx.fillStyle = pierLightCol;
        ctx.fillRect(px - 1, py + 2, 2, 9);
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = reflCol;
        ctx.fillRect(px - 2, py + 12, 6, 6);
        ctx.globalAlpha = 1;
      }

      // Underside arch ribs for 'arch' bridges
      if (style === 'arch') {
        ctx.strokeStyle = shadowCol;
        ctx.lineWidth = 2;
        for (let i = 0; i < piers; i++) {
          const t0 = i / piers;
          const t1 = (i + 1) / piers;
          const tm = (t0 + t1) * 0.5;
          const ax = Math.round(x1 + (x2 - x1) * t0);
          const ay = Math.round(y1 + (y2 - y1) * t0) + 9;
          const bx = Math.round(x1 + (x2 - x1) * t1);
          const by = Math.round(y1 + (y2 - y1) * t1) + 9;
          const mx = Math.round(x1 + (x2 - x1) * tm);
          const my = Math.round(y1 + (y2 - y1) * tm) + 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(mx, my);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }

      // Main bridge deck: underside shadow, deck surface, sunlit curb highlight
      DrawUtils.drawLineThick(ctx, x1 + 3, y1 + 1, x2 + 3, y2 + 1, w, shadowCol);
      DrawUtils.drawLineThick(ctx, x1, y1, x2, y2, Math.max(2, w - 2), deckCol);
      DrawUtils.drawLineThick(ctx, x1, y1, x2, y2, 1, highlightCol);

      // Steel truss overhead portal frames
      if (style === 'truss') {
        ctx.strokeStyle = trussCol;
        ctx.lineWidth = 1;
        const frames = Math.max(3, piers - 1);
        for (let i = 1; i < frames; i++) {
          const t = i / frames;
          const ax = Math.round(x1 + (x2 - x1) * t);
          const ay = Math.round(y1 + (y2 - y1) * t);
          ctx.beginPath();
          ctx.moveTo(ax - 4, ay);
          ctx.lineTo(ax - 4, ay - 9);
          ctx.lineTo(ax + 4, ay - 9);
          ctx.lineTo(ax + 4, ay);
          ctx.stroke();
        }
      } else if (style === 'suspension') {
        // Twin suspension towers + catenary cables + vertical hangers
        const towerH = Math.max(18, Math.round(spec.towerHeight || 26));
        const tA = 0.28;
        const tB = 0.72;
        const tAx = Math.round(x1 + (x2 - x1) * tA);
        const tAy = Math.round(y1 + (y2 - y1) * tA);
        const tBx = Math.round(x1 + (x2 - x1) * tB);
        const tBy = Math.round(y1 + (y2 - y1) * tB);

        // Main catenary cables (stepped integer segments)
        ctx.strokeStyle = trussCol;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1 - 2);
        ctx.lineTo(tAx, tAy - towerH);
        const midSteps = 8;
        for (let s = 1; s <= midSteps; s++) {
          const u = s / midSteps;
          const sag = Math.sin(u * Math.PI) * Math.round(towerH * 0.58);
          const cx = Math.round(tAx + (tBx - tAx) * u);
          const cy = Math.round(tAy - towerH + (tBy - tAy) * u + sag);
          ctx.lineTo(cx, cy);
        }
        ctx.lineTo(x2, y2 - 2);
        ctx.stroke();

        // Vertical hanger wires along main span
        ctx.fillStyle = trussCol;
        for (let s = 1; s < midSteps; s++) {
          const u = s / midSteps;
          const sag = Math.sin(u * Math.PI) * Math.round(towerH * 0.58);
          const cx = Math.round(tAx + (tBx - tAx) * u);
          const deckY = Math.round(tAy + (tBy - tAy) * u);
          const cableY = Math.round(deckY - towerH + sag);
          if (deckY > cableY) ctx.fillRect(cx, cableY, 1, deckY - cableY);
        }

        // Twin steel/concrete bridge towers
        ctx.fillStyle = shadowCol;
        ctx.fillRect(tAx - 3, tAy - towerH, 6, towerH + 2);
        ctx.fillRect(tBx - 3, tBy - towerH, 6, towerH + 2);
        ctx.fillStyle = highlightCol;
        ctx.fillRect(tAx - 2, tAy - towerH, 2, towerH);
        ctx.fillRect(tBx - 2, tBy - towerH, 2, towerH);
        ctx.fillRect(tAx - 4, tAy - towerH + 4, 8, 2);
        ctx.fillRect(tBx - 4, tBy - towerH + 4, 8, 2);
      }
    },

    drawStreetStall(ctx, x, y, opts) {
      if (!ctx) return;
      const o = opts || {};
      const sx = Math.round(x);
      const sy = Math.round(y);
      const w = Math.max(16, Math.round(o.w || 22));
      const h = Math.max(14, Math.round(o.h || 18));
      const outline = o.outline || '#1e1916';
      const awningCol = o.awningCol || '#d96452';
      const stripeCol = o.stripeCol || '#fff0cc';
      const counterGlow = o.counterGlow || '#fae09e';
      const counterBase = o.counterBase || '#6e4e38';

      // Stall outer frame
      ctx.fillStyle = outline;
      ctx.fillRect(sx, sy, w, h);

      // Striped pitched canvas awning
      const awningH = Math.max(4, Math.floor(h * 0.34));
      ctx.fillStyle = awningCol;
      ctx.fillRect(sx + 1, sy + 1, w - 2, awningH);
      ctx.fillStyle = stripeCol;
      for (let ax = sx + 5; ax < sx + w - 4; ax += 8) {
        ctx.fillRect(ax, sy + 1, Math.min(4, sx + w - 1 - ax), awningH);
      }

      // Warm glowing interior display + lower serving counter apron
      const openH = Math.max(4, h - awningH - 4);
      ctx.fillStyle = counterGlow;
      ctx.fillRect(sx + 2, sy + awningH + 2, w - 4, openH);
      ctx.fillStyle = counterBase;
      ctx.fillRect(sx + 2, sy + h - 3, w - 4, 2);
    },

    drawBench(ctx, x, y, outline) {
      if (!ctx) return;
      const ix = Math.round(x);
      const iy = Math.round(y);
      const isObj = outline && typeof outline === 'object';
      const outCol = isObj ? (outline.outline || '#1e1916') : (outline || '#1e1916');
      const woodLight = isObj ? (outline.woodLight || '#a86b43') : '#a86b43';
      const woodDark = isObj ? (outline.woodDark || '#8a5533') : '#8a5533';
      const legCol = isObj ? (outline.legCol || '#403834') : '#403834';

      // Soft cast ground shadow
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = '#140e0a';
      ctx.fillRect(ix + 3, iy + 8, 22, 5);
      ctx.globalAlpha = 1;

      // Isometric slatted bench frame, backrest/seat slats & legs
      ctx.fillStyle = outCol;
      ctx.fillRect(ix, iy, 24, 11);
      ctx.fillStyle = woodLight;
      ctx.fillRect(ix + 2, iy + 1, 20, 3);
      ctx.fillStyle = woodDark;
      ctx.fillRect(ix + 2, iy + 5, 20, 3);
      ctx.fillStyle = legCol;
      ctx.fillRect(ix + 3, iy + 8, 2, 3);
      ctx.fillRect(ix + 19, iy + 8, 2, 3);
    },

    drawStreetlampPost(ctx, x, y, opts) {
      if (!ctx) return;
      const o = opts || {};
      const ix = Math.round(x);
      const iy = Math.round(y);
      const style = o.style || 'vintage';
      const outline = o.outline || '#1e1916';
      const lampGlow = o.lampGlow || '#ffe599';
      const postCol = o.postCol || '#4a4e4f';

      if (style === 'stoneLantern') {
        const stoneDark = o.stoneDark || '#8f8476';
        const stoneLight = o.stoneLight || '#b8aa98';
        ctx.fillStyle = outline;
        ctx.fillRect(ix - 4, iy - 10, 9, 14);
        ctx.fillStyle = stoneDark;
        ctx.fillRect(ix - 2, iy - 4, 5, 7);
        ctx.fillStyle = stoneLight;
        ctx.fillRect(ix - 3, iy - 9, 7, 3);
        ctx.fillStyle = lampGlow;
        ctx.fillRect(ix - 1, iy - 6, 3, 2);
      } else if (style === 'modern') {
        const armDir = o.armDir === -1 ? -1 : 1;
        ctx.fillStyle = outline;
        ctx.fillRect(ix - 1, iy - 2, 4, 28);
        ctx.fillRect(ix - 2, iy + 24, 6, 2);
        const armX = armDir > 0 ? ix : ix - 8;
        ctx.fillRect(armX, iy - 3, 9, 4);
        ctx.fillStyle = postCol;
        ctx.fillRect(ix, iy, 2, 24);
        ctx.fillRect(armX + 1, iy - 2, 7, 2);
        ctx.fillStyle = lampGlow;
        ctx.fillRect(armDir > 0 ? ix + 3 : ix - 7, iy, 5, 2);
      } else {
        // Classic vintage iron lantern streetlamp post
        ctx.fillStyle = outline;
        ctx.fillRect(ix - 1, iy, 4, 26);
        ctx.fillRect(ix - 3, iy + 23, 8, 3);
        ctx.fillRect(ix - 4, iy - 4, 10, 6);
        ctx.fillStyle = postCol;
        ctx.fillRect(ix, iy + 2, 2, 22);
        ctx.fillStyle = lampGlow;
        ctx.fillRect(ix - 2, iy - 2, 6, 3);
      }
    }
  };

  PixelCity.ArchKit = ArchKit;
})(window);
