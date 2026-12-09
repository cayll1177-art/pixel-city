/* ==========================================================================
   World Pack: Preikestolen (Norway) — map-config.js (3rd Artisan Pass)
   Pulpit Rock & Lysefjord (604m) — Golden Hour Nordic Fjord Panorama
   - 2 seamlessly overlapping walkable zones: hiking_trail + pulpit_plateau
   - 3 non-blocking colliders (signpost base, trail boulder, foreground cairn)
   - 12 authentic Norwegian landmarks (100% reachable)
   - Perspective scale (1.35..1.75) matching static plateau hiker height (~32-42px)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Preikestolen Plateau',

    palette: {
      skyTopLeft: '#72586c',
      skyTopMid: '#986e78',
      skyMidPeach: '#e09a6a',
      skyHorizonGold: '#fcdc94',
      sunCore: '#fff6d1',

      cloudLit: '#fce0a2',
      cloudWarm: '#e8a26e',
      cloudMid: '#c98474',
      cloudShadow: '#745a6e',

      mountainFar: '#cfa486',
      mountainMid: '#b88c7e',
      mountainMidDark: '#716274',

      cliffLeftLit: '#b89674',
      cliffLeftWarm: '#927a66',
      cliffLeftMid: '#6a5e58',
      cliffLeftDark: '#2d2930',
      cliffMoss: '#364226',

      fjordRidgeLit: '#a6886a',
      fjordRidgeOlive: '#364226',
      fjordRidgeDark: '#26252c',
      fjordRidgeDeep: '#222a1c',
      sunbeamWash: '#ffe49c',

      plateauLit: '#f5d494',
      plateauMid: '#e6be82',
      plateauTan: '#d4a46a',
      plateauShade: '#6e4f42',
      plateauCrack: '#473534',

      faceSunEdge: '#c29c76',
      faceMid: '#6d5d56',
      faceDark: '#332c32',
      faceFissure: '#1a171c',

      waterFarGold: '#fae29e',
      waterMidGold: '#f0bd72',
      waterGoldTeal: '#a88472',
      waterMidTeal: '#485e68',
      waterDeepBlue: '#284552',
      waterDark: '#1b323e',

      trailDirt: '#98704e',
      boulderLit: '#d4c096',
      boulderDark: '#4c4746',
      moss: '#5a6432',
      heatherDark: '#5c3548',
      heatherLit: '#a6687e',
      outline: '#3d2f33'
    },

    extraSkins: [
      {
        hair: '#5c4334', hairHi: '#82624c', skin: '#f0c8a4',
        shirt: '#b84a36', shirtHi: '#d66852', shirtShade: '#7a2c20',
        accent: '#e8d8b8', pack: '#3a5468', pants: '#3b3c42', boots: '#4a382c', hat: '#4a5664'
      },
      {
        hair: '#c8a05c', hairHi: '#e6c27c', skin: '#f2cda8',
        shirt: '#d49b44', shirtHi: '#ecc06c', shirtShade: '#966824',
        accent: '#4a3d35', pack: '#48525c', pants: '#3e454c', boots: '#543e2e', hat: null
      },
      {
        hair: '#463830', hairHi: '#685448', skin: '#ecc29c',
        shirt: '#486680', shirtHi: '#6889a6', shirtShade: '#2d4458',
        accent: '#d99858', pack: '#7c563a', pants: '#4f4a44', boots: '#42342a', hat: '#b84a36'
      },
      {
        hair: '#78543a', hairHi: '#9e7454', skin: '#f4d0ae',
        shirt: '#486844', shirtHi: '#668c60', shirtShade: '#2c442a',
        accent: '#e0b868', pack: '#5c4b3c', pants: '#46423e', boots: '#4d3a2c', hat: '#685e52'
      },
      {
        hair: '#3e332e', hairHi: '#5c4d46', skin: '#eec49e',
        shirt: '#c86b3c', shirtHi: '#e48c5c', shirtShade: '#8c4420',
        accent: '#f0e2c8', pack: '#485c4a', pants: '#3c424a', boots: '#48372b', hat: null
      },
      {
        hair: '#a87d4e', hairHi: '#cc9f6c', skin: '#f2cba6',
        shirt: '#4a4b52', shirtHi: '#6a6c75', shirtShade: '#2f3036',
        accent: '#d49b44', pack: '#8c4432', pants: '#5c544a', boots: '#3f3128', hat: '#486680'
      }
    ],

    spawn: { x: 350, y: 425, dir: 'right' },

    // Perspective scale matching static plateau hikers (~32-42px tall)
    perspective: { minY: 345, maxY: 530, minScale: 1.35, maxScale: 1.75 },

    regions: [
      {
        tag: 'water',
        polygon: [
          [705, 215], [790, 215], [795, 240], [745, 308], [820, 345],
          [930, 388], [1060, 428], [1210, 468], [1280, 475], [1280, 720],
          [750, 720], [768, 385], [640, 358], [485, 340], [560, 290], [660, 245]
        ]
      },
      {
        tag: 'plateau',
        polygon: [
          [240, 405], [475, 348], [585, 355], [735, 386], [715, 412],
          [610, 446], [475, 488], [395, 515], [295, 475], [230, 440]
        ]
      },
      {
        tag: 'trail',
        polygon: [
          [10, 445], [160, 425], [275, 405], [340, 440], [230, 495], [100, 535], [10, 535]
        ]
      }
    ],

    walkableZones: [
      {
        id: 'hiking_trail',
        name: 'Preikestolen Mountain Trail',
        polygon: [
          [10, 445], [160, 425], [275, 405], [340, 440], [230, 495], [100, 535], [10, 535]
        ]
      },
      {
        id: 'pulpit_plateau',
        name: 'Preikestolen Plateau',
        polygon: [
          [240, 405], [475, 348], [585, 355], [735, 386], [715, 412],
          [610, 446], [475, 488], [395, 515], [295, 475], [230, 440]
        ]
      }
    ],

    colliders: [
      { id: 'signpost_base',    label: 'Trail Signpost Base',    x: 262, y: 410, w: 18,  h: 14 },
      { id: 'trail_boulder',    label: 'Mossy Trail Boulder',    x: 185, y: 472, w: 115, h: 68 },
      { id: 'foreground_cairn', label: 'Foreground Stone Cairn', x: 92,  y: 525, w: 72,  h: 90 }
    ],

    foregroundProps: [],

    landmarks: [
      {
        id: 'pulpit_edge',
        name: 'Pulpit Rock Edge (604m)',
        x: 690,
        y: 392,
        radius: 26,
        desc: 'Standing on the razor-sharp granite rim 604 meters straight above Lysefjord, you feel the crisp Nordic wind sweep across the sheer vertical drop.',
        pages: [
          'Standing on the razor-sharp granite rim 604 meters straight above Lysefjord, you feel the crisp Nordic wind sweep across the sheer vertical drop.',
          'Carved by frost expansion during the last Ice Age around 10,000 years ago, this natural 25-by-25-meter pulpit remains Norway\'s most iconic cliff.'
        ]
      },
      {
        id: 'signpost',
        name: 'Preikestolen Trail Signpost',
        x: 285,
        y: 418,
        radius: 26,
        desc: 'A weathered timber trail marker reading "PREIKESTOLEN · 604m" welcomes hikers emerging from the final granite scramble onto the summit shelf.',
        pages: [
          'A weathered timber trail marker reading "PREIKESTOLEN · 604m" welcomes hikers emerging from the final granite scramble onto the summit shelf.',
          'From Preikestolen Basecamp, the 4-kilometer hike climbs 330 vertical meters over Sherpa-built stone steps, mossy bogs, and glacially polished bedrock.'
        ]
      },
      {
        id: 'lysefjord_overlook',
        name: 'Lysefjord Sunset Overlook',
        x: 555,
        y: 368,
        radius: 26,
        desc: 'Golden evening light floods the 42-kilometer glacial trench of Lysefjord, turning the narrow upper waters into a ribbon of molten amber.',
        pages: [
          'Golden evening light floods the 42-kilometer glacial trench of Lysefjord, turning the narrow upper waters into a ribbon of molten amber.',
          'The name "Lysefjord" means "Fjord of Light," inspired by the pale granite walls that catch and reflect the low Nordic sun.'
        ]
      },
      {
        id: 'glacial_fissure',
        name: 'Glacial Tectonic Crack',
        x: 500,
        y: 430,
        radius: 26,
        desc: 'A deep, jagged fissure cuts diagonally across the sunlit granite slab—a reminder of the freeze-thaw forces that originally sculpted Pulpit Rock.',
        pages: [
          'A deep, jagged fissure cuts diagonally across the sunlit granite slab—a reminder of the freeze-thaw forces that originally sculpted Pulpit Rock.',
          'Geologists monitor the crack regularly and confirm the colossal rock block is completely stable, resting solidly on the mountain bedrock.'
        ]
      },
      {
        id: 'south_precipice',
        name: 'South Precipice Drop',
        x: 455,
        y: 475,
        radius: 26,
        desc: 'Along the southern rim of the plateau, fractured granite overhangs plunge vertically into the dark shadows and clinging pines far below.',
        pages: [
          'Along the southern rim of the plateau, fractured granite overhangs plunge vertically into the dark shadows and clinging pines far below.',
          'Hikers often pause a safe step back from the unguarded ledge to admire the sheer scale of the layered cliff face.'
        ]
      },
      {
        id: 'summit_slab',
        name: 'Granite Summit Plateau',
        x: 415,
        y: 395,
        radius: 26,
        desc: 'Warm, sun-baked Precambrian gneiss forms a broad natural amphitheater where hikers gather to share thermoses of coffee and watch the sunset.',
        pages: [
          'Warm, sun-baked Precambrian gneiss forms a broad natural amphitheater where hikers gather to share thermoses of coffee and watch the sunset.',
          'Over a billion years old, these pale bedrock plates still bear subtle striation marks scraped by retreating Pleistocene glaciers.'
        ]
      },
      {
        id: 'trail_cairn',
        name: 'Trailhead Stone Cairn',
        x: 145,
        y: 465,
        radius: 26,
        desc: 'Stacked flat mountain stones form a traditional Norwegian varde (cairn), guiding trekkers safely along the exposed ridge when coastal fog rolls in.',
        pages: [
          'Stacked flat mountain stones form a traditional Norwegian varde (cairn), guiding trekkers safely along the exposed ridge when coastal fog rolls in.',
          'Marked with the red "T" of the Norwegian Trekking Association (DNT), cairns have anchored Norway\'s highland trails for generations.'
        ]
      },
      {
        id: 'west_trail',
        name: 'Mountain Heather Trail',
        x: 75,
        y: 490,
        radius: 26,
        desc: 'This earthy dirt footpath winds past purple highland heather, springy moss cushions, and weathered granite boulders toward the summit.',
        pages: [
          'This earthy dirt footpath winds past purple highland heather, springy moss cushions, and weathered granite boulders toward the summit.',
          'In late summer and autumn, wild bilberries and heather blooms paint the rocky shoulders in deep magenta and russet tones.'
        ]
      },
      {
        id: 'north_ridge_view',
        name: 'North Fjord Ridge View',
        x: 485,
        y: 360,
        radius: 26,
        desc: 'Across the northern flank of the fjord, tiered granite domes and sheer glacier-carved valleys recede into the warm golden haze of Rogaland.',
        pages: [
          'Across the northern flank of the fjord, tiered granite domes and sheer glacier-carved valleys recede into the warm golden haze of Rogaland.',
          'Beyond the bend lies Kjeragbolten, another legendary fjord boulder wedged nearly a kilometer above the water.'
        ]
      },
      {
        id: 'ferry_spotter',
        name: 'Lysefjord Cruise Viewpoint',
        x: 635,
        y: 412,
        radius: 26,
        desc: 'Far below on the deep teal fjord, a white sightseeing ferry carves a glowing silver-gold wake across the shadowed water.',
        pages: [
          'Far below on the deep teal fjord, a white sightseeing ferry carves a glowing silver-gold wake across the shadowed water.',
          'Daily electric catamarans depart Stavanger to glide right beneath Preikestolen\'s vertical cliff and the twin waterfalls on the opposite wall.'
        ]
      },
      {
        id: 'boulder_rest',
        name: 'Mossy Boulder Rest Spot',
        x: 315,
        y: 462,
        radius: 26,
        desc: 'Beside a massive moss-draped glacial erratic, hikers unclip their trekking poles and catch their breath before stepping onto the open rock.',
        pages: [
          'Beside a massive moss-draped glacial erratic, hikers unclip their trekking poles and catch their breath before stepping onto the open rock.',
          'The sheltered hollow behind the boulder offers a welcome windbreak when brisk fjord gusts sweep over the plateau.'
        ]
      },
      {
        id: 'sunset_bench',
        name: 'Golden Hour Cliff Ledge',
        x: 620,
        y: 378,
        radius: 26,
        desc: 'Travelers sit side by side along this sunlit granite ledge, silhouettes glowing against the setting sun as seabirds wheel over the abyss.',
        pages: [
          'Travelers sit side by side along this sunlit granite ledge, silhouettes glowing against the setting sun as seabirds wheel over the abyss.',
          'During Norway\'s long summer evenings, golden hour lingers for over an hour across the fjord walls.'
        ]
      }
    ],

    npcSpawns: [
      { id: 'hiker_trail_1', skin: 11, x: 226, y: 434, dir: 'right', speed: 20, pauseTime: 3.0, waypoints: [{ x: 226, y: 434 }, { x: 256, y: 424 }, { x: 232, y: 448 }] },
      { id: 'hiker_mid_1',   skin: 12, x: 432, y: 386, dir: 'right', speed: 21, pauseTime: 2.6, waypoints: [{ x: 432, y: 386 }, { x: 506, y: 378 }, { x: 462, y: 416 }] },
      { id: 'hiker_mid_2',   skin: 13, x: 454, y: 462, dir: 'right', speed: 20, pauseTime: 2.8, cameraFlash: true, waypoints: [{ x: 454, y: 462 }, { x: 520, y: 436 }, { x: 418, y: 474 }] },
      { id: 'hiker_mid_4',   skin: 9,  x: 416, y: 434, dir: 'right', speed: 20, pauseTime: 2.6, waypoints: [{ x: 416, y: 434 }, { x: 486, y: 424 }, { x: 442, y: 464 }] },
      { id: 'hiker_rim_1',   skin: 10, x: 642, y: 392, dir: 'right', speed: 18, pauseTime: 3.4, cameraFlash: true, waypoints: [{ x: 642, y: 392 }, { x: 686, y: 392 }, { x: 612, y: 412 }] }
    ],

    effects: {
      outline: '#3d2f33',
      beacons: [],
      flickerLights: [],
      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('preikestolen', {
    id: 'preikestolen',
    name: 'Preikestolen',
    country: 'Norway',
    title: 'Pulpit Rock & Lysefjord (604m)',
    defaultZoneName: 'Preikestolen Plateau',
    theme: { '--ui-accent': '#e09148' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
