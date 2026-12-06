/* ==========================================================================
   World Pack: Seoul / Namsan — effects.js (Strict Zero-GC, Custom Signatures)
   Standard traffic, buses, crowds, yachts, fireworks, beacons, media facade
   & flickering lights run declaratively via PixelCity.EffectsKit (map-config.js).
   This module renders ONLY Seoul's bespoke signature animations:
   - Behind: Banpo Rainbow Fountain, Sebitseom LED/Spotlights, Wish Lanterns
   - Above:  Bongsudae Beacon Fire & Smoke, Mineral Spring Water, Street Cats,
             24H Convenience Store Warm Spill
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const MathUtils = PixelCity.MathUtils;
  const ColorUtils = PixelCity.ColorUtils;
  const world = PixelCity.Worlds.seoul;

  // Hoisted module-scope hex palettes (Strict Zero-GC inside render loops)
  const FOUNTAIN_COLS = ['#fce2a2', '#a6ebe4', '#f7b2b8', '#dac4f5'];
  const FOUNTAIN_ALPHAS = [0.78, 0.78, 0.78, 0.74];
  const GLOWSTICK_COLS = ['#ffe08f', '#ff82a8', '#7ef5eb', '#fff8de'];
  const EQ_COLS = ['#ffe08f', '#ff8a6b', '#7ef5eb', '#ffd06b'];
  const FESTIVAL_CROWD_X = [488, 496, 504, 512, 520, 528, 536, 544, 552, 574, 598, 610];

  const SeoulEffects = {
    _renderBanpoFountainAndSebitseom(ctx, elapsed) {
      // 1. Dual-Sided Banpo Bridge Moonlight Rainbow Fountain (반포대교 달빛무지개분수)
      const phase = Math.floor(elapsed * 6);
      for (let i = 0; i < 10; i++) {
        const t = 0.12 + i * 0.082;
        const cx = Math.round(MathUtils.lerp(356, 296, t));
        const cy = Math.round(MathUtils.lerp(238, 356, t));
        const ci = (i + phase) & 3;
        const col = FOUNTAIN_COLS[ci];
        const colAlpha = FOUNTAIN_ALPHAS[ci];
        const sway = (phase + i) & 1;

        ctx.globalAlpha = colAlpha;
        ctx.fillStyle = col;
        ctx.fillRect(cx + 5, cy + 1, 5, 1);
        ctx.fillRect(cx + 9, cy + 2, 4, 2);
        ctx.fillRect(cx + 12, cy + 4, 2, 4 + sway);

        ctx.fillRect(cx - 10, cy + 1, 5, 1);
        ctx.fillRect(cx - 13, cy + 2, 4, 2);
        ctx.fillRect(cx - 14, cy + 4, 2, 4 + sway);

        ctx.globalAlpha = 0.65;
        ctx.fillStyle = '#f5fcfa';
        ctx.fillRect(cx + 10, cy + 8 + sway, 5, 1);
        ctx.fillRect(cx - 15, cy + 8 + sway, 5, 1);
      }
      ctx.globalAlpha = 1;

      // 2. Sebitseom Pulsing LED Glow & Animated Yevit Media Screen
      const ledAlpha = 0.16 + 0.08 * Math.sin(elapsed * 2.4);
      ColorUtils.fillRectAlpha(ctx, 166, 252, 44, 16, '#ffd694', ledAlpha);
      ColorUtils.fillRectAlpha(ctx, 228, 248, 40, 15, '#94e0e0', ledAlpha);
      ColorUtils.fillRectAlpha(ctx, 286, 256, 32, 13, '#f5a898', ledAlpha);

      ctx.fillStyle = ((Math.floor(elapsed * 2) & 1) === 0) ? '#ffe08f' : '#8ed4d0';
      ctx.fillRect(212 + (Math.floor(elapsed * 10) % 22), 280, 6, 3);

      // 3. Sweeping Festival Stage Spotlights rising into the dusk sky
      const beamOff = Math.round(Math.sin(elapsed * 1.4) * 16);
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ffeeb6';
      ctx.beginPath();
      ctx.moveTo(214, 274);
      ctx.lineTo(192 + beamOff, 182);
      ctx.lineTo(212 + beamOff, 182);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(238, 274);
      ctx.lineTo(246 - beamOff, 182);
      ctx.lineTo(266 - beamOff, 182);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      // 4. Floating Wish Lanterns (소원 유등)
      for (let i = 0; i < 14; i++) {
        const lx = Math.round(148 + ((i * 15 + elapsed * 3.2) % 184));
        const ly = 294 + (i % 5) * 4 + Math.round(Math.sin(elapsed * 2 + i) * 1);
        ctx.globalAlpha = 0.40;
        ctx.fillStyle = '#ffd88a';
        ctx.fillRect(lx - 1, ly - 1, 5, 4);
        ctx.globalAlpha = 1;
        ctx.fillStyle = ((i & 1) === 0) ? '#ffe6a3' : '#f7b294';
        ctx.fillRect(lx, ly, 3, 2);
      }

      // 5. Floating Hangang Riverfront Concert Deck Live Show (x: 468..626, y: 224..264)
      // Sweeping dual concert beams rising into the sunset sky
      const swayL = Math.round(Math.sin(elapsed * 2.1) * 18);
      const swayR = Math.round(Math.cos(elapsed * 1.9) * 18);
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ffe694';
      ctx.beginPath();
      ctx.moveTo(494, 232);
      ctx.lineTo(476 + swayL, 174);
      ctx.lineTo(496 + swayL, 174);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#8ef0ec';
      ctx.beginPath();
      ctx.moveTo(548, 232);
      ctx.lineTo(544 + swayR, 174);
      ctx.lineTo(564 + swayR, 174);
      ctx.closePath();
      ctx.fill();

      // Animated pulsing stage LED equalizer bars across backdrop screen (x: 496..546, y: 233..242)
      ctx.globalAlpha = 0.92;
      const beat = elapsed * 7.5;
      for (let b = 0; b < 10; b++) {
        const bh = 2 + Math.floor((Math.sin(beat + b * 0.9) * 0.5 + 0.5) * 6);
        ctx.fillStyle = EQ_COLS[b & 3];
        ctx.fillRect(497 + b * 5, 242 - bh, 3, bh);
      }

      // Waving cheering audience lightsticks (응원봉) bobbing to the concert beat!
      const wavePhase = Math.floor(elapsed * 5);
      for (let i = 0; i < FESTIVAL_CROWD_X.length; i++) {
        const gx = FESTIVAL_CROWD_X[i];
        const bob = ((wavePhase + i) & 1);
        const gy = (i < 9 ? 250 : 251) - bob;
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = GLOWSTICK_COLS[i & 3];
        ctx.fillRect(gx - 1, gy - 1, 3, 3);
        ctx.globalAlpha = 1;
        ctx.fillRect(gx, gy, 1, 2);
      }

      // Gentle rhythmic stage glow reflection rippling on river right below the deck
      const glowPulse = 0.22 + 0.10 * Math.sin(elapsed * 4.2);
      ColorUtils.fillRectAlpha(ctx, 488, 266, 68, 4, '#ffe08f', glowPulse);
      ColorUtils.fillRectAlpha(ctx, 502, 270, 42, 2, '#8ef0ec', glowPulse * 0.8);
      ctx.globalAlpha = 1;
    },

    _renderBeaconFireAndSmoke(ctx, elapsed) {
      // Lit center hearth on Namsan Beacon Mounds
      const fx = 1009;
      const fy = 420;
      const flick = Math.floor(elapsed * 8) & 1;

      // Soft warm firelight halo
      ColorUtils.fillRectAlpha(ctx, fx - 8, fy - 6, 18, 14, '#ffa84c', 0.24);

      // Flickering flame pixels
      ctx.fillStyle = '#e06438';
      ctx.fillRect(fx - 3, fy - 2 - flick, 7, 5 + flick);
      ctx.fillStyle = '#ffcf6e';
      ctx.fillRect(fx - 2, fy - 1, 5, 3);
      ctx.fillStyle = '#fff5cc';
      ctx.fillRect(fx - 1, fy, 3, 2);

      // Rising pixel smoke wisps drifting gently right
      ctx.fillStyle = '#e8dccc';
      for (let s = 0; s < 4; s++) {
        const p = (elapsed * 0.35 + s * 0.25) % 1;
        const sx = Math.round(fx + p * 18 + Math.sin(elapsed * 2 + s) * 2);
        const sy = Math.round(fy - 6 - p * 28);
        ctx.globalAlpha = (1 - p) * 0.42;
        ctx.fillRect(sx - 2, sy, 5, 4);
      }
      ctx.globalAlpha = 1;
    },

    _renderSpringAndCats(ctx, elapsed, cfg) {
      // Animated trickling mineral spring water inside Namsan Park
      const drop = Math.floor(elapsed * 9) % 5;
      ctx.fillStyle = '#9be0e0';
      ctx.fillRect(280, 639 + drop, 2, 4);
      ctx.fillStyle = '#e3f7f7';
      ctx.fillRect(278, 647, 6, 1);

      // Animated shimmering ripples flowing down the Namsan Park Brook (남산공원 냇가)
      ctx.fillStyle = '#e8f9fa';
      ctx.globalAlpha = 0.72;
      for (let r = 0; r < 6; r++) {
        const t = (elapsed * 0.45 + r * 0.167) % 1;
        const ry = Math.round(472 + t * 238);
        const rx = Math.round(322 - Math.sin(t * 3.14) * 16 + ((r & 1) ? 2 : -2));
        // Skip under the wooden footbridge (y: 593..608)
        if (ry >= 592 && ry <= 609) continue;
        ctx.fillRect(rx, ry, 2, 3);
      }
      ctx.globalAlpha = 1;

      // Live animated Badminton Shuttlecock arcing gracefully over the Namsan Park Court net!
      const rally = (elapsed * 1.15) % 2;
      const frac = rally < 1 ? rally : (2 - rally);
      const sx = Math.round(402 + frac * 54);
      const arcH = Math.round(Math.sin(frac * Math.PI) * 16);
      const sy = 656 - arcH;
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = '#140e0a';
      ctx.fillRect(sx, 663, 2, 1); // ground shadow
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#16110e';
      ctx.fillRect(sx - 1, sy - 1, 4, 4);
      ctx.fillStyle = '#fffbf0';
      ctx.fillRect(sx, sy, 2, 2);

      // Two pixel street cats with swaying tails
      const cats = cfg.cats;
      if (!cats) return;
      const out = cfg.palette.outline;
      const tailWag = Math.floor(elapsed * 2.5) & 1;
      for (let i = 0; i < cats.length; i++) {
        const c = cats[i];
        ctx.fillStyle = out;
        ctx.fillRect(c.x - 1, c.y - 1, 9, 7);
        ctx.fillStyle = c.col;
        ctx.fillRect(c.x, c.y, 7, 5);
        ctx.fillRect(c.x, c.y - 2, 2, 2);
        ctx.fillRect(c.x + 3, c.y - 2, 2, 2);
        ctx.fillStyle = c.stripe;
        ctx.fillRect(c.x + 4, c.y + 1, 2, 2);
        ctx.fillStyle = c.col;
        ctx.fillRect(c.x + 7, c.y + 2 - tailWag, 2, 2);
      }
    }
  };

  world.renderBehindEntities = function (ctx, elapsed) {
    SeoulEffects._renderBanpoFountainAndSebitseom(ctx, elapsed);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, mu, isCustomMap) {
    if (!isCustomMap) {
      SeoulEffects._renderBeaconFireAndSmoke(ctx, elapsed);
      SeoulEffects._renderSpringAndCats(ctx, elapsed, cfg);
      ColorUtils.fillRectAlpha(ctx, 734, 310, 58, 16, '#ffe296', 0.14);
    }
    ctx.globalAlpha = 1;
  };
})(window);
