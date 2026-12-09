/* ==========================================================================
   World Pack: Preikestolen — effects.js (7th Master Finish)
   STRICT ZERO-GC (zero dynamic rgba/hsla strings, zero per-frame allocations!)
   - Behind: Concentrated golden water sparkles along sun-reflection column,
             animated twin waterfall droplets & 2x2 mist, gliding Lysefjord
             cruise ship with gracefully extended curved golden V-wake arching
             smoothly to (760, 408) in the sun column.
   - Above:  3 luminous diagonal golden godray shafts streaming from sun
             (815, 160) across the dark right mountain slope, fading out
             smoothly in 3 vertical attenuation segments ABOVE the right
             shoreline, plus 4 flapping birds & golden mountain motes.
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const world = PixelCity.Worlds.preikestolen;

  const GLINT_X = [
    756, 774, 792, 810, 762, 782, 804, 824,
    754, 776, 798, 818, 836, 764, 786, 808,
    828, 758, 780, 802, 824, 844, 768, 792,
    814, 836, 776, 800, 822, 846, 790, 812
  ];
  const GLINT_Y = [
    336, 344, 352, 360, 368, 376, 384, 392,
    400, 408, 416, 424, 432, 440, 448, 456,
    464, 472, 480, 488, 496, 504, 512, 520,
    528, 536, 542, 548, 554, 540, 326, 330
  ];
  const GLINT_W = [
    12, 16, 10, 14, 18, 12, 16, 10,
    14, 18, 14, 12, 10, 16, 18, 14,
    12, 14, 16, 14, 10,  8, 12, 14,
    12, 10, 10, 12,  8,  8, 14, 12
  ];
  const GLINT_COL = [
    '#fff4d4', '#fce0a6', '#fff4d4', '#e8b274',
    '#fff4d4', '#fce0a6', '#e8b274', '#fff4d4',
    '#fce0a6', '#fff4d4', '#e8b274', '#fce0a6',
    '#fff4d4', '#e8b274', '#fce0a6', '#fff4d4',
    '#fce0a6', '#e8b274', '#fff4d4', '#fce0a6',
    '#e8b274', '#fce0a6', '#fff4d4', '#e8b274',
    '#fce0a6', '#fff4d4', '#e8b274', '#fce0a6',
    '#fff4d4', '#e8b274', '#fff4d4', '#fce0a6'
  ];

  const WF1_X  = 1246;
  const WF1_Y0 = 384;
  const WF1_H  = 38;
  const WF2_X  = 1228;
  const WF2_Y0 = 424;
  const WF2_H  = 44;

  const BIRD_X   = [640, 696, 828, 758];
  const BIRD_Y   = [ 86, 102, 184, 126];
  const BIRD_W   = [ 14,  12,  14,  10];
  const BIRD_SPD = [ 12,  10,  11,   9];
  const BIRD_PH  = [0.2, 1.5, 2.7, 3.6];

  const MOTE_X   = [118, 174, 232, 290, 348, 404, 462, 520, 574, 628, 686, 254, 434, 602];
  const MOTE_Y   = [436, 492, 400, 468, 526, 422, 386, 448, 366, 426, 390, 550, 494, 470];
  const MOTE_SPD = [ 12,  10,  14,  11,  13,  12,  16,  10,  12,  14,  11,   9,  13,  11];
  const MOTE_PH  = [0.0, 0.8, 1.6, 2.4, 3.2, 4.0, 4.8, 5.6, 0.5, 1.9, 3.1, 4.4, 5.2, 2.1];

  const RAY_TOP_X = [798, 824, 852];
  const RAY_TOP_W = [ 18,  22,  18];
  const RAY_BOT_X = [854, 932, 1018];
  const RAY_BOT_Y = [322, 356, 384];
  const RAY_BOT_W = [ 34,  42,  36];
  const RAY_PH    = [0.0, 1.4, 2.9];

  const LAYER_PAD_TOP = [28, 16,  7,  0];
  const LAYER_PAD_BOT = [48, 28, 12,  0];
  const LAYER_ALPHA   = [0.022, 0.036, 0.050, 0.064];
  const SEG_T0        = [0.0, 0.45, 0.74];
  const SEG_T1        = [0.45, 0.74, 1.0];
  const SEG_ALPHA_MUL = [1.0, 0.62, 0.24];

  const WAKE_STEPS = 46;
  const WAKE_COLOR_OUT = '#e8b274';
  const WAKE_COLOR_MID = '#fce0a6';
  const WAKE_COLOR_HI  = '#fff6dc';

  const PreikestolenEffects = {
    _renderFjordShimmer(ctx, elapsed) {
      for (let i = 0; i < GLINT_X.length; i++) {
        const wave = Math.sin(elapsed * 2.5 + i * 1.23);
        if (wave > -0.1) {
          const gx = GLINT_X[i] + Math.round(Math.sin(elapsed * 0.7 + i) * 2);
          const gy = GLINT_Y[i];
          const w = wave > 0.5 ? GLINT_W[i] : (GLINT_W[i] >> 1) + 2;
          ctx.fillStyle = GLINT_COL[i];
          ctx.globalAlpha = 0.22 + (wave + 0.1) * 0.42;
          ctx.fillRect(gx, gy, w, wave > 0.75 ? 2 : 1);
        }
      }
      ctx.globalAlpha = 1;
    },

    _renderWaterfalls(ctx, elapsed) {
      for (let i = 0; i < 5; i++) {
        const frac = (i * 0.20 + elapsed * 0.92) % 1;
        const dy = WF1_Y0 + Math.round(frac * (WF1_H - 3));
        const dx = WF1_X - Math.round(frac * 4) + ((i & 1) === 0 ? 0 : 2);
        ctx.fillStyle = (i & 1) === 0 ? '#f5f8fa' : '#d8e2e8';
        ctx.globalAlpha = 0.52 + (1 - frac) * 0.28;
        ctx.fillRect(dx, dy, 2, 4);
      }
      for (let m = 0; m < 3; m++) {
        const mf = (m * 0.33 + elapsed * 0.52) % 1;
        const mx = Math.round(WF1_X - 4 + m * 2 + Math.sin(elapsed * 2.0 + m) * 1.5);
        const my = Math.round(WF1_Y0 + WF1_H - 2 - mf * 5);
        ctx.fillStyle = '#dce4e8';
        ctx.globalAlpha = (1 - mf) * 0.36;
        ctx.fillRect(mx, my, 2, 2);
      }

      for (let i = 0; i < 6; i++) {
        const frac = (i / 6 + elapsed * 1.02 + 0.25) % 1;
        const dy = WF2_Y0 + Math.round(frac * (WF2_H - 4));
        const dx = WF2_X - Math.round(frac * 7) + (i % 3);
        ctx.fillStyle = (i & 1) === 0 ? '#f5f8fa' : '#d8e2e8';
        ctx.globalAlpha = 0.55 + (1 - frac) * 0.30;
        ctx.fillRect(dx, dy, 2, 4);
      }
      for (let m = 0; m < 5; m++) {
        const mf = (m * 0.20 + elapsed * 0.58) % 1;
        const mx = Math.round(WF2_X - 8 + m * 3 + Math.sin(elapsed * 1.8 + m * 1.2) * 2);
        const my = Math.round(WF2_Y0 + WF2_H - 2 - mf * 7);
        ctx.fillStyle = '#dce4e8';
        ctx.globalAlpha = (1 - mf) * 0.40;
        ctx.fillRect(mx, my, 2, 2);
      }

      ctx.globalAlpha = 1;
    },

    _renderFjordCruise(ctx, elapsed, dt, atlas) {
      const osc = Math.sin(dt * 0.14);
      const boatX = Math.round(996 - osc * 82);
      const boatY = Math.round(502 - osc * 34 + Math.sin(elapsed * 1.6) * 0.8);

      const sternX = boatX - 30;
      const sternY = boatY - 6;
      const targetX = 760;
      const targetY = 408;
      const dx = targetX - sternX;
      const dy = targetY - sternY;

      // Soft curved golden wake wash merging seamlessly into the sun column at (760, 408)
      ctx.fillStyle = WAKE_COLOR_OUT;
      ctx.globalAlpha = 0.18;
      ctx.beginPath();
      ctx.moveTo(sternX, sternY);
      ctx.quadraticCurveTo(sternX + dx * 0.44, sternY + dy * 0.20 - 30, targetX - 6, targetY - 42);
      ctx.lineTo(targetX - 10, targetY + 26);
      ctx.quadraticCurveTo(sternX + dx * 0.46, sternY + dy * 0.70 + 18, sternX, sternY + 6);
      ctx.closePath();
      ctx.fill();

      const phaseShift = (elapsed * 1.45) % 1;
      for (let w = 0; w < WAKE_STEPS; w++) {
        const frac = (w + phaseShift) / WAKE_STEPS;
        const curveY = Math.sin(frac * Math.PI) * 16.0;
        const wx = Math.round(sternX + dx * frac);
        const wy = Math.round(sternY + dy * frac + curveY);

        const outerUp = Math.round(2 + Math.pow(frac, 0.78) * 46);
        const outerDn = Math.round(2 + Math.pow(frac, 0.88) * 28);
        const innerUp = Math.round(outerUp * 0.54);
        const innerDn = Math.round(outerDn * 0.56);
        const dashLen = 11 + Math.round(frac * 18);
        const fade = Math.pow(1 - frac, 0.58);

        ctx.fillStyle = WAKE_COLOR_OUT;
        ctx.globalAlpha = fade * 0.50;
        ctx.fillRect(wx - 4, wy - outerUp - 2, dashLen + 6, 2);
        ctx.fillRect(wx - 4, wy + outerDn + 1, dashLen + 5, 2);

        ctx.fillStyle = WAKE_COLOR_MID;
        ctx.globalAlpha = fade * 0.88;
        ctx.fillRect(wx, wy - outerUp, dashLen + 2, 2);
        ctx.fillRect(wx, wy + outerDn - 1, dashLen, 2);

        ctx.fillStyle = WAKE_COLOR_HI;
        ctx.globalAlpha = fade * 0.62;
        ctx.fillRect(wx + 2, wy - innerUp, dashLen - 2, 1);
        ctx.fillRect(wx + 2, wy + innerDn, dashLen - 2, 1);

        ctx.fillStyle = (w & 1) === 0 ? WAKE_COLOR_HI : WAKE_COLOR_MID;
        ctx.globalAlpha = fade * 0.44;
        ctx.fillRect(wx + 4, wy, dashLen - 4, 1);
      }

      ctx.fillStyle = WAKE_COLOR_HI;
      ctx.globalAlpha = 0.90;
      ctx.fillRect(sternX - 9, sternY - 1, 13, 3);
      ctx.fillStyle = WAKE_COLOR_MID;
      ctx.globalAlpha = 0.64;
      ctx.fillRect(sternX - 20, sternY - 2, 16, 4);

      ctx.globalAlpha = 1;

      const sprite = atlas && (
        (atlas.props && atlas.props.fjordCruise) ||
        (atlas.worldSprites && atlas.worldSprites.fjordCruise)
      );
      if (sprite && sprite.width > 0) {
        ctx.drawImage(sprite, boatX - 38, boatY - 18);
      }
    },

    _renderSunbeams(ctx, elapsed) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = '#ffe49c';

      for (let i = 0; i < RAY_TOP_X.length; i++) {
        const breathe = 0.92 + 0.10 * Math.sin(elapsed * 0.45 + RAY_PH[i]);
        const tx = RAY_TOP_X[i];
        const tw = RAY_TOP_W[i];
        const bx = RAY_BOT_X[i];
        const by = RAY_BOT_Y[i];
        const bw = RAY_BOT_W[i];

        for (let layer = 0; layer < 4; layer++) {
          const pt = LAYER_PAD_TOP[layer];
          const pb = LAYER_PAD_BOT[layer];
          const baseAlpha = LAYER_ALPHA[layer] * breathe;

          const topL = tx - pt;
          const topR = tx + tw + pt;
          const botL = bx - pb;
          const botR = bx + bw + pb;

          for (let seg = 0; seg < 3; seg++) {
            const t0 = SEG_T0[seg];
            const t1 = SEG_T1[seg];
            const y0 = 158 + (by - 158) * t0;
            const y1 = 158 + (by - 158) * t1;
            ctx.globalAlpha = baseAlpha * SEG_ALPHA_MUL[seg];
            ctx.beginPath();
            ctx.moveTo(topL + (botL - topL) * t0, y0);
            ctx.lineTo(topR + (botR - topR) * t0, y0);
            ctx.lineTo(topR + (botR - topR) * t1, y1);
            ctx.lineTo(topL + (botL - topL) * t1, y1);
            ctx.closePath();
            ctx.fill();
          }
        }
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.restore();
    },

    _renderFjordBirds(ctx, elapsed, dt) {
      for (let i = 0; i < BIRD_X.length; i++) {
        const span = BIRD_W[i];
        const half = span >> 1;
        const mid = Math.max(2, Math.round(half * 0.48));
        const bx = Math.round(BIRD_X[i] + Math.sin(dt * 0.25 + BIRD_PH[i]) * BIRD_SPD[i]);
        const by = Math.round(BIRD_Y[i] + Math.sin(elapsed * 1.5 + BIRD_PH[i]) * 2.5);
        const flap = Math.sin(elapsed * 4.2 + BIRD_PH[i] * 2.0);
        const arch = Math.round(2 + flap * 2.0);
        const tipY = Math.round(flap * 2.2);

        ctx.strokeStyle = '#3d2c28';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bx - half, by - tipY);
        ctx.lineTo(bx - mid, by - arch);
        ctx.lineTo(bx, by + 1);
        ctx.lineTo(bx + mid, by - arch);
        ctx.lineTo(bx + half, by - tipY);
        ctx.stroke();

        ctx.fillStyle = '#3d2c28';
        ctx.fillRect(bx - 1, by, 2, 1);
      }
    },

    _renderGoldenMotes(ctx, elapsed) {
      ctx.fillStyle = '#ffe6a0';
      for (let i = 0; i < MOTE_X.length; i++) {
        const ph = MOTE_PH[i];
        const mx = Math.round(MOTE_X[i] + Math.sin(elapsed * 0.45 + ph) * MOTE_SPD[i]);
        const my = Math.round(MOTE_Y[i] - ((elapsed * 4.2 + i * 7) % 24) + Math.cos(elapsed * 0.85 + ph) * 3);
        const twinkle = 0.20 + 0.42 * (0.5 + 0.5 * Math.sin(elapsed * 2.6 + ph));
        ctx.globalAlpha = twinkle;
        ctx.fillRect(mx, my, (i & 3) === 0 ? 2 : 1, (i & 3) === 0 ? 2 : 1);
      }
      ctx.globalAlpha = 1;
    }
  };

  world.renderBehindEntities = function (ctx, elapsed, cfg, MathUtils, atlas) {
    const dt = elapsed - 1.0;
    const spriteAtlas = atlas || PixelCity.SpriteAtlas;
    PreikestolenEffects._renderFjordShimmer(ctx, elapsed);
    PreikestolenEffects._renderWaterfalls(ctx, elapsed);
    PreikestolenEffects._renderFjordCruise(ctx, elapsed, dt, spriteAtlas);
    ctx.globalAlpha = 1;
  };

  world.renderAboveEntities = function (ctx, elapsed, cfg, MathUtils, isCustomMap) {
    if (!isCustomMap) {
      const dt = elapsed - 1.0;
      PreikestolenEffects._renderSunbeams(ctx, elapsed);
      PreikestolenEffects._renderFjordBirds(ctx, elapsed, dt);
      PreikestolenEffects._renderGoldenMotes(ctx, elapsed);
    }
    ctx.globalAlpha = 1;
  };
})(window);
