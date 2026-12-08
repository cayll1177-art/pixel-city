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
      id: 'seoul',
      name: 'Seoul',
      country: 'South Korea',
      title: 'Namsan & Seoul Panorama',
      scripts: [
        'worlds/seoul/map-config.js?v=1.0.0',
        'worlds/seoul/sprites.js?v=1.0.0',
        'worlds/seoul/backdrop.js?v=1.0.0',
        'worlds/seoul/effects.js?v=1.0.0'
      ]
    },
    {
      id: 'napoli',
      name: 'Napoli Racing',
      country: 'Italy',
      title: 'Mediterranean Racing Championship',
      scripts: [
        'worlds/napoli/map-config.js?v=1.0.0',
        'worlds/napoli/sprites.js?v=1.0.0',
        'worlds/napoli/backdrop.js?v=1.0.0',
        'worlds/napoli/effects.js?v=1.0.0'
      ]
    }
  ]);
})(window);
