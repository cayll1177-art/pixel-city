/* ==========================================================================
   World Pack: Seoul / Namsan — sprites.js
   High-Detail Cached Offscreen Pixel Sprites (Palgakjeong, 24H Store,
   Boutique Mini-Stores, Snack Kiosk, Beacon Mounds, Bus Shelter, SeoulDal)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds.seoul;
  const MAP_CONFIG = world.config;

  const SeoulSpriteBuilder = {
    _buildCableCar() {
      const { canvas, ctx } = this.createOffscreen(36, 34);
      const p = MAP_CONFIG.palette;
      // Overhead steel trolley bogie with pulley wheels & suspension arm
      ctx.fillStyle = p.outline;
      ctx.fillRect(11, 0, 14, 4);
      ctx.fillRect(16, 3, 4, 9);
      ctx.fillStyle = '#9aaeb0';
      ctx.fillRect(12, 1, 12, 2);
      ctx.fillRect(17, 4, 2, 7);
      ctx.fillStyle = '#243036';
      ctx.fillRect(13, 1, 2, 2);
      ctx.fillRect(21, 1, 2, 2);

      // Cabin outer frame
      ctx.fillStyle = p.outline;
      ctx.fillRect(4, 11, 28, 21);
      ctx.fillRect(5, 10, 26, 23);

      // Sloped cabin roof & ventilation louver
      ctx.fillStyle = p.cableCarTop;
      ctx.fillRect(6, 12, 24, 5);
      ctx.fillStyle = '#5c7f8c';
      ctx.fillRect(7, 12, 22, 2);
      ctx.fillStyle = '#d4cab6';
      ctx.fillRect(13, 11, 10, 1);

      // Panoramic cabin glass with warm interior glow, passenger silhouettes & glass sheen
      ctx.fillStyle = '#294047';
      ctx.fillRect(6, 17, 24, 7);
      const panes = [[7, 5], [14, 8], [24, 5]];
      for (let i = 0; i < panes.length; i++) {
        const px = panes[i][0];
        const pw = panes[i][1];
        ctx.fillStyle = '#7ba8ab';
        ctx.fillRect(px, 18, pw, 5);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(px + 1, 20, pw - 2, 3);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(px, 18, 2, 1); // specular glint
        // Tiny silhouetted passenger head
        ctx.fillStyle = '#332820';
        ctx.fillRect(px + Math.floor(pw * 0.5) - 1, 20, 2, 3);
      }

      // Warm golden-amber lower hull with trim stripe & front headlight
      ctx.fillStyle = p.cableCarBody;
      ctx.fillRect(6, 24, 24, 6);
      ctx.fillStyle = '#f5c782';
      ctx.fillRect(6, 24, 24, 2);
      ctx.fillStyle = p.cableCarAccent;
      ctx.fillRect(6, 29, 24, 2);
      ctx.fillStyle = '#fff8de';
      ctx.fillRect(7, 26, 2, 2);
      ctx.fillRect(27, 26, 2, 2);
      this.cableCar = canvas;
    },

    // Iconic SEOUL MY SOUL Tethered Balloon (Seoul Dal) — 76x96 cached offscreen pixel sprite
    _buildSeoulDal() {
      const { canvas, ctx } = this.createOffscreen(76, 96);
      const DrawUtils = PixelCity.DrawUtils;
      const PixelFont = PixelCity.PixelFont;
      const p = MAP_CONFIG.palette;
      const cx = 38, cy = 32, r = 29;

      // 1. Spherical balloon envelope with warm sunset shading & subtle vertical seam ribs
      ctx.fillStyle = p.outline;
      DrawUtils.fillPixelDisc1px(ctx, cx, cy, r + 1);
      ctx.fillStyle = '#c7bfb0';
      DrawUtils.fillPixelDisc1px(ctx, cx, cy, r);
      ctx.fillStyle = '#e8e0cf';
      DrawUtils.fillPixelDisc1px(ctx, cx - 2, cy - 2, r - 2);
      ctx.fillStyle = '#f7f1e3';
      DrawUtils.fillPixelDisc1px(ctx, cx - 5, cy - 5, r - 6);
      ctx.fillStyle = '#fffbf0';
      DrawUtils.fillPixelDisc1px(ctx, cx - 10, cy - 11, 10);

      // Subtle golden-ochre heart & smiley motifs around lower balloon
      ctx.fillStyle = '#d4a342';
      ctx.fillRect(19, 38, 2, 2); ctx.fillRect(23, 38, 2, 2);
      ctx.fillRect(18, 40, 8, 2); ctx.fillRect(20, 42, 4, 2); ctx.fillRect(21, 44, 2, 1);
      ctx.fillRect(50, 39, 1, 3); ctx.fillRect(53, 39, 1, 3);
      ctx.fillRect(49, 43, 6, 1); ctx.fillRect(50, 44, 4, 1);

      // 2. Crisp Pixel Text: "SEOUL" (top row) & "MY SOUL" (second row) via shared PixelFont
      const customGlyphs = {
        O: ['.###.', '#...#', '#...#', '.#.#.', '..#..'],
        Y: ['###', '###', '.#.', '...', '.#.']
      };
      const ink = '#1c1816';
      PixelFont.drawText(ctx, 'SE', 24, 15, { scale: 1, gap: 1, color: ink });
      PixelFont.drawGlyph(ctx, customGlyphs.O, 34, 15, 1, '#b84a3c');
      PixelFont.drawText(ctx, 'UL', 40, 15, { scale: 1, gap: 1, color: ink });
      PixelFont.drawText(ctx, 'MY', 18, 23, { scale: 1, gap: 1, color: ink, customGlyphs: customGlyphs });
      PixelFont.drawText(ctx, 'SOUL', 31, 23, { scale: 1, gap: 1, color: ink, customGlyphs: customGlyphs });

      // 3. Fine suspension cables down to the circular gondola basket
      ctx.strokeStyle = 'rgba(42, 36, 32, 0.72)';
      ctx.lineWidth = 1;
      const ropes = [[16, 48, 27, 74], [25, 58, 31, 74], [51, 58, 45, 74], [60, 48, 49, 74]];
      for (let i = 0; i < ropes.length; i++) {
        ctx.beginPath();
        ctx.moveTo(ropes[i][0], ropes[i][1]);
        ctx.lineTo(ropes[i][2], ropes[i][3]);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(42, 36, 32, 0.35)';
      ctx.beginPath();
      ctx.moveTo(cx, 88); ctx.lineTo(cx, 95);
      ctx.stroke();

      // 4. Open-Air Circular Dark-Steel Gondola Basket (y: 74..88)
      ctx.fillStyle = p.outline;
      ctx.fillRect(25, 74, 26, 13);
      ctx.fillStyle = '#4a5659';
      ctx.fillRect(26, 75, 24, 6);
      ctx.fillStyle = '#8fa8ab';
      for (let mx = 28; mx < 49; mx += 4) ctx.fillRect(mx, 76, 2, 4);
      ctx.fillStyle = '#e8c488';
      ctx.fillRect(30, 77, 2, 3);
      ctx.fillRect(37, 77, 2, 3);
      ctx.fillRect(43, 77, 2, 3);
      ctx.fillStyle = '#1f2326';
      ctx.fillRect(26, 81, 24, 5);
      ctx.fillStyle = '#d4c6b0';
      ctx.fillRect(34, 83, 8, 1);

      this.seoulDal = canvas;
    },

    _buildProps() {
      const p = MAP_CONFIG.palette;
      const arch = PixelCity.ArchKit;

      // 1. Deep-Detail Palgakjeong (Octagonal Pavilion) — 112x98 with glowing interior lantern & Dancheong
      {
        const { canvas, ctx } = this.createOffscreen(112, 98);
        // Directional sunset shadow stretching lower-right
        ctx.fillStyle = 'rgba(22, 15, 11, 0.30)';
        ctx.fillRect(16, 84, 92, 11);
        ctx.fillRect(28, 78, 82, 12);

        // Two-tier carved granite foundation stylobate with ashlar joints
        ctx.fillStyle = p.outline;
        ctx.fillRect(12, 76, 80, 14);
        ctx.fillRect(16, 71, 72, 7);
        ctx.fillStyle = '#7c7062';
        ctx.fillRect(14, 78, 76, 10);
        ctx.fillStyle = '#b0a28f';
        ctx.fillRect(14, 78, 76, 3);
        ctx.fillStyle = '#52493f';
        for (let sx = 22; sx < 84; sx += 9) ctx.fillRect(sx, 79, 1, 9);
        ctx.fillRect(14, 83, 76, 1);
        ctx.fillStyle = '#c9baa3';
        ctx.fillRect(18, 73, 68, 6);
        ctx.fillStyle = '#e6d8c0';
        ctx.fillRect(20, 73, 64, 2);

        // Grand center stone staircase with carved side cheek-stones
        ctx.fillStyle = p.outline;
        ctx.fillRect(38, 78, 28, 14);
        ctx.fillStyle = '#9e907e';
        ctx.fillRect(39, 79, 3, 12);
        ctx.fillRect(62, 79, 3, 12);
        ctx.fillStyle = '#e3d5be';
        ctx.fillRect(39, 79, 3, 2);
        ctx.fillRect(62, 79, 3, 2);
        ctx.fillStyle = '#dfd0b8'; ctx.fillRect(42, 79, 20, 3);
        ctx.fillStyle = '#c4b39b'; ctx.fillRect(42, 83, 20, 3);
        ctx.fillStyle = '#a3937e'; ctx.fillRect(42, 87, 20, 3);

        // Warm lit interior pavilion chamber with hanging Korean lantern (cheongsachorong)
        ctx.fillStyle = '#241711';
        ctx.fillRect(20, 48, 64, 26);
        ctx.fillStyle = '#472c1e';
        ctx.fillRect(24, 52, 56, 20);
        ctx.fillStyle = '#734b30';
        ctx.fillRect(34, 54, 36, 16);
        // Glowing warm inner wooden screen & central hanging lantern
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(45, 55, 14, 12);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(50, 56, 4, 4);
        ctx.fillStyle = '#4f2218';
        ctx.fillRect(49, 55, 1, 12);
        ctx.fillRect(54, 55, 1, 12);
        ctx.fillRect(45, 60, 14, 1);

        // Five crimson lacquered wooden pillars with granite plinths & Dancheong capitals
        const pillars = [19, 33, 50, 67, 81];
        for (let i = 0; i < pillars.length; i++) {
          const px = pillars[i];
          ctx.fillStyle = p.outline;
          ctx.fillRect(px - 2, 70, 8, 4);
          ctx.fillStyle = '#d4c6b0';
          ctx.fillRect(px - 1, 71, 6, 2);
          ctx.fillStyle = p.outline;
          ctx.fillRect(px - 1, 46, 6, 25);
          ctx.fillStyle = p.pavilionWood;
          ctx.fillRect(px, 47, 4, 24);
          ctx.fillStyle = p.pavilionWoodHi;
          ctx.fillRect(px, 47, 1, 24);
          ctx.fillStyle = p.dancheongGreen;
          ctx.fillRect(px - 2, 46, 8, 3);
          ctx.fillStyle = p.dancheongGold;
          ctx.fillRect(px, 47, 4, 1);
        }

        // Carved wooden balustrades (gyejanangan)
        const drawRailingSeg = (rx, rw) => {
          ctx.fillStyle = p.outline;
          ctx.fillRect(rx, 61, rw, 9);
          ctx.fillStyle = p.pavilionWoodDark;
          ctx.fillRect(rx + 1, 63, rw - 2, 6);
          ctx.fillStyle = p.pavilionWoodHi;
          ctx.fillRect(rx + 1, 62, rw - 2, 2);
          ctx.fillStyle = p.dancheongGold;
          for (let bx = rx + 3; bx < rx + rw - 2; bx += 4) ctx.fillRect(bx, 64, 2, 4);
        };
        drawRailingSeg(20, 20);
        drawRailingSeg(64, 20);

        // Ornate Dancheong eaves beam (gongpo) & golden inscribed signboard plaque
        ctx.fillStyle = p.outline;
        ctx.fillRect(14, 41, 76, 8);
        ctx.fillStyle = p.dancheongGreen;
        ctx.fillRect(15, 42, 74, 6);
        for (let dx = 17; dx < 87; dx += 5) {
          ctx.fillStyle = p.dancheongRed;
          ctx.fillRect(dx, 43, 3, 4);
          ctx.fillStyle = p.dancheongGold;
          ctx.fillRect(dx + 1, 44, 1, 2);
        }
        ctx.fillStyle = p.outline;
        ctx.fillRect(42, 43, 20, 9);
        ctx.fillStyle = '#e3b664';
        ctx.fillRect(43, 44, 18, 7);
        ctx.fillStyle = '#1e2f3a';
        ctx.fillRect(44, 45, 16, 5);
        ctx.fillStyle = '#fff0c2';
        ctx.fillRect(46, 47, 3, 2);
        ctx.fillRect(51, 47, 3, 2);
        ctx.fillRect(56, 47, 2, 2);

        // Sweeping 8-tier curved blue-slate Hanok tile roof (giwa)
        const tiers = [
          { y: 37, x: 4,  w: 96, h: 5, col: p.pavilionRoofDark },
          { y: 32, x: 9,  w: 86, h: 6, col: p.pavilionRoofMid },
          { y: 27, x: 16, w: 72, h: 6, col: p.pavilionRoofLight },
          { y: 22, x: 23, w: 58, h: 6, col: p.pavilionRoofMid },
          { y: 18, x: 29, w: 46, h: 5, col: p.pavilionRoofDark },
          { y: 14, x: 35, w: 34, h: 5, col: p.pavilionRoofLight },
          { y: 10, x: 41, w: 22, h: 5, col: p.pavilionRoofMid },
          { y: 7,  x: 46, w: 12, h: 4, col: p.pavilionRoofRim }
        ];
        for (let i = 0; i < tiers.length; i++) {
          const t = tiers[i];
          ctx.fillStyle = p.outline;
          ctx.fillRect(t.x - 1, t.y - 1, t.w + 2, t.h + 2);
          ctx.fillStyle = t.col;
          ctx.fillRect(t.x, t.y, t.w, t.h);
          ctx.fillStyle = p.pavilionRoofDark;
          for (let tx = t.x + 3; tx < t.x + t.w - 2; tx += 4) ctx.fillRect(tx, t.y + 1, 1, t.h - 1);
          ctx.fillStyle = p.pavilionRoofRim;
          for (let tx = t.x + 4; tx < t.x + Math.floor(t.w * 0.48); tx += 4) ctx.fillRect(tx, t.y + 1, 1, 2);
        }

        // Exposed white eaves rafter ends (seokkarae) & upturned corner finials
        ctx.fillStyle = '#e6d8c0';
        ctx.fillRect(5, 40, 94, 1);
        ctx.fillStyle = p.outline;
        ctx.fillRect(1, 34, 5, 5);
        ctx.fillRect(98, 34, 5, 5);
        ctx.fillStyle = p.pavilionRoofRim;
        ctx.fillRect(2, 35, 3, 2);
        ctx.fillRect(99, 35, 3, 2);

        // Diagonal roof ridge tiles & gilded roof spire (jeolbyeongtong)
        ctx.fillStyle = p.pavilionRoofRim;
        ctx.fillRect(51, 8, 2, 32);
        ctx.fillStyle = '#c8dbe0';
        for (let step = 0; step < 5; step++) {
          ctx.fillRect(46 - step * 8, 12 + step * 5, 3, 2);
          ctx.fillRect(55 + step * 8, 12 + step * 5, 3, 2);
        }
        ctx.fillStyle = p.outline;
        ctx.fillRect(49, 1, 6, 8);
        ctx.fillStyle = p.dancheongGold;
        ctx.fillRect(50, 2, 4, 6);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(51, 2, 2, 2);

        this.props.pavilion = canvas;
      }

      // 2. High-Detail Isometric 24H Convenience Store (78x62)
      {
        const { canvas, ctx } = this.createOffscreen(78, 62);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
        ctx.fillRect(8, 52, 68, 8);

        ctx.fillStyle = p.outline;
        ctx.beginPath();
        ctx.moveTo(4, 18); ctx.lineTo(18, 8); ctx.lineTo(72, 8); ctx.lineTo(72, 48);
        ctx.lineTo(60, 56); ctx.lineTo(4, 56); ctx.closePath();
        ctx.fill();

        // Roof slab with parapet rim & detailed rooftop HVAC fan unit
        ctx.fillStyle = '#8c8175';
        ctx.beginPath();
        ctx.moveTo(6, 18); ctx.lineTo(19, 10); ctx.lineTo(70, 10); ctx.lineTo(58, 18); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(19, 10, 51, 1);
        ctx.fillStyle = '#2b3236';
        ctx.fillRect(35, 10, 14, 6);
        ctx.fillStyle = '#c4baa8';
        ctx.fillRect(36, 11, 12, 4);
        ctx.fillStyle = '#243036';
        ctx.fillRect(38, 12, 4, 2);

        // Right shaded isometric side wall with masonry lines & vent pipe
        ctx.fillStyle = '#544a40';
        ctx.beginPath();
        ctx.moveTo(58, 18); ctx.lineTo(70, 10); ctx.lineTo(70, 46); ctx.lineTo(58, 54); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3d362f';
        for (let sy = 26; sy < 48; sy += 6) ctx.fillRect(60, sy, 9, 1);

        // Front striped 24H convenience signboard with spotlights
        ctx.fillStyle = '#243b40';
        ctx.fillRect(6, 19, 52, 9);
        ctx.fillStyle = '#6b8546';
        ctx.fillRect(6, 19, 52, 2);
        ctx.fillStyle = '#df9a52';
        ctx.fillRect(6, 26, 52, 2);
        ctx.fillStyle = '#4b6334';
        ctx.fillRect(58, 19, 12, 2);
        ctx.fillStyle = '#ad723a';
        ctx.fillRect(58, 24, 12, 2);
        ctx.fillStyle = '#ffe08f';
        ctx.fillRect(12, 18, 2, 1);
        ctx.fillRect(48, 18, 2, 1);

        // Crisp Pixel "24H" sign
        ctx.fillStyle = '#16110e';
        ctx.fillRect(19, 20, 24, 7);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(21, 21, 4, 1); ctx.fillRect(24, 22, 1, 1);
        ctx.fillRect(21, 23, 4, 1); ctx.fillRect(21, 24, 1, 1); ctx.fillRect(21, 25, 4, 1);
        ctx.fillRect(27, 21, 1, 3); ctx.fillRect(30, 21, 1, 5); ctx.fillRect(27, 23, 4, 1);
        ctx.fillStyle = '#f0b25c';
        ctx.fillRect(33, 21, 1, 5); ctx.fillRect(36, 21, 1, 5); ctx.fillRect(33, 23, 4, 1);
        ctx.fillStyle = '#8ad48e';
        ctx.fillRect(39, 22, 2, 3);

        // Warm-lit glass storefront with interior snack aisles, cooler, ceiling lights & sliding doors
        ctx.fillStyle = '#40362e';
        ctx.fillRect(6, 28, 52, 26);
        ctx.fillStyle = '#fae5b4';
        ctx.fillRect(8, 30, 18, 21);
        // Interior fluorescent ceiling bar
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(9, 30, 16, 2);
        // Beverage cooler & colorful ramen/snack shelves
        ctx.fillStyle = '#6fb0b3';
        ctx.fillRect(9, 33, 7, 15);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(10, 34, 2, 2);
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(17, 35, 8, 1); ctx.fillRect(17, 39, 8, 1); ctx.fillRect(17, 43, 8, 1);
        ctx.fillStyle = '#d96f55'; ctx.fillRect(18, 33, 6, 2);
        ctx.fillStyle = '#6da35a'; ctx.fillRect(18, 37, 6, 2);
        ctx.fillStyle = '#e0a94c'; ctx.fillRect(18, 41, 6, 2);
        ctx.fillStyle = '#bd4e3a'; ctx.fillRect(18, 45, 6, 2);

        // Automatic glass sliding doors with specular diagonal reflections
        ctx.fillStyle = '#2d464d';
        ctx.fillRect(28, 30, 16, 24);
        ctx.fillStyle = '#8cc4c7';
        ctx.fillRect(29, 31, 6, 20);
        ctx.fillRect(37, 31, 6, 20);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(30, 32, 2, 1); ctx.fillRect(31, 33, 2, 1);
        ctx.fillRect(38, 32, 2, 1); ctx.fillRect(39, 33, 2, 1);
        ctx.fillStyle = '#fae5b4';
        ctx.fillRect(30, 41, 4, 9);
        ctx.fillRect(38, 41, 4, 9);

        // Detailed outdoor beverage vending machine
        ctx.fillStyle = p.outline;
        ctx.fillRect(46, 32, 11, 22);
        ctx.fillStyle = '#b55643';
        ctx.fillRect(47, 33, 9, 20);
        ctx.fillStyle = '#fff4da';
        ctx.fillRect(48, 35, 7, 9);
        ctx.fillStyle = '#5a9496'; ctx.fillRect(49, 36, 2, 2);
        ctx.fillStyle = '#e0a34c'; ctx.fillRect(52, 36, 2, 2);
        ctx.fillStyle = '#bd4e3a'; ctx.fillRect(49, 40, 2, 2);
        ctx.fillStyle = '#6da35a'; ctx.fillRect(52, 40, 2, 2);
        ctx.fillStyle = '#241c18'; ctx.fillRect(48, 46, 7, 4);

        this.props.convenienceStore = canvas;
      }

      // 3. High-Detail Summit Snack & Souvenir Kiosk (66x50)
      {
        const { canvas, ctx } = this.createOffscreen(66, 50);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(6, 42, 56, 7);

        ctx.fillStyle = p.outline;
        ctx.fillRect(6, 12, 52, 34);
        ctx.fillStyle = '#5c4635';
        ctx.fillRect(48, 14, 8, 30);
        // Wood-plank counter with grain ribs & sunlit serving ledge
        ctx.fillStyle = '#8c6042';
        ctx.fillRect(8, 30, 40, 14);
        ctx.fillStyle = '#6e4931';
        for (let wx = 12; wx < 46; wx += 5) ctx.fillRect(wx, 32, 1, 12);
        ctx.fillStyle = '#cfa072';
        ctx.fillRect(7, 29, 42, 3);
        ctx.fillStyle = '#f5e1be';
        ctx.fillRect(8, 29, 40, 1);

        // Warm glowing interior counter (hanging Edison bulbs, vendor, steaming snack trays)
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(10, 20, 36, 3);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(10, 22, 36, 7);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(15, 21, 2, 1);
        ctx.fillRect(27, 21, 2, 1);
        ctx.fillRect(39, 21, 2, 1);
        // Vendor silhouette
        ctx.fillStyle = '#241c18';
        ctx.fillRect(25, 22, 4, 4);
        ctx.fillStyle = '#bd4e3a';
        ctx.fillRect(24, 26, 6, 3);
        // Sizzling food pots & souvenirs
        ctx.fillStyle = '#c95c44'; ctx.fillRect(12, 25, 7, 4);
        ctx.fillStyle = '#5a8f91'; ctx.fillRect(34, 24, 9, 5);
        ctx.fillStyle = '#fff8de'; ctx.fillRect(14, 23, 1, 1); ctx.fillRect(17, 22, 1, 1);

        // Scalloped 3D striped awning canopy + cast drop shadow
        ctx.fillStyle = p.outline;
        ctx.fillRect(7, 20, 46, 2);
        ctx.fillRect(3, 9, 56, 12);
        for (let ax = 5; ax < 56; ax += 5) {
          const red = (((ax - 5) / 5) & 1) === 0;
          ctx.fillStyle = red ? '#bd4e3a' : '#f5e1be';
          ctx.fillRect(ax, 10, 5, 9);
          ctx.fillStyle = red ? '#8c3526' : '#c9b89e';
          ctx.fillRect(ax, 18, 5, 2);
        }
        ctx.fillStyle = '#fff8de';
        ctx.globalAlpha = 0.45;
        ctx.fillRect(5, 10, 51, 1);
        ctx.globalAlpha = 1;
        this.props.snackKiosk = canvas;
      }

      // 4. Namsan Beacon Mounds — Bongsudae (126x68) with Joseon Granite Blocks & Glowing Embers
      {
        const { canvas, ctx } = this.createOffscreen(126, 68);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
        ctx.fillRect(8, 54, 112, 12);

        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 36, 110, 24);
        ctx.fillStyle = '#7d7061';
        ctx.fillRect(10, 42, 106, 16);
        ctx.fillStyle = '#c4b59f';
        ctx.fillRect(10, 38, 106, 5);
        ctx.fillStyle = '#e3d5be';
        ctx.fillRect(10, 38, 106, 1);
        // Ashlar granite joints
        ctx.fillStyle = '#52483e';
        ctx.fillRect(10, 49, 106, 1);
        for (let sx = 18; sx < 112; sx += 12) {
          ctx.fillRect(sx, 43, 1, 6);
          ctx.fillRect(sx + 6, 50, 1, 8);
        }

        // Five traditional stone signal-fire chimneys (yeonjo) with glowing hearth embers
        for (let i = 0; i < 5; i++) {
          const cx = 18 + i * 20;
          ctx.fillStyle = p.outline;
          ctx.fillRect(cx, 15, 15, 25);
          ctx.fillStyle = '#8f8272';
          ctx.fillRect(cx + 2, 18, 11, 20);
          ctx.fillStyle = '#c4b59f';
          ctx.fillRect(cx + 2, 18, 5, 20);
          ctx.fillStyle = '#695d50';
          ctx.fillRect(cx + 2, 23, 11, 1);
          ctx.fillRect(cx + 2, 30, 11, 1);
          // Hearth opening with warm ember bed
          ctx.fillStyle = '#241a14';
          ctx.fillRect(cx + 4, 27, 7, 9);
          ctx.fillStyle = '#bd4e3a';
          ctx.fillRect(cx + 5, 33, 5, 2);
          ctx.fillStyle = '#ffe08f';
          ctx.fillRect(cx + 6, 33, 3, 1);
          // Sunlit stone chimney cap
          ctx.fillStyle = '#dfd0b8';
          ctx.fillRect(cx + 1, 16, 13, 3);
          ctx.fillStyle = '#f5e1be';
          ctx.fillRect(cx + 1, 16, 13, 1);
        }
        this.props.beaconMounds = canvas;
      }

      // 5. N SEOUL Photo-Zone Sculpture (52x38)
      {
        const { canvas, ctx } = this.createOffscreen(52, 38);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(4, 32, 46, 5);
        ctx.fillStyle = p.outline;
        ctx.fillRect(4, 28, 44, 7);
        ctx.fillStyle = '#9c8e7c';
        ctx.fillRect(5, 29, 42, 5);
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(5, 29, 42, 1);
        // Stylized pixel "N" emblem sculpture
        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 10, 14, 19);
        ctx.fillStyle = '#d46350';
        ctx.fillRect(9, 11, 12, 17);
        ctx.fillStyle = '#fff4da';
        ctx.fillRect(11, 13, 2, 13);
        ctx.fillRect(17, 13, 2, 13);
        ctx.fillRect(13, 16, 2, 4);
        ctx.fillRect(15, 19, 2, 4);

        // Framed panoramic photo arch with gilded trim
        ctx.fillStyle = p.outline;
        ctx.fillRect(26, 8, 20, 21);
        ctx.fillStyle = '#e3d5be';
        ctx.fillRect(27, 9, 18, 19);
        ctx.fillStyle = '#e3b664';
        ctx.fillRect(28, 10, 16, 1);
        ctx.clearRect(30, 12, 12, 13);
        this.props.photoZone = canvas;
      }

      // 6. Crimson Slow Postbox (16x26)
      {
        const { canvas, ctx } = this.createOffscreen(16, 26);
        ctx.fillStyle = p.outline;
        ctx.fillRect(5, 15, 6, 10);
        ctx.fillRect(3, 4, 10, 13);
        ctx.fillStyle = '#5c524b';
        ctx.fillRect(6, 16, 4, 8);
        ctx.fillStyle = '#bd473a';
        ctx.fillRect(4, 5, 8, 11);
        ctx.fillStyle = '#db6858';
        ctx.fillRect(4, 5, 3, 11);
        ctx.fillStyle = '#1c1512';
        ctx.fillRect(5, 8, 6, 2);
        ctx.fillStyle = '#f5e1be';
        ctx.fillRect(6, 12, 4, 2);
        this.props.slowPostbox = canvas;
      }

      // 7. Cable Car Station Canopy (116x76) — Steel Roof Trusses, Glass Balustrade & Warm Platform Lights
      {
        const { canvas, ctx } = this.createOffscreen(116, 76);
        // Steel H-beam support columns with base plates
        ctx.fillStyle = p.outline;
        ctx.fillRect(10, 34, 6, 38);
        ctx.fillRect(62, 52, 6, 22);
        ctx.fillRect(102, 36, 6, 36);
        ctx.fillStyle = '#8b9591';
        ctx.fillRect(11, 35, 4, 36);
        ctx.fillRect(63, 53, 4, 20);
        ctx.fillRect(103, 37, 4, 34);
        ctx.fillStyle = '#c4ccc9';
        ctx.fillRect(11, 35, 1, 36);
        ctx.fillRect(63, 53, 1, 20);
        ctx.fillRect(103, 37, 1, 34);

        // Glass safety windbreak balustrade with vertical mullions & reflection
        ctx.fillStyle = 'rgba(110, 162, 166, 0.58)';
        ctx.fillRect(18, 50, 42, 16);
        ctx.fillStyle = p.outline;
        ctx.fillRect(18, 49, 42, 2);
        ctx.fillRect(18, 65, 42, 2);
        ctx.fillStyle = '#384e54';
        for (let mx = 28; mx < 56; mx += 10) ctx.fillRect(mx, 50, 2, 15);
        ctx.fillStyle = '#d4f0f0';
        ctx.fillRect(20, 52, 3, 1); ctx.fillRect(21, 53, 3, 1);
        ctx.fillRect(40, 52, 3, 1); ctx.fillRect(41, 53, 3, 1);

        // Slanted architectural steel-and-glass canopy roof
        ctx.beginPath();
        ctx.moveTo(4, 30);
        ctx.lineTo(56, 6);
        ctx.lineTo(112, 32);
        ctx.lineTo(60, 58);
        ctx.closePath();
        ctx.fillStyle = p.stationRoof;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = p.outline;
        ctx.stroke();

        ctx.lineWidth = 1;
        for (let i = 0; i < 12; i++) {
          ctx.strokeStyle = i % 2 === 0 ? p.stationRoofLight : '#354447';
          ctx.beginPath();
          ctx.moveTo(11 + i * 4.2, 29 - i * 1.9);
          ctx.lineTo(62 + i * 4.2, 53 - i * 1.9);
          ctx.stroke();
        }
        // Warm underside platform light strip along leading eave
        ctx.fillStyle = '#ffe08f';
        for (let i = 0; i < 6; i++) {
          ctx.fillRect(14 + i * 8, 34 + i * 4, 3, 2);
        }
        this.props.stationRoof = canvas;
      }

      // 8. Striped Café Umbrellas + Tables, Cups & Chairs (34x36)
      const makeUmbrella = (colA, colB, shade) => {
        const { canvas, ctx } = this.createOffscreen(34, 36);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.25)';
        ctx.fillRect(6, 29, 26, 6);
        ctx.fillStyle = p.outline;
        ctx.fillRect(3, 25, 7, 8);
        ctx.fillRect(24, 25, 7, 8);
        ctx.fillStyle = '#7a5840';
        ctx.fillRect(4, 26, 5, 5);
        ctx.fillRect(25, 26, 5, 5);
        ctx.fillStyle = '#a87854';
        ctx.fillRect(4, 26, 5, 1);
        ctx.fillRect(25, 26, 5, 1);

        ctx.fillStyle = p.outline;
        ctx.fillRect(15, 16, 4, 18);
        ctx.fillRect(8, 23, 18, 7);
        ctx.fillStyle = '#a88766';
        ctx.fillRect(9, 24, 16, 4);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(12, 25, 2, 2);
        ctx.fillRect(20, 25, 2, 2);

        ctx.fillStyle = p.outline;
        ctx.fillRect(3, 9, 28, 9);
        ctx.fillRect(6, 5, 22, 6);
        ctx.fillRect(11, 2, 12, 4);

        ctx.fillStyle = shade;
        ctx.fillRect(4, 14, 26, 3);
        ctx.fillStyle = colA;
        ctx.fillRect(4, 10, 26, 5);
        ctx.fillRect(7, 6, 20, 5);
        ctx.fillRect(12, 3, 10, 4);
        ctx.fillStyle = colB;
        ctx.fillRect(9, 7, 5, 8);
        ctx.fillRect(20, 7, 5, 8);
        ctx.fillStyle = '#fff4da';
        ctx.fillRect(16, 2, 2, 2);
        return canvas;
      };
      this.props.umbrellaTeal  = makeUmbrella('#4d878a', '#78b8ba', '#30575a');
      this.props.umbrellaRust  = makeUmbrella('#b56647', '#d98a68', '#7d412b');
      this.props.umbrellaOchre = makeUmbrella('#c79248', '#e6b86e', '#8c622b');

      // 9. Stone Planter Box with Flowering Shrub (30x30)
      {
        const { canvas, ctx } = this.createOffscreen(30, 30);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.25)';
        ctx.fillRect(5, 25, 24, 4);
        ctx.fillStyle = p.outline;
        ctx.fillRect(2, 16, 26, 12);
        ctx.fillStyle = '#8f8273';
        ctx.fillRect(3, 17, 24, 10);
        ctx.fillStyle = '#cfc2ae';
        ctx.fillRect(3, 17, 24, 3);
        ctx.fillStyle = '#695e52';
        ctx.fillRect(11, 20, 1, 7);
        ctx.fillRect(19, 20, 1, 7);
        ctx.fillStyle = '#5c4635';
        ctx.fillRect(5, 19, 20, 3);

        ctx.fillStyle = p.forestOutline;
        ctx.fillRect(5, 8, 20, 12);
        ctx.fillRect(8, 4, 14, 14);
        ctx.fillStyle = p.forestDark;
        ctx.fillRect(6, 9, 18, 10);
        ctx.fillStyle = p.forestMid;
        ctx.fillRect(7, 6, 16, 9);
        ctx.fillStyle = p.forestLight;
        ctx.fillRect(9, 5, 11, 5);
        ctx.fillStyle = p.forestRim;
        ctx.fillRect(10, 4, 6, 2);
        // Tiny warm blossom specks
        ctx.fillStyle = '#f5e1be';
        ctx.fillRect(9, 10, 2, 1);
        ctx.fillRect(18, 8, 2, 1);
        ctx.fillStyle = '#f1a374';
        ctx.fillRect(14, 12, 2, 1);
        this.props.planter = canvas;
      }

      // 10. Heart-Shaped Love Lock Tree (26x32)
      {
        const { canvas, ctx } = this.createOffscreen(26, 32);
        ctx.fillStyle = p.outline;
        ctx.fillRect(11, 16, 4, 14);
        ctx.fillRect(7, 28, 12, 3);
        ctx.fillStyle = '#635c56';
        ctx.fillRect(12, 17, 2, 12);

        ctx.fillStyle = p.outline;
        ctx.fillRect(4, 5, 18, 13);
        ctx.fillRect(6, 3, 6, 4);
        ctx.fillRect(14, 3, 6, 4);
        ctx.fillRect(8, 16, 10, 4);
        const lockCols = ['#d96d5f', '#e8c468', '#6fb0ad', '#d47c9a', '#8cb56b'];
        for (let ly = 5; ly <= 17; ly += 3) {
          for (let lx = 6; lx <= 18; lx += 3) {
            ctx.fillStyle = lockCols[(lx + ly) % lockCols.length];
            ctx.fillRect(lx, ly, 2, 2);
            if (((lx + ly) % 6) === 0) {
              ctx.fillStyle = '#fff8de';
              ctx.fillRect(lx, ly, 1, 1);
            }
          }
        }
        this.props.lockTree = canvas;
      }

      // 11. Coin-Operated Scenic Telescope (16x22)
      {
        const { canvas, ctx } = this.createOffscreen(16, 22);
        ctx.fillStyle = p.outline;
        ctx.fillRect(6, 10, 4, 11);
        ctx.fillRect(4, 19, 8, 3);
        ctx.fillRect(2, 4, 11, 6);
        ctx.fillStyle = '#8b9c9e';
        ctx.fillRect(7, 11, 2, 9);
        ctx.fillStyle = '#c4d4d4';
        ctx.fillRect(3, 5, 9, 4);
        ctx.fillStyle = '#476870';
        ctx.fillRect(3, 6, 3, 2);
        this.props.telescope = canvas;
      }

      // 12. Namsan Mineral Spring (42x42)
      {
        const { canvas, ctx } = this.createOffscreen(42, 42);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(4, 34, 34, 6);
        ctx.fillStyle = p.outline;
        ctx.fillRect(6, 12, 28, 24);
        ctx.fillStyle = '#7d7569';
        ctx.fillRect(8, 14, 24, 20);
        ctx.fillStyle = '#b5ab9c';
        ctx.fillRect(8, 14, 18, 6);
        ctx.fillStyle = '#5c544a';
        ctx.fillRect(8, 20, 24, 1);
        ctx.fillRect(16, 14, 1, 14);
        ctx.fillStyle = '#557035';
        ctx.fillRect(9, 12, 20, 3);
        ctx.fillStyle = '#8da352';
        ctx.fillRect(10, 12, 10, 1);
        // Bamboo water spout & trickle stream
        ctx.fillStyle = p.outline;
        ctx.fillRect(18, 20, 11, 4);
        ctx.fillStyle = '#7c9648';
        ctx.fillRect(19, 21, 9, 2);
        ctx.fillStyle = '#bce6e6';
        ctx.fillRect(27, 24, 1, 7);
        // Stone water basin with sparkling cyan water
        ctx.fillStyle = p.outline;
        ctx.fillRect(16, 29, 18, 9);
        ctx.fillStyle = '#8f8679';
        ctx.fillRect(17, 30, 16, 7);
        ctx.fillStyle = '#6db5b8';
        ctx.fillRect(19, 31, 12, 4);
        ctx.fillStyle = '#e8f9fa';
        ctx.fillRect(21, 32, 6, 1);
        this.props.mineralSpring = canvas;
      }

      // 13. Outdoor Forest Gym — Pull-up & Parallel Bars (40x36)
      {
        const { canvas, ctx } = this.createOffscreen(40, 36);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.22)';
        ctx.fillRect(4, 30, 34, 4);
        ctx.fillStyle = p.outline;
        ctx.fillRect(5, 8, 4, 24);
        ctx.fillRect(23, 8, 4, 24);
        ctx.fillRect(5, 8, 22, 4);
        ctx.fillStyle = '#4f7a49';
        ctx.fillRect(6, 9, 2, 22);
        ctx.fillRect(24, 9, 2, 22);
        ctx.fillStyle = '#dfb252';
        ctx.fillRect(6, 9, 20, 2);
        ctx.fillStyle = p.outline;
        ctx.fillRect(28, 18, 3, 14);
        ctx.fillRect(36, 18, 3, 14);
        ctx.fillRect(27, 17, 13, 3);
        ctx.fillStyle = '#c96b4b';
        ctx.fillRect(28, 18, 11, 1);
        this.props.outdoorGym = canvas;
      }

      // 14. Open Busker Guitar Case (14x10)
      {
        const { canvas, ctx } = this.createOffscreen(14, 10);
        ctx.fillStyle = p.outline;
        ctx.fillRect(1, 3, 12, 6);
        ctx.fillStyle = '#5c3c28';
        ctx.fillRect(2, 4, 10, 4);
        ctx.fillStyle = '#b8503c';
        ctx.fillRect(3, 5, 8, 2);
        ctx.fillStyle = '#f2d98d';
        ctx.fillRect(5, 5, 2, 1);
        ctx.fillRect(8, 6, 1, 1);
        this.props.guitarCase = canvas;
      }

      // 15. High-Detail Namsan Circular Bus Stop Shelter & Digital BIT Signpost (114x54)
      {
        const { canvas, ctx } = this.createOffscreen(114, 54);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(6, 44, 102, 7);

        // Glass back windbreak with diagonal specular reflections & backlit route map
        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 16, 86, 30);
        ctx.fillStyle = '#43656b';
        ctx.fillRect(10, 18, 82, 24);
        ctx.fillStyle = '#85b3b5';
        ctx.fillRect(12, 20, 24, 18);
        ctx.fillRect(62, 20, 26, 18);
        ctx.fillStyle = '#d4f0f0';
        ctx.fillRect(14, 21, 3, 1); ctx.fillRect(15, 22, 3, 1);
        ctx.fillRect(65, 21, 3, 1); ctx.fillRect(66, 22, 3, 1);
        // Illuminated Seoul 01A/01B Route Map Panel in center
        ctx.fillStyle = '#fff4da';
        ctx.fillRect(39, 20, 20, 16);
        ctx.fillStyle = '#5c8a48';
        ctx.fillRect(42, 24, 14, 2);
        ctx.fillStyle = '#d99848';
        ctx.fillRect(42, 29, 14, 2);
        ctx.fillStyle = '#c95240';
        ctx.fillRect(48, 23, 3, 4);

        // Slatted wooden waiting bench inside shelter
        ctx.fillStyle = '#332822';
        ctx.fillRect(14, 38, 72, 6);
        ctx.fillStyle = '#b87d50';
        ctx.fillRect(14, 37, 72, 2);
        ctx.fillStyle = '#8f5d38';
        ctx.fillRect(14, 40, 72, 2);

        // Slanted dark-teal steel canopy roof with truss ribs & warm LED strip
        ctx.fillStyle = p.outline;
        ctx.fillRect(4, 10, 94, 9);
        ctx.fillStyle = '#354f57';
        ctx.fillRect(6, 11, 90, 5);
        ctx.fillStyle = '#6c9199';
        ctx.fillRect(6, 11, 90, 2);
        ctx.fillStyle = '#ffe59e';
        ctx.fillRect(12, 16, 78, 2);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(20, 16, 62, 1);

        // Korean Bus Stop Signpost + Digital BIT Arrival Board on right
        ctx.fillStyle = p.outline;
        ctx.fillRect(101, 14, 4, 34);
        ctx.fillRect(97, 8, 12, 16);
        ctx.fillStyle = '#2d4d59';
        ctx.fillRect(98, 9, 10, 14);
        ctx.fillStyle = '#e6c04c';
        ctx.fillRect(99, 10, 8, 4);
        ctx.fillStyle = '#1a2426';
        ctx.fillRect(99, 15, 8, 7);
        ctx.fillStyle = '#9be892';
        ctx.fillRect(100, 17, 6, 1);
        ctx.fillRect(100, 19, 4, 1);
        this.props.busShelter = canvas;
      }

      // 16. Three High-Detail (52x42) Isometric NW Plaza Boutique Stores (CAFE, LOCK, BAKE)
      const makeMiniStore = (roofCol, wallCol, awningA, awningB, signCol, shelfCol, label) => {
        const { canvas, ctx } = this.createOffscreen(52, 42);
        // Cast sunset shadow
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(5, 35, 45, 6);
        // 3/4 isometric outer shell
        ctx.fillStyle = p.outline;
        ctx.beginPath();
        ctx.moveTo(3, 12); ctx.lineTo(12, 5); ctx.lineTo(48, 5); ctx.lineTo(48, 32);
        ctx.lineTo(40, 38); ctx.lineTo(3, 38); ctx.closePath();
        ctx.fill();
        // Isometric roof slab with sunlit coping & tiny rooftop AC unit
        ctx.fillStyle = roofCol;
        ctx.beginPath();
        ctx.moveTo(4, 12); ctx.lineTo(13, 6); ctx.lineTo(46, 6); ctx.lineTo(38, 12); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(13, 6, 33, 1);
        ctx.fillStyle = '#38464d';
        ctx.fillRect(28, 7, 8, 3);
        ctx.fillStyle = '#cfc6b6';
        ctx.fillRect(29, 7, 6, 2);

        // Shaded right isometric side wall with stone courses
        ctx.fillStyle = '#4a3f36';
        ctx.beginPath();
        ctx.moveTo(38, 12); ctx.lineTo(46, 6); ctx.lineTo(46, 31); ctx.lineTo(38, 36); ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#382f28';
        for (let sy = 18; sy < 33; sy += 5) ctx.fillRect(39, sy, 6, 1);

        // Front facade with crisp framed signboard & readable micro-pixel typography
        ctx.fillStyle = wallCol;
        ctx.fillRect(4, 13, 34, 24);
        ctx.fillStyle = '#16110e';
        ctx.fillRect(5, 12, 32, 9);
        ctx.fillStyle = '#182228';
        ctx.fillRect(6, 13, 30, 7);
        ctx.fillStyle = signCol;
        ctx.fillRect(6, 13, 30, 1);
        ctx.fillRect(6, 19, 30, 1);
        if (arch && label) {
          const tw = arch.measureMicroText(label);
          arch.drawMicroText(ctx, label, 6 + Math.floor((30 - tw) * 0.5), 14, '#fff8de');
        }

        // Scalloped 3D striped shop awning + drop shadow onto glass
        ctx.fillStyle = '#16110e';
        ctx.fillRect(5, 25, 32, 1);
        for (let ax = 0; ax < 34; ax += 3) {
          const sw = Math.min(3, 34 - ax);
          ctx.fillStyle = (((ax / 3) | 0) & 1) === 0 ? awningA : awningB;
          ctx.fillRect(4 + ax, 21, sw, 4);
        }

        // Warm glowing storefront window (interior ceiling, pendant lamps, stocked shelves & glass glint)
        ctx.fillStyle = '#5c4232';
        ctx.fillRect(6, 25, 18, 2);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(6, 27, 18, 8);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(9, 26, 2, 1);
        ctx.fillRect(18, 26, 2, 1);
        ctx.fillStyle = shelfCol;
        ctx.fillRect(7, 30, 16, 2);
        ctx.fillRect(7, 33, 16, 2);
        // Framed glass entry door with reflection & brass handle
        ctx.fillStyle = '#2d464d';
        ctx.fillRect(26, 25, 10, 12);
        ctx.fillStyle = '#8cc4c7';
        ctx.fillRect(27, 26, 8, 9);
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(28, 30, 6, 4);
        ctx.fillStyle = '#fff8de';
        ctx.fillRect(28, 27, 2, 1);
        ctx.fillStyle = '#e3b664';
        ctx.fillRect(34, 31, 1, 2);
        // Tiny potted shrub by doorway
        ctx.fillStyle = '#3a5429';
        ctx.fillRect(3, 33, 3, 4);
        ctx.fillStyle = '#8da352';
        ctx.fillRect(3, 32, 2, 2);
        return canvas;
      };
      this.props.miniStoreCafe   = makeMiniStore('#6e685e', '#4d3e34', '#466b4c', '#f2e2c4', '#e8c468', '#8c563a', 'CAFE');
      this.props.miniStoreLocks  = makeMiniStore('#786a5e', '#593b33', '#c95c48', '#fae2b4', '#ff9685', '#6cb0ad', 'LOCK');
      this.props.miniStoreBakery = makeMiniStore('#6e7573', '#47433c', '#528587', '#f7e6c4', '#8ce6e0', '#d99a4e', 'BAKE');
    }
  };

  world.buildSprites = function (atlas) {
    SeoulSpriteBuilder.createOffscreen = atlas.createOffscreen.bind(atlas);
    SeoulSpriteBuilder.props = atlas.props;
    SeoulSpriteBuilder._buildCableCar();
    SeoulSpriteBuilder._buildSeoulDal();
    SeoulSpriteBuilder._buildProps();
    atlas.worldSprites.cableCar = SeoulSpriteBuilder.cableCar;
    atlas.worldSprites.seoulDal = SeoulSpriteBuilder.seoulDal;
  };
})(window);
