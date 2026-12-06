/* ==========================================================================
   World Pack: Seoul / Namsan — sprites.js
   Cached Offscreen Pixel Sprites (Palgakjeong, 24H Store, Bus Shelter, SeoulDal)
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
      ctx.fillStyle = p.outline;
      ctx.fillRect(12, 0, 12, 3);
      ctx.fillRect(16, 2, 4, 10);
      ctx.fillStyle = '#9aaeb0';
      ctx.fillRect(13, 1, 10, 1);
      ctx.fillRect(17, 3, 2, 8);

      ctx.fillStyle = p.outline;
      ctx.fillRect(4, 11, 28, 21);
      ctx.fillRect(5, 10, 26, 23);

      ctx.fillStyle = p.cableCarTop;
      ctx.fillRect(6, 12, 24, 5);
      ctx.fillStyle = '#4c6d7a';
      ctx.fillRect(7, 12, 22, 2);

      ctx.fillStyle = '#334e57';
      ctx.fillRect(6, 17, 24, 7);
      ctx.fillStyle = '#8ec2c4';
      ctx.fillRect(7, 18, 5, 5);
      ctx.fillRect(14, 18, 8, 5);
      ctx.fillRect(24, 18, 5, 5);
      ctx.fillStyle = '#f2d99b';
      ctx.fillRect(8, 20, 3, 2);
      ctx.fillRect(16, 20, 4, 2);
      ctx.fillRect(25, 20, 3, 2);

      ctx.fillStyle = p.cableCarBody;
      ctx.fillRect(6, 24, 24, 6);
      ctx.fillStyle = '#f0b873';
      ctx.fillRect(6, 24, 24, 2);
      ctx.fillStyle = p.cableCarAccent;
      ctx.fillRect(6, 29, 24, 2);
      this.cableCar = canvas;
    },

    // Iconic SEOUL MY SOUL Tethered Balloon (서울달) — 76x96 cached offscreen pixel sprite
    _buildSeoulDal() {
      const { canvas, ctx } = this.createOffscreen(76, 96);
      const DrawUtils = PixelCity.DrawUtils;
      const PixelFont = PixelCity.PixelFont;
      const p = MAP_CONFIG.palette;
      const cx = 38, cy = 32, r = 29;

      // 1. Spherical balloon envelope with warm sunset shading
      ctx.fillStyle = p.outline;
      DrawUtils.fillPixelDisc1px(ctx, cx, cy, r + 1);
      ctx.fillStyle = '#c7bfb0'; // shaded lower-right side
      DrawUtils.fillPixelDisc1px(ctx, cx, cy, r);
      ctx.fillStyle = '#e8e0cf'; // mid ivory body
      DrawUtils.fillPixelDisc1px(ctx, cx - 2, cy - 2, r - 2);
      ctx.fillStyle = '#f7f1e3'; // sunlit cream-white face
      DrawUtils.fillPixelDisc1px(ctx, cx - 5, cy - 5, r - 6);
      ctx.fillStyle = '#fffbf0'; // bright sunset specular glow
      DrawUtils.fillPixelDisc1px(ctx, cx - 10, cy - 11, 10);

      // Subtle golden-ochre heart & smiley motifs around lower balloon (matching reference!)
      ctx.fillStyle = '#d4a342';
      // Left yellow heart
      ctx.fillRect(19, 38, 2, 2); ctx.fillRect(23, 38, 2, 2);
      ctx.fillRect(18, 40, 8, 2); ctx.fillRect(20, 42, 4, 2); ctx.fillRect(21, 44, 2, 1);
      // Right yellow smiley
      ctx.fillRect(50, 39, 1, 3); ctx.fillRect(53, 39, 1, 3);
      ctx.fillRect(49, 43, 6, 1); ctx.fillRect(50, 44, 4, 1);

      // 2. Crisp Pixel Text: "SEOUL" (top row) & "MY SOUL" (second row) via shared PixelFont
      const customGlyphs = {
        O: ['.###.', '#...#', '#...#', '.#.#.', '..#..'], // heart-shaped O
        Y: ['###', '###', '.#.', '...', '.#.']            // iconic '!' Y from SEOUL MY SOUL
      };
      const ink = '#1c1816';
      // Row 1: S E O(heart) U L (centered around x=38, y=15)
      PixelFont.drawText(ctx, 'SE', 24, 15, { scale: 1, gap: 1, color: ink });
      PixelFont.drawGlyph(ctx, customGlyphs.O, 34, 15, 1, '#b84a3c');
      PixelFont.drawText(ctx, 'UL', 40, 15, { scale: 1, gap: 1, color: ink });

      // Row 2: M Y(!)  S O U L (centered around x=38, y=23)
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
      // Tether line descending faintly below basket
      ctx.strokeStyle = 'rgba(42, 36, 32, 0.35)';
      ctx.beginPath();
      ctx.moveTo(cx, 88); ctx.lineTo(cx, 95);
      ctx.stroke();

      // 4. Open-Air Circular Dark-Steel Gondola Basket (y: 74..88)
      ctx.fillStyle = p.outline;
      ctx.fillRect(25, 74, 26, 13);
      ctx.fillStyle = '#4a5659'; // wire mesh upper railing
      ctx.fillRect(26, 75, 24, 6);
      ctx.fillStyle = '#8fa8ab';
      for (let mx = 28; mx < 49; mx += 4) ctx.fillRect(mx, 76, 2, 4);
      // Tiny passenger silhouettes inside gondola
      ctx.fillStyle = '#e8c488';
      ctx.fillRect(30, 77, 2, 3);
      ctx.fillRect(37, 77, 2, 3);
      ctx.fillRect(43, 77, 2, 3);
      // Dark steel lower gondola ring
      ctx.fillStyle = '#1f2326';
      ctx.fillRect(26, 81, 24, 5);
      ctx.fillStyle = '#d4c6b0';
      ctx.fillRect(34, 83, 8, 1); // tiny banner text on gondola

      this.seoulDal = canvas;
    },

    _buildProps() {
      const p = MAP_CONFIG.palette;

      // 1. Deep-Detail Palgakjeong (Octagonal Pavilion) — 104x96 with cast sunset shadow
      {
        const { canvas, ctx } = this.createOffscreen(112, 98);
        // Directional sunset shadow stretching lower-right
        ctx.fillStyle = 'rgba(22, 15, 11, 0.28)';
        ctx.fillRect(16, 84, 92, 11);
        ctx.fillRect(28, 78, 82, 12);

        ctx.fillStyle = p.outline;
        ctx.fillRect(12, 76, 80, 14);
        ctx.fillRect(16, 71, 72, 7);
        ctx.fillStyle = '#7c7062';
        ctx.fillRect(14, 78, 76, 10);
        ctx.fillStyle = '#a89a87';
        ctx.fillRect(14, 78, 76, 3);
        ctx.fillStyle = '#5c5247';
        for (let sx = 22; sx < 84; sx += 10) ctx.fillRect(sx, 79, 1, 9);
        ctx.fillStyle = '#c4b59f';
        ctx.fillRect(18, 73, 68, 6);
        ctx.fillStyle = '#ded0ba';
        ctx.fillRect(20, 73, 64, 2);

        ctx.fillStyle = p.outline;
        ctx.fillRect(38, 78, 28, 14);
        ctx.fillStyle = '#9e907e';
        ctx.fillRect(39, 79, 3, 12);
        ctx.fillRect(62, 79, 3, 12);
        ctx.fillStyle = '#d6c7b0';
        ctx.fillRect(42, 79, 20, 3);
        ctx.fillStyle = '#b8a892';
        ctx.fillRect(42, 83, 20, 3);
        ctx.fillStyle = '#998a77';
        ctx.fillRect(42, 87, 20, 3);

        ctx.fillStyle = '#241711';
        ctx.fillRect(20, 48, 64, 26);
        ctx.fillStyle = '#3d2219';
        ctx.fillRect(34, 52, 4, 21);
        ctx.fillRect(66, 52, 4, 21);

        const pillars = [19, 33, 50, 67, 81];
        for (let i = 0; i < pillars.length; i++) {
          const px = pillars[i];
          ctx.fillStyle = p.outline;
          ctx.fillRect(px - 2, 70, 8, 4);
          ctx.fillStyle = '#c7b9a3';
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

        const drawRailingSeg = (rx, rw) => {
          ctx.fillStyle = p.outline;
          ctx.fillRect(rx, 61, rw, 9);
          ctx.fillStyle = p.pavilionWoodDark;
          ctx.fillRect(rx + 1, 63, rw - 2, 6);
          ctx.fillStyle = p.pavilionWood;
          ctx.fillRect(rx + 1, 62, rw - 2, 2);
          ctx.fillStyle = p.dancheongGold;
          for (let bx = rx + 3; bx < rx + rw - 2; bx += 4) ctx.fillRect(bx, 64, 2, 4);
        };
        drawRailingSeg(20, 20);
        drawRailingSeg(64, 20);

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
        ctx.fillRect(43, 44, 18, 8);
        ctx.fillStyle = '#243540';
        ctx.fillRect(44, 45, 16, 6);
        ctx.fillStyle = p.dancheongGold;
        ctx.fillRect(46, 47, 3, 2);
        ctx.fillRect(51, 47, 3, 2);
        ctx.fillRect(56, 47, 2, 2);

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
          for (let tx = t.x + 4; tx < t.x + Math.floor(t.w * 0.45); tx += 4) ctx.fillRect(tx, t.y + 1, 1, 2);
        }

        ctx.fillStyle = '#d9ccb4';
        ctx.fillRect(5, 40, 94, 1);
        ctx.fillStyle = p.outline;
        ctx.fillRect(1, 34, 5, 5);
        ctx.fillRect(98, 34, 5, 5);
        ctx.fillStyle = p.pavilionRoofRim;
        ctx.fillRect(2, 35, 3, 2);
        ctx.fillRect(99, 35, 3, 2);

        ctx.fillStyle = p.pavilionRoofRim;
        ctx.fillRect(51, 8, 2, 32);
        ctx.fillStyle = '#b5c7cc';
        for (let step = 0; step < 5; step++) {
          ctx.fillRect(46 - step * 8, 12 + step * 5, 3, 2);
          ctx.fillRect(55 + step * 8, 12 + step * 5, 3, 2);
        }

        ctx.fillStyle = p.outline;
        ctx.fillRect(49, 1, 6, 8);
        ctx.fillStyle = p.dancheongGold;
        ctx.fillRect(50, 2, 4, 6);
        ctx.fillStyle = '#fff0c2';
        ctx.fillRect(51, 2, 2, 2);

        this.props.pavilion = canvas;
      }

      // 2. Isometric-Depth 24H Convenience Store (78x62)
      {
        const { canvas, ctx } = this.createOffscreen(78, 62);
        // Cast sunset shadow to lower-right
        ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
        ctx.fillRect(8, 52, 68, 8);

        // Angled roof slab (3/4 isometric depth)
        ctx.fillStyle = p.outline;
        ctx.beginPath();
        ctx.moveTo(4, 18); ctx.lineTo(18, 8); ctx.lineTo(72, 8); ctx.lineTo(72, 48);
        ctx.lineTo(60, 56); ctx.lineTo(4, 56); ctx.closePath();
        ctx.fill();

        // Roof top surface
        ctx.fillStyle = '#8c8175';
        ctx.beginPath();
        ctx.moveTo(6, 18); ctx.lineTo(19, 10); ctx.lineTo(70, 10); ctx.lineTo(58, 18); ctx.closePath();
        ctx.fill();
        // Rooftop AC unit
        ctx.fillStyle = '#5c5852';
        ctx.fillRect(36, 11, 12, 5);
        ctx.fillStyle = '#b0a99d';
        ctx.fillRect(37, 11, 10, 2);

        // Right shaded isometric side wall
        ctx.fillStyle = '#544a40';
        ctx.beginPath();
        ctx.moveTo(58, 18); ctx.lineTo(70, 10); ctx.lineTo(70, 46); ctx.lineTo(58, 54); ctx.closePath();
        ctx.fill();

        // Front striped 24H signboard
        ctx.fillStyle = '#2d474c';
        ctx.fillRect(6, 19, 52, 9);
        ctx.fillStyle = '#6b8546';
        ctx.fillRect(6, 19, 52, 2);
        ctx.fillStyle = '#df9a52';
        ctx.fillRect(6, 26, 52, 2);
        // Side wrap stripe
        ctx.fillStyle = '#4b6334';
        ctx.fillRect(58, 19, 12, 2);
        ctx.fillStyle = '#ad723a';
        ctx.fillRect(58, 24, 12, 2);

        // Pixel "24H" sign
        ctx.fillStyle = '#1a1410';
        ctx.fillRect(19, 20, 24, 7);
        ctx.fillStyle = '#f7e5c1';
        ctx.fillRect(21, 21, 4, 1); ctx.fillRect(24, 22, 1, 1);
        ctx.fillRect(21, 23, 4, 1); ctx.fillRect(21, 24, 1, 1); ctx.fillRect(21, 25, 4, 1);
        ctx.fillRect(27, 21, 1, 3); ctx.fillRect(30, 21, 1, 5); ctx.fillRect(27, 23, 4, 1);
        ctx.fillStyle = '#f0b25c';
        ctx.fillRect(33, 21, 1, 5); ctx.fillRect(36, 21, 1, 5); ctx.fillRect(33, 23, 4, 1);
        ctx.fillStyle = '#7ec482';
        ctx.fillRect(39, 22, 2, 3);

        // Warm-lit glass storefront & sliding doors
        ctx.fillStyle = '#473c33';
        ctx.fillRect(6, 28, 52, 26);
        ctx.fillStyle = '#f5dea6';
        ctx.fillRect(8, 30, 18, 20);
        ctx.fillStyle = '#78b0b3';
        ctx.fillRect(9, 31, 7, 14);
        ctx.fillStyle = '#d96f55'; ctx.fillRect(18, 33, 6, 2);
        ctx.fillStyle = '#6da35a'; ctx.fillRect(18, 37, 6, 2);
        ctx.fillStyle = '#e0a94c'; ctx.fillRect(18, 41, 6, 2);

        ctx.fillStyle = '#334d54';
        ctx.fillRect(28, 30, 16, 24);
        ctx.fillStyle = '#90bfc2';
        ctx.fillRect(29, 31, 6, 20);
        ctx.fillRect(37, 31, 6, 20);
        ctx.fillStyle = '#fae5b4';
        ctx.fillRect(30, 42, 4, 8);
        ctx.fillRect(38, 42, 4, 8);

        // Outdoor vending machine
        ctx.fillStyle = p.outline;
        ctx.fillRect(46, 32, 11, 22);
        ctx.fillStyle = '#b55643';
        ctx.fillRect(47, 33, 9, 20);
        ctx.fillStyle = '#f2e4c4';
        ctx.fillRect(48, 35, 7, 9);
        ctx.fillStyle = '#5a9496'; ctx.fillRect(49, 36, 2, 2);
        ctx.fillStyle = '#e0a34c'; ctx.fillRect(52, 36, 2, 2);
        ctx.fillStyle = '#2b2420'; ctx.fillRect(48, 46, 7, 4);

        this.props.convenienceStore = canvas;
      }

      // 3. Summit Snack & Souvenir Kiosk (66x50)
      {
        const { canvas, ctx } = this.createOffscreen(66, 50);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(6, 42, 56, 7);

        ctx.fillStyle = p.outline;
        ctx.fillRect(6, 12, 52, 34);
        // Right shaded side
        ctx.fillStyle = '#5c4635';
        ctx.fillRect(48, 14, 8, 30);
        // Warm wood kiosk counter
        ctx.fillStyle = '#8c6042';
        ctx.fillRect(8, 30, 40, 14);
        ctx.fillStyle = '#b8885e';
        ctx.fillRect(8, 29, 40, 3);
        // Warm glowing interior counter (steaming snacks & souvenirs)
        ctx.fillStyle = '#f2d99b';
        ctx.fillRect(10, 20, 36, 9);
        ctx.fillStyle = '#c95c44';
        ctx.fillRect(13, 24, 6, 4);
        ctx.fillStyle = '#5a8f91';
        ctx.fillRect(23, 23, 8, 5);
        ctx.fillStyle = '#d99a4e';
        ctx.fillRect(35, 24, 8, 4);

        // Striped awning canopy
        ctx.fillStyle = p.outline;
        ctx.fillRect(3, 10, 56, 11);
        for (let ax = 5; ax < 56; ax += 6) {
          ctx.fillStyle = ((ax / 6) % 2 === 0) ? '#b85440' : '#f2dfc0';
          ctx.fillRect(ax, 11, 5, 9);
        }
        this.props.snackKiosk = canvas;
      }

      // 4. Namsan Beacon Mounds — 봉수대 (126x68) with 5 Joseon Stone Signal Hearths
      {
        const { canvas, ctx } = this.createOffscreen(126, 68);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.30)';
        ctx.fillRect(8, 54, 112, 12);

        // Raised granite stone retaining terrace
        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 36, 110, 24);
        ctx.fillStyle = '#7d7061';
        ctx.fillRect(10, 42, 106, 16);
        ctx.fillStyle = '#b8aa96';
        ctx.fillRect(10, 38, 106, 6);
        // Masonry joint verticals
        ctx.fillStyle = '#594f45';
        for (let sx = 18; sx < 112; sx += 12) ctx.fillRect(sx, 44, 1, 14);

        // Five traditional stone signal-fire chimneys (연조)
        for (let i = 0; i < 5; i++) {
          const cx = 18 + i * 20;
          ctx.fillStyle = p.outline;
          ctx.fillRect(cx, 16, 15, 24);
          ctx.fillStyle = '#8f8272';
          ctx.fillRect(cx + 2, 18, 11, 20);
          ctx.fillStyle = '#b8aa96';
          ctx.fillRect(cx + 2, 18, 5, 20);
          // Hearth opening & stone rim
          ctx.fillStyle = '#241a14';
          ctx.fillRect(cx + 4, 28, 7, 8);
          ctx.fillStyle = '#d4c6b0';
          ctx.fillRect(cx + 1, 16, 13, 3);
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
        ctx.fillStyle = '#8f8272';
        ctx.fillRect(5, 29, 42, 5);
        // Stylized pixel heart + "N" sculpture in warm coral/cream
        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 10, 14, 19);
        ctx.fillStyle = '#d46350';
        ctx.fillRect(9, 11, 12, 17);
        ctx.fillStyle = '#f5e4c4';
        ctx.fillRect(11, 13, 2, 13);
        ctx.fillRect(17, 13, 2, 13);
        ctx.fillRect(13, 16, 2, 4);
        ctx.fillRect(15, 19, 2, 4);

        // Photo frame arch next to it
        ctx.fillStyle = p.outline;
        ctx.fillRect(26, 8, 20, 21);
        ctx.fillStyle = '#dfd0b8';
        ctx.fillRect(27, 9, 18, 19);
        ctx.clearRect(30, 12, 12, 13);
        this.props.photoZone = canvas;
      }

      // 6. Crimson Slow Postbox — 느린 우체통 (16x26)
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
        this.props.slowPostbox = canvas;
      }

      // 7. Cable Car Station Canopy (116x76)
      {
        const { canvas, ctx } = this.createOffscreen(116, 76);
        ctx.fillStyle = p.outline;
        ctx.fillRect(10, 34, 6, 38);
        ctx.fillRect(62, 52, 6, 22);
        ctx.fillRect(102, 36, 6, 36);
        ctx.fillStyle = '#9aa19c';
        ctx.fillRect(11, 35, 3, 36);
        ctx.fillRect(63, 53, 3, 20);
        ctx.fillRect(103, 37, 3, 34);

        ctx.fillStyle = 'rgba(110, 162, 166, 0.55)';
        ctx.fillRect(18, 50, 42, 16);
        ctx.fillStyle = p.outline;
        ctx.fillRect(18, 49, 42, 2);
        ctx.fillRect(18, 65, 42, 2);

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
          ctx.strokeStyle = i % 2 === 0 ? p.stationRoofLight : '#3b4a4d';
          ctx.beginPath();
          ctx.moveTo(11 + i * 4.2, 29 - i * 1.9);
          ctx.lineTo(62 + i * 4.2, 53 - i * 1.9);
          ctx.stroke();
        }
        this.props.stationRoof = canvas;
      }

      // 8. Striped Café Umbrellas + Tables & Chairs (34x36)
      const makeUmbrella = (colA, colB, shade) => {
        const { canvas, ctx } = this.createOffscreen(34, 36);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.24)';
        ctx.fillRect(6, 29, 26, 6);
        ctx.fillStyle = p.outline;
        ctx.fillRect(3, 25, 7, 8);
        ctx.fillRect(24, 25, 7, 8);
        ctx.fillStyle = '#6e523d';
        ctx.fillRect(4, 26, 5, 5);
        ctx.fillRect(25, 26, 5, 5);

        ctx.fillStyle = p.outline;
        ctx.fillRect(15, 16, 4, 18);
        ctx.fillRect(8, 23, 18, 7);
        ctx.fillStyle = '#997a5d';
        ctx.fillRect(9, 24, 16, 4);
        ctx.fillStyle = '#f2e4c9';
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
        ctx.fillStyle = '#f0dec0';
        ctx.fillRect(16, 2, 2, 2);
        return canvas;
      };
      this.props.umbrellaTeal  = makeUmbrella('#4d878a', '#70abae', '#30575a');
      this.props.umbrellaRust  = makeUmbrella('#b56647', '#d18260', '#7d412b');
      this.props.umbrellaOchre = makeUmbrella('#c79248', '#e0af65', '#8c622b');

      // 9. Stone Planter Box (30x30)
      {
        const { canvas, ctx } = this.createOffscreen(30, 30);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.25)';
        ctx.fillRect(5, 25, 24, 4);
        ctx.fillStyle = p.outline;
        ctx.fillRect(2, 16, 26, 12);
        ctx.fillStyle = '#8f8273';
        ctx.fillRect(3, 17, 24, 10);
        ctx.fillStyle = '#b8aa98';
        ctx.fillRect(3, 17, 24, 3);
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
        ctx.fillStyle = '#b4c4c4';
        ctx.fillRect(3, 5, 9, 4);
        ctx.fillStyle = '#476870';
        ctx.fillRect(3, 6, 3, 2);
        this.props.telescope = canvas;
      }

      // 12. Namsan Mineral Spring — 약수터 (42x42)
      {
        const { canvas, ctx } = this.createOffscreen(42, 42);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(4, 34, 34, 6);
        // Mossy granite spring wall
        ctx.fillStyle = p.outline;
        ctx.fillRect(6, 12, 28, 24);
        ctx.fillStyle = '#7d7569';
        ctx.fillRect(8, 14, 24, 20);
        ctx.fillStyle = '#a69d8e';
        ctx.fillRect(8, 14, 18, 6);
        ctx.fillStyle = '#557035'; // roof moss
        ctx.fillRect(9, 12, 20, 3);
        // Bamboo water spout
        ctx.fillStyle = p.outline;
        ctx.fillRect(18, 20, 11, 4);
        ctx.fillStyle = '#7c9648';
        ctx.fillRect(19, 21, 9, 2);
        // Stone water basin with cool cyan water
        ctx.fillStyle = p.outline;
        ctx.fillRect(16, 29, 18, 9);
        ctx.fillStyle = '#8f8679';
        ctx.fillRect(17, 30, 16, 7);
        ctx.fillStyle = '#6db5b8';
        ctx.fillRect(19, 31, 12, 4);
        ctx.fillStyle = '#bce6e6';
        ctx.fillRect(21, 32, 6, 1);
        this.props.mineralSpring = canvas;
      }

      // 13. Outdoor Forest Gym — 산스장 철봉·평행봉 (40x36)
      {
        const { canvas, ctx } = this.createOffscreen(40, 36);
        ctx.fillStyle = 'rgba(20, 14, 10, 0.22)';
        ctx.fillRect(4, 30, 34, 4);
        // Pull-up bar frame (green/yellow Korean park gym colors)
        ctx.fillStyle = p.outline;
        ctx.fillRect(5, 8, 4, 24);
        ctx.fillRect(23, 8, 4, 24);
        ctx.fillRect(5, 8, 22, 4);
        ctx.fillStyle = '#4f7a49';
        ctx.fillRect(6, 9, 2, 22);
        ctx.fillRect(24, 9, 2, 22);
        ctx.fillStyle = '#dfb252';
        ctx.fillRect(6, 9, 20, 2);
        // Low parallel bars next to it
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
        ctx.fillStyle = '#f2d98d'; // tiny coin tips
        ctx.fillRect(5, 5, 2, 1);
        ctx.fillRect(8, 6, 1, 1);
        this.props.guitarCase = canvas;
      }

      // 15. Namsan Circular Bus Stop Shelter & Digital BIT Signpost (114x54)
      {
        const { canvas, ctx } = this.createOffscreen(114, 54);
        // Cast shadow
        ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
        ctx.fillRect(6, 44, 102, 7);

        // Glass back windbreak & route map board
        ctx.fillStyle = p.outline;
        ctx.fillRect(8, 16, 86, 30);
        ctx.fillStyle = '#4e7378';
        ctx.fillRect(10, 18, 82, 24);
        ctx.fillStyle = '#85b3b5';
        ctx.fillRect(12, 20, 24, 18);
        ctx.fillRect(62, 20, 26, 18);
        // Illuminated Seoul 01A/01B Route Map Panel in center
        ctx.fillStyle = '#f5e4c3';
        ctx.fillRect(39, 20, 20, 16);
        ctx.fillStyle = '#5c8a48'; // green circular route line
        ctx.fillRect(42, 24, 14, 2);
        ctx.fillStyle = '#d99848'; // yellow route line
        ctx.fillRect(42, 29, 14, 2);
        ctx.fillStyle = '#c95240'; // Namsan stop dot
        ctx.fillRect(48, 23, 3, 4);

        // Wooden waiting bench inside shelter
        ctx.fillStyle = '#40342d';
        ctx.fillRect(14, 38, 72, 6);
        ctx.fillStyle = '#a87046';
        ctx.fillRect(14, 37, 72, 3);

        // Slanted dark-teal steel canopy roof with warm underside LED light
        ctx.fillStyle = p.outline;
        ctx.fillRect(4, 10, 94, 9);
        ctx.fillStyle = '#385259';
        ctx.fillRect(6, 11, 90, 5);
        ctx.fillStyle = '#5c7c85';
        ctx.fillRect(6, 11, 90, 2);
        ctx.fillStyle = '#ffe59e'; // warm shelter ceiling LED
        ctx.fillRect(12, 16, 78, 2);

        // Iconic Korean Bus Stop Signpost + Digital BIT Arrival Board on right
        ctx.fillStyle = p.outline;
        ctx.fillRect(101, 14, 4, 34);
        ctx.fillRect(97, 8, 12, 16);
        ctx.fillStyle = '#2d4d59';
        ctx.fillRect(98, 9, 10, 14);
        ctx.fillStyle = '#e6c04c'; // yellow "01A" header
        ctx.fillRect(99, 10, 8, 4);
        ctx.fillStyle = '#1a2426'; // digital BIT screen
        ctx.fillRect(99, 15, 8, 7);
        ctx.fillStyle = '#9be892'; // green arrival text lines
        ctx.fillRect(100, 17, 6, 1);
        ctx.fillRect(100, 19, 4, 1);
        this.props.busShelter = canvas;
      }

      // 16. Three 2/3-Scale (52x42) Isometric NW Plaza Boutique Stores (Cafe, Locks, Bakery)
      const makeMiniStore = (roofCol, wallCol, awningA, awningB, signCol, shelfCol) => {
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
        // Isometric roof slab
        ctx.fillStyle = roofCol;
        ctx.beginPath();
        ctx.moveTo(4, 12); ctx.lineTo(13, 6); ctx.lineTo(46, 6); ctx.lineTo(38, 12); ctx.closePath();
        ctx.fill();
        // Shaded right side wall
        ctx.fillStyle = '#4f4339';
        ctx.beginPath();
        ctx.moveTo(38, 12); ctx.lineTo(46, 6); ctx.lineTo(46, 31); ctx.lineTo(38, 36); ctx.closePath();
        ctx.fill();
        // Front signboard header
        ctx.fillStyle = wallCol;
        ctx.fillRect(4, 13, 34, 23);
        ctx.fillStyle = '#1f1814';
        ctx.fillRect(6, 14, 30, 5);
        ctx.fillStyle = signCol;
        ctx.fillRect(8, 15, 26, 3);
        // Striped shop awning
        for (let ax = 0; ax < 34; ax += 4) {
          ctx.fillStyle = (ax % 8 === 0) ? awningA : awningB;
          ctx.fillRect(4 + ax, 19, 4, 4);
        }
        // Warm glowing storefront window & entry door
        ctx.fillStyle = '#fae09e';
        ctx.fillRect(6, 24, 18, 10);
        ctx.fillStyle = shelfCol;
        ctx.fillRect(8, 27, 14, 2);
        ctx.fillRect(8, 30, 14, 2);
        ctx.fillStyle = '#334d54';
        ctx.fillRect(26, 24, 10, 12);
        ctx.fillStyle = '#90bfc2';
        ctx.fillRect(27, 25, 8, 9);
        return canvas;
      };
      this.props.miniStoreCafe   = makeMiniStore('#6e685e', '#4d3e34', '#466b4c', '#f2e2c4', '#e8c468', '#8c563a');
      this.props.miniStoreLocks  = makeMiniStore('#786a5e', '#593b33', '#c95c48', '#fae2b4', '#ff9685', '#6cb0ad');
      this.props.miniStoreBakery = makeMiniStore('#6e7573', '#47433c', '#528587', '#f7e6c4', '#8ce6e0', '#d99a4e');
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
