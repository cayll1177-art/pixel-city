/* ==========================================================================
   PixelCity World Catalog — worlds/manifest.js
   Lightweight metadata registry for O(1) lazy loading of city world packs.
   Add new cities here; scripts are fetched on demand when selected or booted.
   ========================================================================== */
(function (global) {
  'use strict';
  const PixelCity = global.PixelCity;
  if (!PixelCity || typeof PixelCity.registerManifest !== 'function') return;
  PixelCity.registerManifest([
    {
      id: 'busan',
      name: '釜山',
      country: '韩国',
      title: '广安大桥、海云台与札嘎其港',
      scripts: [
        'worlds/busan/map-config.js?v=1.0.0',
        'worlds/busan/sprites.js?v=1.0.0',
        'worlds/busan/backdrop.js?v=1.0.0',
        'worlds/busan/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'seoul',
      name: '首尔',
      country: '韩国',
      title: '南山与首尔全景',
      scripts: [
        'worlds/seoul/map-config.js?v=1.0.0',
        'worlds/seoul/sprites.js?v=1.0.0',
        'worlds/seoul/backdrop.js?v=1.0.0',
        'worlds/seoul/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'napoli',
      name: '那不勒斯',
      country: '意大利',
      title: '地中海赛车锦标赛',
      scripts: [
        'worlds/napoli/map-config.js?v=1.0.0',
        'worlds/napoli/sprites.js?v=1.0.0',
        'worlds/napoli/backdrop.js?v=1.0.0',
        'worlds/napoli/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'bang-bao',
      name: '邦宝',
      country: '泰国',
      title: '邦宝码头与象岛泻湖',
      scripts: [
        'worlds/bang-bao/map-config.js?v=1.0.0',
        'worlds/bang-bao/sprites.js?v=1.0.0',
        'worlds/bang-bao/backdrop-pass1.js?v=1.0.0',
        'worlds/bang-bao/backdrop-pass2.js?v=1.0.0',
        'worlds/bang-bao/backdrop-pass3.js?v=1.0.0',
        'worlds/bang-bao/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'preikestolen',
      name: '布道石',
      country: '挪威',
      title: '布道石与吕瑟峡湾 (604米)',
      scripts: [
        'worlds/preikestolen/map-config.js?v=1.0.0',
        'worlds/preikestolen/sprites.js?v=1.0.0',
        'worlds/preikestolen/backdrop-pass1.js?v=1.0.0',
        'worlds/preikestolen/backdrop-pass2.js?v=1.0.0',
        'worlds/preikestolen/backdrop-pass3.js?v=1.0.0',
        'worlds/preikestolen/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'niagara',
      name: '尼亚加拉瀑布',
      country: '加拿大 / 美国',
      title: '马蹄瀑布、美国瀑布与尼亚加拉峡谷',
      scripts: [
        'worlds/niagara/map-config.js?v=1.0.0',
        'worlds/niagara/sprites.js?v=1.0.0',
        'worlds/niagara/backdrop-pass1.js?v=1.0.0',
        'worlds/niagara/backdrop-pass2.js?v=1.0.0',
        'worlds/niagara/backdrop-pass3.js?v=1.0.0',
        'worlds/niagara/effects.js?v=1.0.0'
      ]
    }
  ]);
})(window);
