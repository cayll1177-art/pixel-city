/* ==========================================================================
   PixelCity Engine — kits/terrain-kit.js (City-Agnostic)
   Reusable 16-Bit Mountains, Cliffs, Retaining Walls, Plazas, Stairs, Roads,
   Railings, Fortress Walls & Masked Ground Detail Scattering
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity = global.PixelCity || {};

  const DEFAULT_ORNAMENT_COLORS = ['#d97360', '#ebca6e', '#6cb0ad', '#d47494', '#8eb56c'];
  const DEFAULT_BLOCKED_TAGS = ['water', 'road', 'plaza', 'building'];

  const TerrainKit = {
    drawMountainLayers(ctx, layers) {
      if (!ctx || !layers || layers.length === 0) return;
      const DrawUtils = PixelCity.DrawUtils;

      for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        DrawUtils.drawMountainRidge(
          ctx,
          Math.round(l.x0),
          Math.round(l.x1),
          Math.round(l.baseY),
          l.amp,
          l.col,
          l.freq,
          l.bottomY
        );
      }
    },

    drawGraniteCliff(ctx, x, y, w, h, palette) {
      if (!ctx || w <= 4 || h <= 4) return;
      const DrawUtils = PixelCity.DrawUtils;
      const p = palette || {};
      const outline = p.outline || '#1e1916';
      const cliffDark = p.cliffDark || '#595248';
      const cliffMid = p.cliffMid || '#7d7468';
      const cliffLight = p.cliffLight || '#a69c8e';
      const moss = p.moss !== undefined ? p.moss : '#49632c';

      const ix = Math.round(x);
      const iy = Math.round(y);
      const iw = Math.round(w);
      const ih = Math.round(h);

      ctx.fillStyle = outline;
      DrawUtils.fillPoly(ctx, [
        [ix, iy + 6],
        [Math.round(ix + iw * 0.3), iy],
        [Math.round(ix + iw * 0.8), iy + 4],
        [ix + iw, iy + ih],
        [ix + 4, iy + ih]
      ]);

      ctx.fillStyle = cliffDark;
      DrawUtils.fillPoly(ctx, [
        [ix + 2, iy + 8],
        [Math.round(ix + iw * 0.3), iy + 2],
        [Math.round(ix + iw * 0.78), iy + 6],
        [ix + iw - 2, iy + ih - 2],
        [ix + 6, iy + ih - 2]
      ]);

      // Faceted vertical rock ledges with sunlit tops and optional moss
      for (let rx = ix + 8; rx < ix + iw - 14; rx += 18) {
        const rh = Math.min(ih - 10, 10 + (rx % 12));
        if (rh <= 2) continue;
        ctx.fillStyle = cliffMid;
        ctx.fillRect(rx, iy + 8, 14, rh);
        ctx.fillStyle = cliffLight;
        ctx.fillRect(rx, iy + 8, 12, 3);
        if (moss) {
          ctx.fillStyle = moss;
          ctx.fillRect(rx + 2, iy + 7, 8, 2);
        }
      }
    },

    drawRetainingWall(ctx, topPts, depth, opts) {
      if (!ctx || !topPts || topPts.length < 2) return;
      const DrawUtils = PixelCity.DrawUtils;
      const o = opts || {};
      const outline = o.outline || '#1e1916';
      const wallCol = o.wallCol || '#9e8d77';
      const shadeCol = o.shadeCol || null;
      const jointCol = o.jointCol || '#7c654e';
      const capCol = o.capCol || null;
      const jointStep = Math.max(4, Math.round(o.jointStep || 10));
      const d = Math.max(4, Math.round(depth || 24));
      const n = topPts.length;

      // Build outer dark silhouette polygon
      const outerPoly = [];
      for (let i = 0; i < n; i++) {
        outerPoly.push([Math.round(topPts[i][0]), Math.round(topPts[i][1]) - 2]);
      }
      for (let i = n - 1; i >= 0; i--) {
        outerPoly.push([Math.round(topPts[i][0]), Math.round(topPts[i][1]) + d + 2]);
      }
      ctx.fillStyle = outline;
      DrawUtils.fillPoly(ctx, outerPoly);

      // Fill inner stone wall segments (supporting optional shaded face after splitIndex)
      const splitIdx = typeof o.splitIndex === 'number' ? o.splitIndex : -1;
      for (let i = 0; i < n - 1; i++) {
        const ax = Math.round(topPts[i][0]);
        const ay = Math.round(topPts[i][1]);
        const bx = Math.round(topPts[i + 1][0]);
        const by = Math.round(topPts[i + 1][1]);
        ctx.fillStyle = (shadeCol && splitIdx >= 0 && i >= splitIdx) ? shadeCol : wallCol;
        DrawUtils.fillPoly(ctx, [
          [ax, ay],
          [bx, by],
          [bx, by + d],
          [ax, ay + d]
        ]);
      }

      // Horizontal masonry mortar courses following top slope
      if (jointCol) {
        ctx.strokeStyle = jointCol;
        ctx.lineWidth = 1;
        for (let off = jointStep; off <= d - 4; off += jointStep) {
          ctx.beginPath();
          ctx.moveTo(Math.round(topPts[0][0]), Math.round(topPts[0][1]) + off);
          for (let i = 1; i < n; i++) {
            ctx.lineTo(Math.round(topPts[i][0]), Math.round(topPts[i][1]) + off);
          }
          ctx.stroke();
        }
      }

      // Optional bright coping edge along the top rim
      if (capCol) {
        DrawUtils.drawStrokePath(ctx, topPts, 2, capCol);
      }
    },

    drawPavedPlaza(ctx, polygon, opts) {
      if (!ctx || !polygon || polygon.length < 3) return;
      const DrawUtils = PixelCity.DrawUtils;
      const MathUtils = PixelCity.MathUtils;
      const o = opts || {};
      const baseCol = o.baseCol || '#c4b299';
      const tileB = o.tileB || null;
      const tileC = o.tileC || null;
      const stepX = Math.max(4, Math.round(o.stepX || 22));
      const stepY = Math.max(4, Math.round(o.stepY || 16));
      const style = o.style || 'isometric';
      const gridCol = o.gridCol || '#a3947f';
      const gridStep = Math.max(6, Math.round(o.gridStep || 20));
      const onClipped = typeof o.onClipped === 'function' ? o.onClipped : null;

      if (o.outlineCol) {
        ctx.strokeStyle = o.outlineCol;
        ctx.lineWidth = o.outlineWidth || 4;
        ctx.beginPath();
        ctx.moveTo(polygon[0][0], polygon[0][1]);
        for (let i = 1; i < polygon.length; i++) {
          ctx.lineTo(polygon[i][0], polygon[i][1]);
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.fillStyle = baseCol;
      DrawUtils.fillPoly(ctx, polygon);

      // Compute tight polygon AABB for clipped pattern generation
      let minX = polygon[0][0];
      let maxX = polygon[0][0];
      let minY = polygon[0][1];
      let maxY = polygon[0][1];
      for (let i = 1; i < polygon.length; i++) {
        const px = polygon[i][0];
        const py = polygon[i][1];
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      }
      minX = Math.floor(minX);
      minY = Math.floor(minY);
      maxX = Math.ceil(maxX);
      maxY = Math.ceil(maxY);

      DrawUtils.clipPoly(ctx, polygon, function () {
        // Optional deterministic stone tile color variation
        if (tileB || tileC) {
          for (let gx = minX; gx < maxX; gx += stepX) {
            for (let gy = minY; gy < maxY; gy += stepY) {
              const h = MathUtils.hash2D(gx, gy);
              if (tileB && h > 0.66) {
                ctx.fillStyle = tileB;
                ctx.fillRect(gx, gy, Math.max(2, stepX - 2), Math.max(2, stepY - 2));
              } else if (tileC && h < 0.25) {
                ctx.fillStyle = tileC;
                ctx.fillRect(gx, gy, Math.max(2, stepX - 4), Math.max(2, stepY - 4));
              }
            }
          }
        }

        // Grid / paving pattern
        if (gridCol && style !== 'none') {
          if (style === 'isometric') {
            const spanY = Math.max(20, maxY - minY);
            const diagDX = spanY * 2;
            ctx.strokeStyle = gridCol;
            ctx.lineWidth = 1;
            for (let k = minX - diagDX; k < maxX + gridStep; k += gridStep) {
              ctx.beginPath();
              ctx.moveTo(k, minY);
              ctx.lineTo(k + diagDX, maxY);
              ctx.stroke();

              ctx.beginPath();
              ctx.moveTo(k, maxY);
              ctx.lineTo(k + diagDX, minY);
              ctx.stroke();
            }
          } else if (style === 'orthogonal') {
            ctx.fillStyle = gridCol;
            for (let gx = minX; gx <= maxX; gx += stepX) {
              ctx.fillRect(gx, minY, 1, maxY - minY);
            }
            for (let gy = minY; gy <= maxY; gy += stepY) {
              ctx.fillRect(minX, gy, maxX - minX, 1);
            }
          } else if (style === 'cobble') {
            const cw = Math.max(6, Math.round(o.cobbleW || 10));
            const ch = Math.max(4, Math.round(o.cobbleH || 6));
            ctx.fillStyle = gridCol;
            let rowIdx = 0;
            for (let gy = minY; gy <= maxY; gy += ch) {
              ctx.fillRect(minX, gy, maxX - minX, 1);
              const xOff = (rowIdx & 1) ? Math.floor(cw * 0.5) : 0;
              for (let gx = minX + xOff; gx <= maxX; gx += cw) {
                ctx.fillRect(gx, gy, 1, ch);
              }
              rowIdx++;
            }
          }
        }

        if (onClipped) onClipped(ctx);
      });
    },

    drawParapetStairs(ctx, x1, y1, x2, y2, width, count, palette) {
      if (!ctx || !count || count <= 0) return;
      const DrawUtils = PixelCity.DrawUtils;
      const p = palette || {};
      const outline = p.outline || '#1e1916';
      const parapetLeft = p.parapetLeft || p.plazaWall || '#9e8d77';
      const parapetRight = p.parapetRight || p.plazaWallDark || '#786958';
      const treadA = p.treadA || p.dirtLight || '#d4c3aa';
      const treadB = p.treadB || p.plazaWall || '#b8a68e';
      const treadHi = p.treadHighlight || '#e3d5be';

      const w = Math.max(4, Math.round(width));
      const half = Math.floor(w * 0.5);
      const ax = Math.round(x1);
      const ay = Math.round(y1);
      const bx = Math.round(x2);
      const by = Math.round(y2);

      // Solid left & right stone parapet side walls
      DrawUtils.drawLineThick(ctx, ax - half - 3, ay, bx - half - 3, by, 7, outline);
      DrawUtils.drawLineThick(ctx, ax - half - 3, ay, bx - half - 3, by, 4, parapetLeft);
      DrawUtils.drawLineThick(ctx, ax + half + 3, ay, bx + half + 3, by, 7, outline);
      DrawUtils.drawLineThick(ctx, ax + half + 3, ay, bx + half + 3, by, 4, parapetRight);

      // Stepped stone treads with top sunlit highlight
      for (let i = 0; i < count; i++) {
        const t = i / count;
        const sx = Math.round(ax + (bx - ax) * t) - half;
        const sy = Math.round(ay + (by - ay) * t);
        ctx.fillStyle = outline;
        ctx.fillRect(sx - 1, sy, w + 2, 7);
        ctx.fillStyle = (i & 1) === 0 ? treadA : treadB;
        ctx.fillRect(sx, sy + 1, w, 4);
        ctx.fillStyle = treadHi;
        ctx.fillRect(sx, sy + 1, w, 1);
      }
    },

    drawRoadPath(ctx, pts, opts) {
      if (!ctx || !pts || pts.length < 2) return;
      const DrawUtils = PixelCity.DrawUtils;
      const o = opts || {};
      const prevCap = ctx.lineCap;
      const prevJoin = ctx.lineJoin;
      ctx.lineCap = o.lineCap || 'round';
      ctx.lineJoin = o.lineJoin || 'round';

      const outline = o.outline || '#1e1916';
      const outlineW = typeof o.outlineWidth === 'number' ? o.outlineWidth : 24;
      const curbW = typeof o.curbWidth === 'number' ? o.curbWidth : 20;
      const curbCol = o.curbCol || '#8a7a68';
      const asphaltW = typeof o.asphaltWidth === 'number' ? o.asphaltWidth : 16;
      const asphaltCol = o.asphaltCol || '#4c4d4a';
      const innerW = typeof o.innerWidth === 'number' ? o.innerWidth : 12;
      const innerCol = o.innerCol || '#5c5d59';

      if (outlineW > 0 && outline) DrawUtils.drawStrokePath(ctx, pts, outlineW, outline);
      if (curbW > 0 && curbCol) DrawUtils.drawStrokePath(ctx, pts, curbW, curbCol);
      if (asphaltW > 0 && asphaltCol) DrawUtils.drawStrokePath(ctx, pts, asphaltW, asphaltCol);
      if (innerW > 0 && innerCol) DrawUtils.drawStrokePath(ctx, pts, innerW, innerCol);

      if (o.centerDashCol) {
        const dashLen = typeof o.dashLen === 'number' ? o.dashLen : 6;
        const gapLen = typeof o.gapLen === 'number' ? o.gapLen : 5;
        DrawUtils.drawDashedPath(ctx, pts, o.centerDashCol, o.dashWidth || 1, dashLen, gapLen);
      }

      ctx.lineCap = prevCap;
      ctx.lineJoin = prevJoin;
    },

    drawRailing(ctx, x1, y1, x2, y2, opts) {
      if (!ctx) return;
      const DrawUtils = PixelCity.DrawUtils;
      const o = opts || {};
      const outline = o.outline || '#1e1916';
      const curbCol = o.curbCol || '#d1c2ac';
      const railCol = o.railCol || o.railing || '#8f8b82';
      const postCol = o.postCol || o.railingDark || '#59554e';
      const postStep = Math.max(4, Math.round(o.postStep || 9));
      const railH = Math.max(4, Math.round(o.height || 9));
      const withOrnaments = !!o.withOrnaments;
      const ornamentColors = (o.ornamentColors && o.ornamentColors.length > 0)
        ? o.ornamentColors
        : DEFAULT_ORNAMENT_COLORS;

      const ax = Math.round(x1);
      const ay = Math.round(y1);
      const bx = Math.round(x2);
      const by = Math.round(y2);

      // Curb sill and upper handrail bar
      DrawUtils.drawLineThick(ctx, ax, ay + 1, bx, by + 1, 4, outline);
      DrawUtils.drawLineThick(ctx, ax, ay, bx, by, 2, curbCol);
      DrawUtils.drawLineThick(ctx, ax, ay - railH + 1, bx, by - railH + 1, 3, outline);
      DrawUtils.drawLineThick(ctx, ax, ay - railH, bx, by - railH, 1, railCol);

      const dist = Math.hypot(bx - ax, by - ay);
      const steps = Math.max(1, Math.floor(dist / postStep));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = Math.round(ax + (bx - ax) * t);
        const py = Math.round(ay + (by - ay) * t);
        ctx.fillStyle = postCol;
        ctx.fillRect(px, py - railH, 2, railH + 1);

        if (withOrnaments && i < steps) {
          ctx.fillStyle = ornamentColors[i % ornamentColors.length];
          ctx.fillRect(px + 2, py - Math.max(3, railH - 3), 3, 3);
          ctx.fillStyle = ornamentColors[(i + 2) % ornamentColors.length];
          ctx.fillRect(px + 5, py - Math.max(2, railH - 5), 2, 3);
        }
      }
    },

    drawFortressWall(ctx, pts, palette) {
      if (!ctx || !pts || pts.length < 2) return;
      const DrawUtils = PixelCity.DrawUtils;
      const p = palette || {};
      const outline = p.outline || '#1e1916';
      const wallFace = p.wallFace || '#8c8070';
      const wallTop = p.wallTop || '#c4b7a3';
      const wallMid = p.wallMid || '#9e9180';
      const wallShadow = p.wallShadow || '#5e554a';
      const moss = p.moss !== undefined ? p.moss : '#536934';

      const prevCap = ctx.lineCap;
      const prevJoin = ctx.lineJoin;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      DrawUtils.drawStrokePath(ctx, pts, 20, outline);
      DrawUtils.drawStrokePath(ctx, pts, 16, wallFace);
      ctx.lineCap = prevCap;
      ctx.lineJoin = prevJoin;

      for (let i = 0; i < pts.length - 1; i++) {
        const ax = pts[i][0];
        const ay = pts[i][1];
        const bx = pts[i + 1][0];
        const by = pts[i + 1][1];
        const steps = Math.max(4, Math.floor(Math.hypot(bx - ax, by - ay) / 8));
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const cx = Math.round(ax + (bx - ax) * t);
          const cy = Math.round(ay + (by - ay) * t);
          ctx.fillStyle = wallTop;
          ctx.fillRect(cx - 3, cy - 7, 7, 3);
          ctx.fillStyle = wallShadow;
          ctx.fillRect(cx - 1, cy - 3, 2, 2);
          ctx.fillStyle = wallMid;
          ctx.fillRect(cx - 3, cy, 6, 3);
          ctx.fillStyle = wallShadow;
          ctx.fillRect(cx - 3, cy + 3, 7, 2);
          if (moss && (s % 4 === 0)) {
            ctx.fillStyle = moss;
            ctx.fillRect(cx - 2, cy + 5, 2, 1);
          }
        }
      }
    },

    scatterGroundDetails(ctx, bounds, count, opts, regionMask) {
      if (!ctx || !bounds || !count || count <= 0) return;
      const MathUtils = PixelCity.MathUtils;
      const o = opts || {};
      const outline = o.outline || '#1e1916';
      const boulderDark = o.boulderDark || '#877f72';
      const boulderLight = o.boulderLight || '#aba293';
      const mossCol = o.mossCol !== undefined ? o.mossCol : '#5c7838';
      const grassLight = o.grassLight || '#8ca050';
      const grassDark = o.grassDark || '#384c23';
      const seedA = typeof o.seed === 'number' ? o.seed : 91;
      const seedB = seedA + 43;
      const boulderEvery = Math.max(1, Math.round(o.boulderEvery || 10));
      const blockedTags = o.blockedTags || DEFAULT_BLOCKED_TAGS;
      const guardFn = typeof o.guardFn === 'function' ? o.guardFn : null;

      const bx = Math.round(bounds.x);
      const by = Math.round(bounds.y);
      const bw = Math.max(1, Math.round(bounds.w));
      const bh = Math.max(1, Math.round(bounds.h));

      for (let i = 0; i < count; i++) {
        const gx = bx + Math.floor(MathUtils.hash2D(i * 5 + 1, seedA) * bw);
        const gy = by + Math.floor(MathUtils.hash2D(i * 9 + 3, seedB) * bh);

        if (regionMask && regionMask.isBlocked(gx, gy, blockedTags)) continue;
        if (guardFn && !guardFn(gx, gy)) continue;

        if (i % boulderEvery === 0) {
          // Mossy stone boulder
          ctx.fillStyle = outline;
          ctx.fillRect(gx - 1, gy - 1, 10, 6);
          ctx.fillStyle = boulderDark;
          ctx.fillRect(gx, gy, 8, 4);
          ctx.fillStyle = boulderLight;
          ctx.fillRect(gx, gy, 5, 2);
          if (mossCol) {
            ctx.fillStyle = mossCol;
            ctx.fillRect(gx + 1, gy, 3, 1);
          }
        } else {
          // Grass tuft or small ground pebble
          ctx.fillStyle = (i % 4 === 0) ? grassLight : grassDark;
          ctx.fillRect(gx, gy, 4, 2);
        }
      }
    }
  };

  PixelCity.TerrainKit = TerrainKit;
})(window);
