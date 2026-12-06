/* ==========================================================================
   PixelCity Engine — renderer.js (City-Agnostic)
   MapBackdrop (Singleton Cache), Renderer, Game Loop, Dev Mode & Lazy Loader
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;
  const MathUtils = PixelCity.MathUtils;
  const SoundEngine = PixelCity.SoundEngine;
  const InputManager = PixelCity.InputManager;
  const CollisionSystem = PixelCity.CollisionSystem;
  const Camera = PixelCity.Camera;
  const DialogueSystem = PixelCity.DialogueSystem;
  const SpriteAtlas = PixelCity.SpriteAtlas;
  const EntityPool = PixelCity.EntityPool;

  const getConfig = () => PixelCity.activeWorld.config;

  const MapBackdrop = {
    canvas: null,
    ctx: null,
    customImageUrl: null,
    isCustom: false,

    init(maxPass) {
      const cfg = getConfig();
      if (!this.canvas) {
        this.canvas = document.createElement('canvas');
        this.canvas.width = cfg.width;
        this.canvas.height = cfg.height;
        this.ctx = this.canvas.getContext('2d');
      } else if (this.canvas.width !== cfg.width || this.canvas.height !== cfg.height) {
        this.canvas.width = cfg.width;
        this.canvas.height = cfg.height;
      }
      this.ctx.imageSmoothingEnabled = false;

      if (this.customImageUrl) {
        URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = null;
      }
      this.isCustom = false;
      this.renderProceduralMap(maxPass);
    },

    loadLocalFile(file, onDone) {
      if (!file || !file.type || !file.type.startsWith('image/')) return;
      const cfg = getConfig();
      const nextUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        if (this.customImageUrl) URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = nextUrl;
        this.isCustom = true;
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.clearRect(0, 0, cfg.width, cfg.height);
        this.ctx.drawImage(img, 0, 0, cfg.width, cfg.height);
        if (onDone) onDone(true);
      };
      img.onerror = () => URL.revokeObjectURL(nextUrl);
      img.src = nextUrl;
    },

    resetToProcedural(onDone) {
      if (this.customImageUrl) {
        URL.revokeObjectURL(this.customImageUrl);
        this.customImageUrl = null;
      }
      this.isCustom = false;
      this.renderProceduralMap(Game._devMode ? Game.devMaxPass : 0);
      if (onDone) onDone(false);
    },

    renderProceduralMap(maxPass) {
      const cfg = getConfig();
      const ctx = this.ctx;
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, cfg.width, cfg.height);
      if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderBackdrop === 'function') {
        const opts = (typeof maxPass === 'number' && maxPass > 0) ? { maxPass: maxPass } : null;
        PixelCity.activeWorld.renderBackdrop(ctx, cfg, MathUtils, PixelCity.DrawUtils, opts);
      }
      ctx.globalAlpha = 1;
    }
  };

  const Renderer = {
    displayCanvas: null,
    displayCtx: null,
    bufferCanvas: null,
    bufferCtx: null,
    debugMode: false,
    devRefImage: null,
    devRefVisible: false,
    devRefAlpha: 0.35,
    _resizeBound: false,

    init(displayCanvas) {
      const cfg = getConfig();
      this.displayCanvas = displayCanvas;
      if (!this.displayCtx) {
        this.displayCtx = displayCanvas.getContext('2d', { alpha: false });
      }
      this.displayCtx.imageSmoothingEnabled = false;

      if (!this.bufferCanvas) {
        this.bufferCanvas = document.createElement('canvas');
        this.bufferCanvas.width = cfg.width;
        this.bufferCanvas.height = cfg.height;
        this.bufferCtx = this.bufferCanvas.getContext('2d', { alpha: false });
      } else if (this.bufferCanvas.width !== cfg.width || this.bufferCanvas.height !== cfg.height) {
        this.bufferCanvas.width = cfg.width;
        this.bufferCanvas.height = cfg.height;
      }
      this.bufferCtx.imageSmoothingEnabled = false;

      this.resize();
      if (!this._resizeBound) {
        window.addEventListener('resize', () => this.resize());
        this._resizeBound = true;
      }
    },

    resize() {
      if (!this.displayCanvas || !PixelCity.activeWorld) return;
      const cfg = getConfig();
      const rect = this.displayCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(cfg.width, Math.round(rect.width * dpr));
      const targetH = Math.max(cfg.height, Math.round(rect.height * dpr));
      if (this.displayCanvas.width !== targetW || this.displayCanvas.height !== targetH) {
        this.displayCanvas.width = targetW;
        this.displayCanvas.height = targetH;
      }
      this.displayCtx.imageSmoothingEnabled = false;
    },

    render(elapsed, nearbyLandmark) {
      const cfg = getConfig();
      const bctx = this.bufferCtx;
      const effectsKit = PixelCity.EffectsKit;
      const preparedEffects = Game._preparedEffects;
      bctx.imageSmoothingEnabled = false;
      bctx.globalAlpha = 1;

      // 1. Blit cached city panorama backdrop
      bctx.drawImage(MapBackdrop.canvas, 0, 0);

      // 2. Animated background effects (declarative EffectsKit + world custom hook)
      if (!MapBackdrop.isCustom) {
        for (let i = 0; i < EntityPool.ferries.length; i++) EntityPool.ferries[i].render(bctx);
        if (effectsKit && preparedEffects && typeof effectsKit.renderBehind === 'function') {
          effectsKit.renderBehind(bctx, elapsed, preparedEffects, cfg, SpriteAtlas);
        }
        if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderBehindEntities === 'function') {
          PixelCity.activeWorld.renderBehindEntities(bctx, elapsed, cfg, MathUtils, SpriteAtlas);
        }
      }
      for (let i = 0; i < EntityPool.birds.length; i++) EntityPool.birds[i].render(bctx);

      // 3. Y-Sorted Entities (Player, NPCs, Props, Vehicles)
      EntityPool.sortByY();
      const list = EntityPool.ySortList;
      for (let i = 0; i < list.length; i++) {
        if (MapBackdrop.isCustom && list[i].sprite && !list[i].skin && list[i].skin !== 0) {
          continue;
        }
        list[i].render(bctx);
      }

      // 4. Foreground atmosphere (declarative EffectsKit + world custom hook)
      if (effectsKit && preparedEffects && typeof effectsKit.renderAbove === 'function') {
        effectsKit.renderAbove(bctx, elapsed, preparedEffects, cfg, SpriteAtlas, MapBackdrop.isCustom);
      }
      if (PixelCity.activeWorld && typeof PixelCity.activeWorld.renderAboveEntities === 'function') {
        PixelCity.activeWorld.renderAboveEntities(bctx, elapsed, cfg, MathUtils, MapBackdrop.isCustom);
      }
      bctx.globalAlpha = 1;

      // 5. Pixel '!' Interaction Prompt above Player when near a landmark
      if (nearbyLandmark && !DialogueSystem.active && EntityPool.player) {
        const frame = Math.floor(elapsed * 3.5) & 1;
        const scale = PixelCity.EntityFactory ? PixelCity.EntityFactory.getPerspectiveScale(EntityPool.player.y) : 1;
        const px = Math.round(EntityPool.player.x) - 7;
        const py = Math.round(EntityPool.player.y - 24 * scale) - 17;
        SpriteAtlas.drawBubble(bctx, frame, px, py);
      }

      // 6. Isolated ?dev=1 Reference Image Overlay & Debug Inspection Overlay
      if (Game._devMode) {
        if (this.devRefVisible && this.devRefImage && this.devRefImage.complete && this.devRefImage.naturalWidth > 0) {
          bctx.globalAlpha = this.devRefAlpha;
          bctx.drawImage(this.devRefImage, 0, 0, cfg.width, cfg.height);
          bctx.globalAlpha = 1;
        }
        if (this.debugMode) this._renderDebugOverlay(bctx);
      }

      // 7. Scale cropped Camera viewport to display canvas
      const dctx = this.displayCtx;
      dctx.imageSmoothingEnabled = false;
      const sx = Math.round(Camera.x);
      const sy = Math.round(Camera.y);
      const sw = Math.round(Camera.viewW);
      const sh = Math.round(Camera.viewH);
      dctx.drawImage(
        this.bufferCanvas,
        sx, sy, sw, sh,
        0, 0, this.displayCanvas.width, this.displayCanvas.height
      );
    },

    _renderDebugOverlay(ctx) {
      const cfg = getConfig();
      const W = cfg.width;
      const H = cfg.height;

      // 100px coordinate calibration grid
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.font = '10px monospace';
      for (let gx = 100; gx < W; gx += 100) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, H);
        ctx.stroke();
        ctx.fillText(String(gx), gx + 2, 11);
      }
      for (let gy = 100; gy < H; gy += 100) {
        ctx.beginPath();
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(W, gy + 0.5);
        ctx.stroke();
        ctx.fillText(String(gy), 3, gy - 3);
      }

      // RegionMask polygons & rects (cyan/blue translucent tint)
      const mask = PixelCity.activeWorld && PixelCity.activeWorld._lastRegionMask;
      if (mask && typeof mask.getRegions === 'function') {
        const regions = mask.getRegions();
        ctx.lineWidth = 1.5;
        for (let i = 0; i < regions.length; i++) {
          const r = regions[i];
          ctx.fillStyle = 'rgba(64, 206, 245, 0.22)';
          ctx.strokeStyle = 'rgba(104, 232, 255, 0.85)';
          if (r.type === 'rect') {
            ctx.fillRect(r.x, r.y, r.w, r.h);
            ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
          } else if (r.polygon && r.polygon.length >= 3) {
            ctx.beginPath();
            ctx.moveTo(r.polygon[0][0], r.polygon[0][1]);
            for (let k = 1; k < r.polygon.length; k++) {
              ctx.lineTo(r.polygon[k][0], r.polygon[k][1]);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      const zones = cfg.walkableZones || [];
      ctx.lineWidth = 2;
      for (let i = 0; i < zones.length; i++) {
        const poly = zones[i].polygon;
        if (!poly || poly.length < 3) continue;
        ctx.beginPath();
        ctx.moveTo(poly[0][0], poly[0][1]);
        for (let k = 1; k < poly.length; k++) ctx.lineTo(poly[k][0], poly[k][1]);
        ctx.closePath();
        ctx.fillStyle = 'rgba(92, 214, 92, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(130, 245, 130, 0.88)';
        ctx.stroke();
      }

      const cols = cfg.colliders || [];
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        ctx.fillStyle = 'rgba(225, 68, 58, 0.36)';
        ctx.fillRect(c.x, c.y, c.w, c.h);
        ctx.strokeStyle = 'rgba(255, 110, 96, 0.95)';
        ctx.strokeRect(c.x + 1, c.y + 1, c.w - 2, c.h - 2);
      }

      const lms = cfg.landmarks || [];
      for (let i = 0; i < lms.length; i++) {
        const l = lms[i];
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 210, 74, 0.22)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 230, 100, 0.95)';
        ctx.stroke();
        ctx.fillStyle = '#ffe97d';
        ctx.fillRect(l.x - 2, l.y - 2, 4, 4);
      }

      if (EntityPool.player) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(Math.round(EntityPool.player.x) - 2, Math.round(EntityPool.player.y) - 2, 4, 4);
      }

      if (InputManager.mouseInside) {
        const mx = InputManager.mouseMapX;
        const my = InputManager.mouseMapY;
        ctx.fillStyle = '#7ef2ee';
        ctx.fillRect(mx - 7, my, 15, 2);
        ctx.fillRect(mx, my - 7, 2, 15);
      }
      ctx.lineWidth = 1;
    }
  };

  function _findManifestEntry(worldId) {
    const manifest = PixelCity.Manifest || [];
    for (let i = 0; i < manifest.length; i++) {
      if (manifest[i] && manifest[i].id === worldId) return manifest[i];
    }
    return null;
  }

  function _collectCatalogIds() {
    const ids = [];
    const manifest = PixelCity.Manifest || [];
    for (let i = 0; i < manifest.length; i++) {
      const entry = manifest[i];
      if (entry && entry.id && ids.indexOf(entry.id) === -1) {
        ids.push(entry.id);
      }
    }
    const worldKeys = Object.keys(PixelCity.Worlds || {});
    for (let i = 0; i < worldKeys.length; i++) {
      if (ids.indexOf(worldKeys[i]) === -1) {
        ids.push(worldKeys[i]);
      }
    }
    return ids;
  }

  const Game = {
    rafId: 0,
    lastTime: 0,
    elapsed: 0,
    nearbyLandmark: null,
    _preparedEffects: null,
    _eventsBound: false,
    _devInitialized: false,
    _devMode: /(?:^|[?&])dev=1(?:&|$)/.test(window.location.search),
    devMaxPass: 0,
    _boundLoop: null,

    _lastZoneText: '',

    elZone: null,
    elCitySelect: null,
    elHints: null,
    elBtnGuide: null,
    elBtnMute: null,
    elBtnHideUI: null,
    elViewport: null,
    guideVisible: false,
    uiHidden: false,

    _initDevParams() {
      if (!this._devMode || this._devInitialized) return;
      this._devInitialized = true;
      const params = new URLSearchParams(window.location.search);
      const mp = parseInt(params.get('maxPass'), 10);
      this.devMaxPass = (Number.isFinite(mp) && mp > 0) ? mp : 0;

      const ra = parseFloat(params.get('refAlpha'));
      Renderer.devRefAlpha = Number.isFinite(ra) ? MathUtils.clamp(ra, 0, 1) : 0.35;

      const refUrl = params.get('ref');
      if (refUrl) {
        const img = new Image();
        img.onload = () => {
          Renderer.devRefImage = img;
          Renderer.devRefVisible = true;
        };
        img.src = refUrl;
      }
    },

    init() {
      this._initDevParams();

      const canvas = document.getElementById('game-canvas');
      this.elZone = document.getElementById('hud-zone-name');
      this.elCitySelect = document.getElementById('hud-city-select');
      this.elHints = document.getElementById('hud-hints');
      this.elBtnGuide = document.getElementById('btn-guide');
      this.elBtnMute = document.getElementById('btn-mute');
      this.elBtnHideUI = document.getElementById('btn-hide-ui');
      this.elViewport = document.getElementById('game-shell');

      const cfg = getConfig();
      this._lastZoneText = '';
      SpriteAtlas.init();
      MapBackdrop.init(this._devMode ? this.devMaxPass : 0);
      EntityPool.init();
      Camera.init(EntityPool.player);
      Renderer.init(canvas);

      this._preparedEffects = (
        PixelCity.EffectsKit &&
        typeof PixelCity.EffectsKit.prepare === 'function' &&
        cfg.effects
      ) ? PixelCity.EffectsKit.prepare(cfg.effects) : null;

      if (!this._eventsBound) {
        DialogueSystem.init();
        InputManager.init(canvas);
        this._bindActions();
        this._eventsBound = true;
      } else {
        DialogueSystem.close();
      }

      this._syncCitySelector();
      this._syncButtons();

      if (!this._boundLoop) {
        this._boundLoop = (t) => this.loop(t);
      }
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this._boundLoop);
    },

    _bindActions() {
      const handleInteract = () => {
        if (DialogueSystem.active) {
          DialogueSystem.advance();
        } else if (this.nearbyLandmark) {
          DialogueSystem.open(this.nearbyLandmark);
        }
      };

      const handleGuide = () => {
        this.guideVisible = !this.guideVisible;
        if (this.elHints) this.elHints.classList.toggle('hidden', !this.guideVisible);
        SoundEngine.click();
        this._syncButtons();
      };

      const handleMute = () => {
        SoundEngine.toggleMute();
        this._syncButtons();
      };

      const handleHideUI = () => {
        this.uiHidden = !this.uiHidden;
        this.elViewport.classList.toggle('ui-hidden', this.uiHidden);
        this.elBtnHideUI.textContent = this.uiHidden ? 'SHOW' : 'HIDE';
        SoundEngine.click();
      };

      InputManager.onInteract = handleInteract;
      InputManager.onMuteToggle = handleMute;
      InputManager.onHideUIToggle = handleHideUI;

      // Keep debug & pass/ref inspection strictly isolated behind ?dev=1 query parameter
      if (this._devMode) {
        InputManager.onDebugToggle = () => {
          Renderer.debugMode = !Renderer.debugMode;
          SoundEngine.click();
        };
        InputManager.onCanvasClick = (mx, my) => {
          if (Renderer.debugMode) {
            console.log('[Calibration] Clicked map coord: [' + mx + ', ' + my + ']');
          }
        };
        InputManager.onDevPassKey = (passNum) => {
          this.devMaxPass = passNum;
          MapBackdrop.renderProceduralMap(this.devMaxPass);
          SoundEngine.click();
          console.log('[Dev] Backdrop maxPass = ' + (passNum > 0 ? passNum : 'ALL'));
        };
        InputManager.onDevRefToggle = () => {
          if (!Renderer.devRefImage) return;
          Renderer.devRefVisible = !Renderer.devRefVisible;
          SoundEngine.click();
        };
        InputManager.onDevRefAlpha = (delta) => {
          if (!Renderer.devRefImage) return;
          Renderer.devRefAlpha = MathUtils.clamp(
            Math.round((Renderer.devRefAlpha + delta) * 10) / 10,
            0,
            1
          );
          SoundEngine.click();
        };
      }

      if (this.elBtnGuide) {
        this.elBtnGuide.addEventListener('click', () => { SoundEngine.unlock(); handleGuide(); });
      }
      if (this.elBtnMute) {
        this.elBtnMute.addEventListener('click', () => { SoundEngine.unlock(); handleMute(); });
      }
      if (this.elBtnHideUI) {
        this.elBtnHideUI.addEventListener('click', () => { SoundEngine.unlock(); handleHideUI(); });
      }
      if (this.elCitySelect) {
        this.elCitySelect.addEventListener('change', (e) => {
          const nextId = e.target.value;
          const isKnown = !!(nextId && (PixelCity.Worlds[nextId] || _findManifestEntry(nextId)));
          if (isKnown && (!PixelCity.activeWorld || PixelCity.activeWorld.id !== nextId)) {
            SoundEngine.unlock();
            SoundEngine.click();
            PixelCity.switchWorld(nextId).catch((err) => {
              console.error('[PixelCity] Failed to switch city:', err);
              if (PixelCity.activeWorld && this.elCitySelect) {
                this.elCitySelect.value = PixelCity.activeWorld.id;
              }
            });
          }
        });
      }
    },

    _syncCitySelector() {
      if (!this.elCitySelect) return;
      const catalogIds = _collectCatalogIds();
      this.elCitySelect.innerHTML = '';
      for (let i = 0; i < catalogIds.length; i++) {
        const id = catalogIds[i];
        const pack = PixelCity.Worlds[id];
        const manifestEntry = _findManifestEntry(id);
        const label = (pack && pack.name) || (manifestEntry && manifestEntry.name) || id;
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = String(label).toUpperCase();
        this.elCitySelect.appendChild(opt);
      }
      if (PixelCity.activeWorld) {
        this.elCitySelect.value = PixelCity.activeWorld.id;
      }
      const isSingle = catalogIds.length <= 1;
      this.elCitySelect.disabled = isSingle;
      this.elCitySelect.classList.toggle('is-single', isSingle);
    },

    _syncButtons() {
      if (this.elBtnGuide) {
        this.elBtnGuide.classList.toggle('is-active', this.guideVisible);
      }
      if (this.elBtnMute) {
        this.elBtnMute.textContent = SoundEngine.muted ? 'MUTE' : 'SOUND';
        this.elBtnMute.classList.toggle('is-active', !SoundEngine.muted);
      }
    },

    _findNearbyLandmark() {
      if (!EntityPool.player) return null;
      const px = EntityPool.player.x;
      const py = EntityPool.player.y;
      const lms = getConfig().landmarks || [];
      let best = null;
      let bestDistSq = Infinity;
      for (let i = 0; i < lms.length; i++) {
        const l = lms[i];
        const dSq = MathUtils.distSq(px, py, l.x, l.y);
        if (dSq <= l.radius * l.radius && dSq < bestDistSq) {
          best = l;
          bestDistSq = dSq;
        }
      }
      return best;
    },

    _syncHUD() {
      if (!EntityPool.player) return;
      const zone = CollisionSystem.getZoneName(EntityPool.player.x, EntityPool.player.y);
      if (zone !== this._lastZoneText) {
        this._lastZoneText = zone;
        if (this.elZone) this.elZone.textContent = zone;
      }
    },

    loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;

      EntityPool.updateAll(dt, this.elapsed);
      if (EntityPool.player) {
        Camera.follow(EntityPool.player.x, EntityPool.player.y, dt);
      }
      DialogueSystem.update(dt);
      this.nearbyLandmark = this._findNearbyLandmark();
      this._syncHUD();

      Renderer.render(this.elapsed, this.nearbyLandmark);

      this.rafId = requestAnimationFrame(this._boundLoop);
    }
  };

  const _appliedThemeKeys = [];
  function applyWorldTheme(theme) {
    const rootStyle = document.documentElement.style;
    for (let i = 0; i < _appliedThemeKeys.length; i++) {
      rootStyle.removeProperty(_appliedThemeKeys[i]);
    }
    _appliedThemeKeys.length = 0;
    if (theme && typeof theme === 'object') {
      const keys = Object.keys(theme);
      for (let i = 0; i < keys.length; i++) {
        rootStyle.setProperty(keys[i], theme[keys[i]]);
        _appliedThemeKeys.push(keys[i]);
      }
    }
  }

  const _loadedScripts = Object.create(null);
  const _loadingWorlds = Object.create(null);
  let _switchToken = 0;

  function _loadScript(src) {
    if (_loadedScripts[src]) {
      return _loadedScripts[src];
    }
    const promise = new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = function () { resolve(src); };
      script.onerror = function () {
        delete _loadedScripts[src];
        reject(new Error('Failed to load world script: ' + src));
      };
      (document.body || document.head).appendChild(script);
    });
    _loadedScripts[src] = promise;
    return promise;
  }

  function _activateLoadedWorld(pack) {
    if (Game.rafId) {
      cancelAnimationFrame(Game.rafId);
      Game.rafId = 0;
    }
    SpriteAtlas.disposeWorld();
    EntityPool.dispose();
    Game._preparedEffects = null;

    PixelCity.activeWorld = pack;
    applyWorldTheme(pack.theme);
    const cityLabel = pack.name || pack.title || pack.id;
    document.title = cityLabel ? ('Pixel City — ' + cityLabel) : 'Pixel City';
    Game.init();
    return pack;
  }

  PixelCity.MapBackdrop = MapBackdrop;
  PixelCity.Renderer = Renderer;
  PixelCity.Game = Game;

  // Lazy-load a world pack from PixelCity.Manifest on demand (deduped)
  PixelCity.loadWorld = function (worldId) {
    if (PixelCity.Worlds[worldId]) {
      return Promise.resolve(PixelCity.Worlds[worldId]);
    }
    if (_loadingWorlds[worldId]) {
      return _loadingWorlds[worldId];
    }
    const entry = _findManifestEntry(worldId);
    if (!entry || !Array.isArray(entry.scripts) || entry.scripts.length === 0) {
      return Promise.reject(new Error('Unknown PixelCity world pack: ' + worldId));
    }

    let chain = Promise.resolve();
    for (let i = 0; i < entry.scripts.length; i++) {
      const src = entry.scripts[i];
      chain = chain.then(function () {
        return _loadScript(src);
      });
    }

    const loadPromise = chain.then(function () {
      delete _loadingWorlds[worldId];
      const pack = PixelCity.Worlds[worldId];
      if (!pack) {
        throw new Error('World scripts loaded but pack not registered: ' + worldId);
      }
      return pack;
    }, function (err) {
      delete _loadingWorlds[worldId];
      throw err;
    });

    _loadingWorlds[worldId] = loadPromise;
    return loadPromise;
  };

  // Boot synchronously if loaded, otherwise lazy-load via switchWorld
  PixelCity.boot = function (worldId) {
    const pack = PixelCity.Worlds[worldId];
    if (!pack) {
      return PixelCity.switchWorld(worldId);
    }
    return _activateLoadedWorld(pack);
  };

  // Dispose active world cleanly, lazy-load target world if needed, and boot it
  PixelCity.switchWorld = function (worldId) {
    const token = ++_switchToken;
    return PixelCity.loadWorld(worldId).then(function (pack) {
      if (token !== _switchToken) return pack;
      return _activateLoadedWorld(pack);
    });
  };

  // Centralized bootstrap: boots ?city=<id> or the first manifest/registered world pack
  window.addEventListener('load', function () {
    const catalogIds = _collectCatalogIds();
    if (catalogIds.length === 0) return;

    const match = window.location.search.match(/(?:^|[?&])city=([a-z0-9_-]+)/i);
    let requested = catalogIds[0];
    if (match) {
      const candidate = match[1].toLowerCase();
      for (let i = 0; i < catalogIds.length; i++) {
        if (catalogIds[i].toLowerCase() === candidate) {
          requested = catalogIds[i];
          break;
        }
      }
    }

    PixelCity.switchWorld(requested).catch(function (err) {
      console.error('[PixelCity] Failed to boot initial world "' + requested + '":', err);
    });
  });
})(window);
