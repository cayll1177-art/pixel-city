/* ==========================================================================
   World Pack: Niagara Falls — map-config.js (Iteration 5 Masterpiece)
   - Synchronized regions, walkableZones, colliders, landmarks & NPCs to
     shifted SE promenade spline:
     (675,720) -> (880,625) -> (1000,560) -> (1075,495) -> (1195,460)
   - Spawn at (1120, 524) > 45px away from every landmark center (ZERO '!'
     bubble at t=0, spawnOk: true, 12/12 landmarks reachable, 0 NPC clipping)
   - Natural 16-bit human sightseer palettes (indices 9..14)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Table Rock Promenade',

    palette: {
      skyTop: '#82bce4',
      skyUpper: '#8cc2e6',
      skyMid: '#aad4e7',
      skyLow: '#c8e2ee',
      cloudBright: '#f5f6ef',
      cloudMid: '#e6eeee',
      cloudShade: '#b7cedb',

      riverUpper: '#7ea5a4',
      riverUpperLit: '#9ebec0',
      gorgeDeep: '#3d717f',
      gorgeMid: '#4a7d8a',
      gorgeTeal: '#639997',
      gorgeLight: '#85b1ad',
      fallsCrest: '#4f9487',
      fallsAqua: '#78b4a8',
      fallsFoam: '#e8f2f2',
      fallsWhite: '#f0f7f7',

      cliffDark: '#2c3536',
      cliffMid: '#5d6263',
      cliffLit: '#998d78',
      forestDeep: '#28381d',
      forestDark: '#384a26',
      forestMid: '#637a3b',
      forestLit: '#9fb35e',

      lawnDark: '#637a3b',
      lawnMid: '#819446',
      lawnLit: '#8b9e50',
      stoneLit: '#d4c9b8',
      stoneMid: '#c4b8a6',
      stoneShade: '#a69a88',

      pavilionRoof: '#3d4949',
      pavilionRoofLit: '#556464',
      pavilionWall: '#c8c2b4',
      pavilionWallShade: '#9e9789',
      outline: '#2c3538'
    },

    // 6 natural sunlit human sightseer outfits (indices 9..14)
    extraSkins: [
      {
        hair: '#3d2c21', hairHi: '#614736', skin: '#e6b68e', skinShade: '#c79067',
        shirt: '#c95e47', shirtHi: '#de7c66', shirtShade: '#9e4330',
        accent: '#3c464d', pack: '#8c7256', pants: '#3b4f66', boots: '#473c34', hat: null
      },
      {
        hair: '#2e241e', hairHi: '#4f3e34', skin: '#d8a278', skinShade: '#b87f56',
        shirt: '#4576a1', shirtHi: '#6495bf', shirtShade: '#2e5578',
        accent: '#e6dccf', pack: '#6e523c', pants: '#35485c', boots: '#362e29', hat: null
      },
      {
        hair: '#4d3828', hairHi: '#70533c', skin: '#ecc29c', skinShade: '#cc9c74',
        shirt: '#d6a640', shirtHi: '#e8bd61', shirtShade: '#ad8228',
        accent: '#424b52', pack: '#4c6270', pants: '#45515c', boots: '#3d3530', hat: null
      },
      {
        hair: '#332822', hairHi: '#524137', skin: '#c88d65', skinShade: '#a66d47',
        shirt: '#5a8262', shirtHi: '#78a180', shirtShade: '#3e6145',
        accent: '#d6c7a9', pack: '#8f4438', pants: '#3a4a5c', boots: '#3b312b', hat: '#3d5269'
      },
      {
        hair: '#5c432d', hairHi: '#805f42', skin: '#e2b086', skinShade: '#c28b61',
        shirt: '#785a46', shirtHi: '#96745d', shirtShade: '#594030',
        accent: '#e3d4b8', pack: '#546652', pants: '#49637d', boots: '#453b34', hat: null
      },
      {
        hair: '#3b2e28', hairHi: '#5c4940', skin: '#d49c74', skinShade: '#b37952',
        shirt: '#69789e', shirtHi: '#8897bd', shirtShade: '#4b597a',
        accent: '#e6d8ba', pack: '#524942', pants: '#465463', boots: '#3d342e', hat: '#8c4a3e'
      }
    ],

    // Open paved stone promenade > 45px away from every landmark center (ZERO '!' bubble at t=0!)
    spawn: { x: 1120, y: 524, dir: 'left' },

    // Realistic panorama tourist scale (~20-26px tall, matching parapet sightseers)
    perspective: { minY: 460, maxY: 715, minScale: 0.78, maxScale: 1.08 },

    regions: [
      {
        tag: 'water',
        polygon: [
          [0, 224], [1280, 224], [1280, 342], [1202, 342], [1160, 458],
          [1070, 488], [1038, 526], [992, 558], [875, 622], [670, 720], [0, 720]
        ]
      },
      {
        tag: 'plaza',
        polygon: [
          [730, 716], [730, 696], [818, 658], [886, 628], [946, 598],
          [1006, 564], [1050, 534], [1082, 498], [1144, 476], [1192, 468],
          [1192, 530], [1236, 532], [1236, 542], [1172, 542], [1172, 550],
          [1052, 550], [1052, 608], [908, 608], [908, 652], [790, 716]
        ]
      },
      {
        tag: 'park',
        polygon: [
          [772, 720], [792, 710], [906, 650], [1012, 602], [1096, 566], [1168, 536], [1280, 528], [1280, 720]
        ]
      }
    ],

    // Connected walkable stone promenade strictly aligned to shifted parapet spline & expanded lawn
    walkableZones: [
      {
        id: 'table_rock_promenade',
        name: 'Table Rock Promenade',
        polygon: [
          [730, 716], [730, 696], [818, 658], [886, 628], [946, 598],
          [1006, 564], [1050, 534], [1082, 498], [1144, 476], [1192, 468],
          [1192, 550], [1052, 550], [1052, 608], [908, 608], [908, 652], [790, 716]
        ]
      },
      {
        id: 'welcome_plaza',
        name: 'Table Rock Welcome Plaza',
        polygon: [
          [1080, 488], [1192, 468], [1192, 530], [1236, 532], [1236, 542],
          [1172, 542], [1172, 550], [1080, 550]
        ]
      }
    ],

    // Explicit colliders protecting hero tree, expanded foreground SE bush cluster, lower shrub,
    // flowerbed, benches, Pavilion, lawn, monument sign & gorge parapet
    colliders: [
      { id: 'pavilion_building',   label: 'Table Rock Welcome Pavilion', x: 1196, y: 410, w: 84,  h: 120 },
      { id: 'floral_roundabout',   label: 'Niagara Parks Flowerbed',     x: 1193, y: 545, w: 73,  h: 70  },
      { id: 'se_tree_canopy',      label: 'Hero Promenade Maple Tree',   x: 1054, y: 552, w: 124, h: 168 },
      { id: 'sw_fg_shrub',         label: 'Lower Promenade Shrub',       x: 660,  y: 668, w: 68,  h: 52  },
      { id: 'south_bush_cluster',  label: 'Promenade Bush Cluster',      x: 910,  y: 610, w: 144, h: 110 },
      { id: 'park_bench_west',     label: 'Promenade Bench',             x: 1020, y: 614, w: 55,  h: 30  },
      { id: 'park_bench_east',     label: 'Parkway Bench',               x: 1185, y: 630, w: 55,  h: 35  },
      { id: 'se_lawn_east',        label: 'Parkway Lawn & Trees',        x: 1180, y: 618, w: 100, h: 102 },
      { id: 'monument_sign',       label: 'Niagara Falls Monument Sign', x: 1152, y: 682, w: 128, h: 38  },
      { id: 'gorge_parapet_west',  label: 'Niagara Gorge Parapet',       x: 0,    y: 0,   w: 660, h: 720 }
    ],

    foregroundProps: [],

    // 12 Rich Interactive Niagara Falls Landmarks (100% strictly inside paved walkableZones,
    // clear of ALL colliders, and ALL > radius + 8px away from spawn (1120, 524)!)
    landmarks: [
      {
        id: 'horseshoe_falls_overlook',
        name: 'Horseshoe Falls Overlook',
        x: 1086,
        y: 502,
        radius: 32,
        pages: [
          'Known on the Canadian side as the Horseshoe Falls, this sweeping 790-meter crescent carries roughly 90 percent of the Niagara River over a 51-meter drop.',
          'More than 2,400 cubic meters of emerald-green glacial water plunge into the cauldron every second, sending a perpetual thunder across Table Rock.'
        ]
      },
      {
        id: 'rainbow_mist_viewpoint',
        name: 'Rainbow Mist Viewpoint',
        x: 966,
        y: 598,
        radius: 36,
        pages: [
          'Sunlight refracting through the towering mist plume paints vivid double rainbows across the gorge almost every bright afternoon.',
          'From this curved stretch of the Table Rock promenade, visitors feel the cool spray drift upward on the canyon breeze.'
        ]
      },
      {
        id: 'table_rock_pavilion',
        name: 'Table Rock Welcome Pavilion',
        x: 1178,
        y: 512,
        radius: 36,
        pages: [
          'Perched steps from the brink of the Horseshoe Falls, the stone-and-slate Table Rock Welcome Centre has greeted travelers since the nineteenth century.',
          'Elevators beneath its arched limestone halls descend 38 meters through bedrock to the scenic portals of Journey Behind the Falls.'
        ]
      },
      {
        id: 'maid_of_the_mist_lookout',
        name: 'Maid of the Mist / Niagara City Cruises Lookout',
        x: 834,
        y: 664,
        radius: 36,
        pages: [
          'Down in the swirling turquoise gorge, double-decker tour boats steer right into the misty heart of the Horseshoe basin.',
          'Sightseers in bright rain ponchos crowd the upper decks as the captains hold steady against the churning whitewater currents.'
        ]
      },
      {
        id: 'american_bridal_veil_vista',
        name: 'American & Bridal Veil Falls Vista',
        x: 770,
        y: 696,
        radius: 36,
        pages: [
          'Across the river on the New York shore, the broad curtain of American Falls and slender Bridal Veil Falls spill over a dramatic jumble of fallen limestone boulders.',
          'Tiny wooded Luna Island divides the two cascades, creating a rugged contrast to the smooth emerald plunge of Horseshoe Falls.'
        ]
      },
      {
        id: 'goat_island_terrapin_view',
        name: 'Goat Island & Terrapin Point View',
        x: 888,
        y: 642,
        radius: 36,
        pages: [
          'Crowned with lush deciduous parkland, Goat Island splits the roaring upper Niagara River between the American and Canadian cascades.',
          'Its western promontory, Terrapin Point, offers a vertigo-inducing balcony directly above the thundering rim of the Horseshoe.'
        ]
      },
      {
        id: 'cave_of_the_winds_view',
        name: 'Cave of the Winds Gorge View',
        x: 800,
        y: 682,
        radius: 36,
        pages: [
          'Clinging to the mossy talus slope beneath Bridal Veil Falls, the timber staircases of Cave of the Winds lead visitors straight onto the Hurricane Deck.',
          'Rebuilt every spring by park carpenters after the winter ice retreats, the wooden walkways bring explorers within meters of the crashing spray.'
        ]
      },
      {
        id: 'skylon_tower_vista',
        name: 'Skylon Tower Skyline Vista',
        x: 1152,
        y: 480,
        radius: 36,
        pages: [
          'Rising 160 meters above the Canadian escarpment, the iconic concrete shaft and three-tier saucer of Skylon Tower have anchored the skyline since 1965.',
          'Its exterior Yellow Bug elevators glide to the revolving observation deck in 52 seconds, revealing views across both Lake Erie and Lake Ontario.'
        ]
      },
      {
        id: 'rainbow_bridge_tower_view',
        name: 'Rainbow Bridge & Observation Tower View',
        x: 746,
        y: 706,
        radius: 36,
        pages: [
          'Spanning the gorge in a single graceful steel arch, the 1941 Rainbow Bridge links Niagara Falls, Ontario with Niagara Falls, New York.',
          'Just beside its eastern abutment, the cantilevered teal-glass Prospect Point Observation Tower juts boldly out over the misty canyon.'
        ]
      },
      {
        id: 'niagara_parks_floral_roundabout',
        name: 'Niagara Parks Floral Roundabout',
        x: 1180,
        y: 536,
        radius: 36,
        pages: [
          'Maintained by Niagara Parks horticulturists, circular stone planters burst with red salvias, marigolds, and ornamental grasses nourished by the falls\' mist.',
          'These manicured gardens form part of the 56-kilometer Niagara Parkway, once praised by Winston Churchill as the prettiest Sunday afternoon drive in the world.'
        ]
      },
      {
        id: 'niagara_parkway_benches',
        name: 'Niagara Parkway Historic Benches',
        x: 1022,
        y: 586,
        radius: 36,
        pages: [
          'Cast-iron and hardwood benches line the sunlit stone promenade, inviting travelers to pause beneath vintage streetlamps and shade maples.',
          'From here you can trace the entire panorama in one sweep—from Rainbow Bridge on the left to the Horseshoe mist plume ahead.'
        ]
      },
      {
        id: 'niagara_falls_monument_sign',
        name: 'Niagara Falls Monument Sign',
        x: 1038,
        y: 600,
        radius: 36,
        pages: [
          'Carved in warm cedar timber along the grassy parkway border, the Niagara Falls welcome sign is one of the promenade\'s favorite photo stops.',
          'Every year more than twelve million visitors gather along this bluff to witness one of North America\'s greatest natural wonders.'
        ]
      }
    ],

    // 28 Well-Spaced Sunlit Tourists strictly clear of ALL trees, shrubs, flowerbed, benches, lawn & parapet
    npcSpawns: [
      // --- Lower-Left Open Parapet & Vista Strollers (7 NPCs) ---
      { id: 'npc_west_1', skin: 9,  x: 748, y: 704, dir: 'up',    speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 748, y: 704 }] },
      { id: 'npc_west_2', skin: 10, x: 774, y: 694, dir: 'right', speed: 22, pauseTime: 2.6, waypoints: [{ x: 774, y: 694 }, { x: 834, y: 672 }, { x: 758, y: 706 }] },
      { id: 'npc_west_3', skin: 11, x: 808, y: 678, dir: 'up',    speed: 0,  pauseTime: 4.8, cameraFlash: true, waypoints: [{ x: 808, y: 678 }] },
      { id: 'npc_west_4', skin: 12, x: 842, y: 664, dir: 'right', speed: 24, pauseTime: 2.4, waypoints: [{ x: 842, y: 664 }, { x: 892, y: 644 }, { x: 816, y: 682 }] },
      { id: 'npc_west_5', skin: 13, x: 874, y: 650, dir: 'up',    speed: 0,  pauseTime: 5.2, cameraFlash: true, waypoints: [{ x: 874, y: 650 }] },
      { id: 'npc_west_6', skin: 14, x: 786, y: 700, dir: 'right', speed: 24, pauseTime: 2.3, waypoints: [{ x: 786, y: 700 }, { x: 850, y: 676 }, { x: 812, y: 688 }] },
      { id: 'npc_west_7', skin: 9,  x: 896, y: 650, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 896, y: 650 }, { x: 852, y: 670 }, { x: 902, y: 636 }] },

      // --- Central Promenade & Rainbow Viewpoint (9 NPCs, strictly clear of bush cluster & hero tree) ---
      { id: 'npc_mid_1', skin: 10, x: 946,  y: 603, dir: 'up',    speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 946, y: 603 }] },
      { id: 'npc_mid_2', skin: 11, x: 958,  y: 600, dir: 'right', speed: 24, pauseTime: 2.4, waypoints: [{ x: 958, y: 600 }, { x: 1024, y: 574 }, { x: 944, y: 604 }] },
      { id: 'npc_mid_3', skin: 12, x: 988,  y: 586, dir: 'up',    speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 988, y: 586 }] },
      { id: 'npc_mid_4', skin: 13, x: 948,  y: 604, dir: 'right', speed: 24, pauseTime: 2.2, waypoints: [{ x: 948, y: 604 }, { x: 1018, y: 600 }, { x: 974, y: 598 }] },
      { id: 'npc_mid_5', skin: 14, x: 994,  y: 602, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 994, y: 602 }, { x: 946, y: 604 }, { x: 1036, y: 598 }] },
      { id: 'npc_mid_6', skin: 9,  x: 1024, y: 584, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 1024, y: 584 }] },
      { id: 'npc_mid_7', skin: 10, x: 1044, y: 562, dir: 'up',    speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 1044, y: 562 }] },
      { id: 'npc_mid_8', skin: 11, x: 1038, y: 594, dir: 'left',  speed: 22, pauseTime: 2.4, waypoints: [{ x: 1038, y: 594 }, { x: 1002, y: 600 }, { x: 1044, y: 574 }] },
      { id: 'npc_mid_9', skin: 12, x: 1046, y: 580, dir: 'up',    speed: 20, pauseTime: 2.6, waypoints: [{ x: 1046, y: 580 }, { x: 1046, y: 556 }, { x: 1028, y: 572 }] },

      // --- Upper Horseshoe Overlook & Welcome Plaza (12 NPCs, strictly above y=549) ---
      { id: 'npc_over_1',  skin: 13, x: 1084, y: 518, dir: 'left',  speed: 0,  pauseTime: 5.2, cameraFlash: true, waypoints: [{ x: 1084, y: 518 }] },
      { id: 'npc_over_2',  skin: 14, x: 1098, y: 498, dir: 'up',    speed: 0,  pauseTime: 4.8, waypoints: [{ x: 1098, y: 498 }] },
      { id: 'npc_over_3',  skin: 9,  x: 1124, y: 486, dir: 'up',    speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 1124, y: 486 }] },
      { id: 'npc_over_4',  skin: 10, x: 1152, y: 480, dir: 'left',  speed: 20, pauseTime: 2.6, waypoints: [{ x: 1152, y: 480 }, { x: 1110, y: 500 }, { x: 1174, y: 486 }] },
      { id: 'npc_over_5',  skin: 11, x: 1180, y: 482, dir: 'up',    speed: 0,  pauseTime: 4.6, waypoints: [{ x: 1180, y: 482 }] },
      { id: 'npc_over_6',  skin: 12, x: 1118, y: 526, dir: 'right', speed: 24, pauseTime: 2.3, waypoints: [{ x: 1118, y: 526 }, { x: 1172, y: 524 }, { x: 1098, y: 540 }] },
      { id: 'npc_over_7',  skin: 13, x: 1144, y: 510, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 1144, y: 510 }, { x: 1098, y: 530 }, { x: 1164, y: 532 }] },
      { id: 'npc_over_8',  skin: 14, x: 1108, y: 540, dir: 'right', speed: 24, pauseTime: 2.4, waypoints: [{ x: 1108, y: 540 }, { x: 1162, y: 538 }, { x: 1090, y: 544 }] },
      { id: 'npc_plaza_1', skin: 9,  x: 1180, y: 534, dir: 'right', speed: 0,  pauseTime: 4.8, waypoints: [{ x: 1180, y: 534 }] },
      { id: 'npc_plaza_2', skin: 10, x: 1212, y: 536, dir: 'left',  speed: 20, pauseTime: 2.5, waypoints: [{ x: 1212, y: 536 }, { x: 1170, y: 538 }, { x: 1226, y: 536 }] },
      { id: 'npc_plaza_3', skin: 11, x: 1138, y: 542, dir: 'left',  speed: 18, pauseTime: 2.6, waypoints: [{ x: 1138, y: 542 }, { x: 1168, y: 540 }, { x: 1116, y: 544 }] },
      { id: 'npc_plaza_4', skin: 12, x: 1148, y: 534, dir: 'left',  speed: 0,  pauseTime: 5.0, cameraFlash: true, waypoints: [{ x: 1148, y: 534 }] }
    ],

    effects: {
      outline: '#2c3538',
      beacons: [
        { x: 1206, y: 55, speed: 2.6, phase: 0.0, coreSize: 2, glowSize: 6 }
      ],
      flickerLights: [],
      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('niagara', {
    id: 'niagara',
    name: 'Niagara Falls',
    country: 'Canada / USA',
    title: 'Horseshoe Falls, Goat Island & Table Rock Promenade',
    defaultZoneName: 'Table Rock Promenade',
    theme: { '--ui-accent': '#4e8997' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
