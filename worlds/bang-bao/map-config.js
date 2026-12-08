/* ==========================================================================
   World Pack: Bang Bao, Koh Chang — map-config.js
   - Spawn on the foreground main pier near the welcome archway (1135, 618)
   - Connected walkable pier & crescent beach polygons with zero gaps
   - 12 reachable interactive landmarks & 50 tropical NPCs (0 roof/water clip)
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const TROPICAL_NPC_PALETTES = [
    // Index 9: Sunlit tourist — coral-orange summer shirt, khaki shorts, straw hat
    {
      hair: '#4a382e', hairHi: '#6b5344', skin: '#f0c49a',
      shirt: '#e87854', shirtHi: '#f79a79', shirtShade: '#b85337',
      accent: '#f5ebd6', pack: '#c9a673', pants: '#d9c298', boots: '#6e523a', hat: '#ebd08a'
    },
    // Index 10: Island fisherman — faded navy tee, rolled trousers, conical/sun hat
    {
      hair: '#362d28', hairHi: '#54463e', skin: '#d9a477',
      shirt: '#487696', shirtHi: '#6a9bbf', shirtShade: '#30546e',
      accent: '#e6d8b8', pack: null, pants: '#5e6b73', boots: '#4a3d33', hat: '#d6ba78'
    },
    // Index 11: Backpacker — teal tank/shirt, tan backpack, denim shorts
    {
      hair: '#523b2c', hairHi: '#785944', skin: '#f2cba5',
      shirt: '#4ea89e', shirtHi: '#73ccc2', shirtShade: '#357d75',
      accent: '#f2e8cf', pack: '#b57b4a', pants: '#5a7ea3', boots: '#5c4938', hat: null
    },
    // Index 12: Beachgoer — sunny yellow sundress/shirt, white hat
    {
      hair: '#3d302a', hairHi: '#5e4a41', skin: '#ecc29b',
      shirt: '#f0c854', shirtHi: '#fae084', shirtShade: '#c49b31',
      accent: '#ffffff', pack: null, pants: '#f0ece1', boots: '#785c42', hat: '#f5f0e1'
    },
    // Index 13: Dive instructor — crisp white rashguard, turquoise accent, dark shorts
    {
      hair: '#3b322c', hairHi: '#594c43', skin: '#e0ad82',
      shirt: '#f2f0e8', shirtHi: '#ffffff', shirtShade: '#cfd6db',
      accent: '#39a7b0', pack: '#395c73', pants: '#3e5363', boots: '#45484d', hat: null
    },
    // Index 14: Local shopkeeper — hibiscus pink/berry blouse, dark sarong pants
    {
      hair: '#302724', hairHi: '#4f403b', skin: '#dba97e',
      shirt: '#d96c82', shirtHi: '#f092a5', shirtShade: '#a6475b',
      accent: '#f5df98', pack: null, pants: '#4d4654', boots: '#524037', hat: null
    },
    // Index 15: Tropical traveler — mint-green linen shirt, cream shorts, cap
    {
      hair: '#5e4430', hairHi: '#85644a', skin: '#f4cfa9',
      shirt: '#78bd8b', shirtHi: '#9ed9ae', shirtShade: '#549165',
      accent: '#f5efe0', pack: '#8c6e4f', pants: '#e8dec5', boots: '#665240', hat: '#4a7fa6'
    },
    // Index 16: Boat captain — red-striped shirt, weathered brown pants, visor/hat
    {
      hair: '#38302b', hairHi: '#574a42', skin: '#d49d70',
      shirt: '#c95346', shirtHi: '#e3776b', shirtShade: '#94352b',
      accent: '#f5efe0', pack: null, pants: '#6e5846', boots: '#4a3a2e', hat: '#e8d7b0'
    },
    // Index 17: Sunset stroller — lavender-blue linen top, sand trousers
    {
      hair: '#45352c', hairHi: '#695143', skin: '#f0c79e',
      shirt: '#7ca2d4', shirtHi: '#a2c4ed', shirtShade: '#5678a6',
      accent: '#f2d06b', pack: '#c29e6d', pants: '#d6c49e', boots: '#5e4b3c', hat: '#ebd49b'
    }
  ];

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Bang Bao Pier',

    palette: {
      skyTop: '#4aa8e6',
      skyUpper: '#5cb5ea',
      skyMid: '#7ec9f0',
      skyLow: '#aee0f7',
      cloudBright: '#fcfef8',
      cloudMid: '#eef7fb',
      cloudShade: '#c2e2f2',

      seaDeep: '#469cc4',
      seaMid: '#3e96bc',
      seaTeal: '#38aeb3',
      seaTurquoise: '#4cc4be',
      seaShallow: '#68d6cc',
      seaFoam: '#e8f9fa',
      seaSparkle: '#ffffff',

      sandLight: '#f4e5c0',
      sandMid: '#e8d4a6',
      sandWet: '#d4be8e',
      cliffLight: '#b89b72',
      cliffShade: '#8f7452',

      jungleDeep: '#2d5938',
      jungleDark: '#3b7042',
      jungleMid: '#4e8a4a',
      jungleLight: '#6ea855',
      jungleRim: '#91c264',

      woodLight: '#c8a074',
      woodMid: '#b3885c',
      woodDark: '#8c6542',
      woodDeep: '#5e4532',

      thatchLit: '#e3be78',
      thatchMid: '#c99c58',
      thatchDark: '#a67a3e',

      lighthouseWhite: '#f2f2ee',
      lighthouseRed: '#c9453b',
      lampGlow: '#ffe699',
      outline: '#3d322c'
    },

    // Expose tropical palettes under both extraSkins (engine/world.js) and npcPalettes
    extraSkins: TROPICAL_NPC_PALETTES,
    npcPalettes: TROPICAL_NPC_PALETTES,

    // Spawn on the foreground main pier near the welcome archway
    spawn: { x: 1135, y: 618, dir: 'up' },

    perspective: { minY: 260, maxY: 700, minScale: 0.56, maxScale: 1.24 },

    regions: [
      {
        tag: 'water',
        polygon: [
          [0, 196], [1280, 196], [1280, 720], [0, 720]
        ]
      },
      {
        tag: 'beach',
        polygon: [
          [55, 310], [185, 285], [220, 345], [190, 420], [125, 465], [50, 450]
        ]
      },
      {
        tag: 'pier',
        polygon: [
          [585, 355], [620, 336], [840, 420], [1055, 535], [1280, 675],
          [1265, 718], [1120, 718], [970, 560], [775, 445]
        ]
      },
      {
        tag: 'pier',
        polygon: [
          [158, 338], [615, 338], [615, 358], [158, 358]
        ]
      },
      {
        tag: 'pier',
        polygon: [
          [595, 342], [890, 260], [905, 274], [615, 356]
        ]
      }
    ],

    // Connected overlapping walkable polygons with zero gaps
    walkableZones: [
      {
        id: 'main_pier',
        name: 'Bang Bao Pier',
        polygon: [
          [585, 355], [620, 336], [840, 420], [1055, 535], [1280, 675],
          [1265, 718], [1120, 718], [970, 560], [775, 445]
        ]
      },
      {
        id: 'west_pier',
        name: 'West Fishing Pier',
        polygon: [
          [158, 338], [615, 338], [615, 358], [158, 358]
        ]
      },
      {
        id: 'beach_shore',
        name: 'Palm Beach Cove',
        polygon: [
          [55, 310], [185, 285], [220, 345], [190, 420], [125, 465], [50, 450]
        ]
      },
      {
        id: 'ne_lighthouse_pier',
        name: 'Lighthouse Jetty',
        polygon: [
          [595, 342], [890, 260], [905, 274], [615, 356]
        ]
      }
    ],

    // Minimal non-blocking edge colliders — never block spawn, walkways, or landmarks
    colliders: [
      { id: 'beach_hut_left',   label: 'Left Beach Hut',         x: 16,  y: 318, w: 62, h: 42 },
      { id: 'beach_hut_upper',  label: 'Upper Beach Hut',        x: 142, y: 274, w: 58, h: 30 },
      { id: 'lighthouse_base',  label: 'Bang Bao Lighthouse',    x: 904, y: 244, w: 32, h: 28 },
      { id: 'arch_post_sw',     label: 'Archway Post West',      x: 1094, y: 694, w: 12, h: 16 },
      { id: 'arch_post_ne',     label: 'Archway Post East',      x: 1236, y: 620, w: 12, h: 16 }
    ],

    foregroundProps: [],

    // 12 Reachable Interactive Story Landmarks (every center strictly inside walkableZones)
    landmarks: [
      {
        id: 'bang-bao-gate',
        name: 'Bang Bao Pier Archway',
        x: 1170,
        y: 642,
        radius: 44,
        pages: [
          'Beneath the weathered timber archway marked "BANG BAO · KOH CHANG," travelers step onto the famous stilt-village pier jutting into the Gulf of Thailand.',
          'Once a quiet shelter for fishing boats during monsoon season, Bang Bao is now Koh Chang\'s lively gateway to coral reefs and southern islands.'
        ]
      },
      {
        id: 'dive-boat-dock',
        name: 'Koh Chang Dive Boat Dock',
        x: 1055,
        y: 572,
        radius: 40,
        pages: [
          'Moored along the eastern pilings, double-deck dive boats load scuba tanks and snorkel masks before charting out to HTMS Chang and Koh Rang Marine Park.',
          'Colorful ribbon garlands flutter from the bowsprit for safe voyages across the clear emerald waters.'
        ]
      },
      {
        id: 'longtail-harbor',
        name: 'Longtail Tour Boat Landing',
        x: 945,
        y: 512,
        radius: 40,
        pages: [
          'Traditional Thai wooden longtail boats bob gently alongside the timber stairs, their slender prows decorated with bright silk ribbons.',
          'Captains idle their long-shaft engines here between island-hopping trips to secluded sandbars and coral lagoons.'
        ]
      },
      {
        id: 'seafood-pavilion',
        name: 'Bayview Seafood Pavilion',
        x: 900,
        y: 486,
        radius: 40,
        pages: [
          'Under a patchwork corrugated roof supported by sea-weathered stilts, open-air seafood pavilions grill fresh red snapper, tiger prawns, and blue crab.',
          'Diners look straight out across Bang Bao Bay as fishing skiffs return with the afternoon catch.'
        ]
      },
      {
        id: 'stilt-restaurant',
        name: 'Thatched Stilt Restaurant',
        x: 825,
        y: 446,
        radius: 40,
        pages: [
          'Crowned with a thick golden palm-thatch hip roof, this beloved stilt restaurant hangs right above the turquoise lagoon.',
          'A wooden swim ladder drops straight from the dining deck into the sunlit water where reef fish drift past the pilings.'
        ]
      },
      {
        id: 'village-market',
        name: 'Bang Bao Souvenir Alley',
        x: 745,
        y: 406,
        radius: 40,
        pages: [
          'Narrow wooden stilt shops line both sides of the boardwalk, displaying hand-painted sarongs, woven beach bags, shell wind chimes, and iced coconut shakes.',
          'Warm sea breezes carry the scent of grilled squid and sweet mango sticky rice down the planked lane.'
        ]
      },
      {
        id: 'central-junction',
        name: 'Pier T-Junction',
        x: 605,
        y: 348,
        radius: 38,
        pages: [
          'Here the main Bang Bao boardwalk splits three ways: west toward the palm-fringed sandy beach, northeast toward the lighthouse jetty, and southeast back to shore.',
          'Wooden pilings creak softly below as the tide swells beneath the intersection.'
        ]
      },
      {
        id: 'west-pier-fishing',
        name: 'West Pier Fishing Deck',
        x: 430,
        y: 348,
        radius: 40,
        pages: [
          'Stretching straight across the crystal-clear shallows, the western boardwalk is a favorite perch for local anglers casting handlines over the reef.',
          'Below the planks, wooden skiffs rest at anchor while green sea turtles glide lazily between coral heads.'
        ]
      },
      {
        id: 'beach-hammock-cove',
        name: 'Palm Beach & Hammocks',
        x: 135,
        y: 350,
        radius: 42,
        pages: [
          'Soft golden sand curves beneath leaning coconut palms, where thatched beach bungalows and woven hammocks offer shade from the tropical midday sun.',
          'Behind the shore, Koh Chang\'s steep emerald jungle cliffs rise into billowing trade-wind clouds.'
        ]
      },
      {
        id: 'turquoise-lagoon',
        name: 'Turquoise Coral Cove',
        x: 145,
        y: 410,
        radius: 42,
        pages: [
          'Gentle white surf laps at the crescent cove, opening onto a shallow turquoise coral garden teeming with yellow butterflyfish and sea fans.',
          'Just offshore, sunlit brain corals and mossy reef boulders glow beneath the glassy water.'
        ]
      },
      {
        id: 'ne-pier-village',
        name: 'Harbor Stilt Houses',
        x: 730,
        y: 312,
        radius: 38,
        pages: [
          'Along the quieter northeast jetty stand classic wooden stilt homes with terracotta, tin, and blue-painted roofs belonging to longtime fishing families.',
          'Nets dry over the railings while small outboards tie up right beneath the kitchen porches.'
        ]
      },
      {
        id: 'bang-bao-lighthouse',
        name: 'Bang Bao Red-White Lighthouse',
        x: 882,
        y: 268,
        radius: 40,
        pages: [
          'Standing proudly on a rocky islet at the very tip of the pier, the red-and-white striped Bang Bao Lighthouse is Koh Chang\'s most iconic maritime landmark.',
          'From its stone base, panoramic views sweep across the open Gulf of Thailand toward distant misty islands.'
        ]
      }
    ],

    // 50 Tropical NPCs placed strictly on main_pier, west_pier, beach_shore & ne_lighthouse_pier
    npcSpawns: [
      // --- Main Pier Foreground & Archway (10 NPCs) ---
      { id: 'npc_main_1',  skin: 9,  x: 1218, y: 678, dir: 'up',    speed: 24, pauseTime: 2.2, waypoints: [{ x: 1218, y: 678 }, { x: 1152, y: 632 }, { x: 1196, y: 668 }] },
      { id: 'npc_main_2',  skin: 10, x: 1188, y: 662, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 1188, y: 662 }, { x: 1126, y: 618 }, { x: 1168, y: 652 }] },
      { id: 'npc_main_3',  skin: 11, x: 1158, y: 682, dir: 'up',    speed: 20, pauseTime: 2.8, waypoints: [{ x: 1158, y: 682 }, { x: 1110, y: 626 }, { x: 1146, y: 666 }] },
      { id: 'npc_main_4',  skin: 12, x: 1106, y: 608, dir: 'right', speed: 24, pauseTime: 2.4, waypoints: [{ x: 1106, y: 608 }, { x: 1158, y: 642 }, { x: 1074, y: 586 }] },
      { id: 'npc_main_5',  skin: 13, x: 1084, y: 594, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 1084, y: 594 }] },
      { id: 'npc_main_6',  skin: 14, x: 1054, y: 576, dir: 'right', speed: 0,  pauseTime: 4.0, waypoints: [{ x: 1054, y: 576 }] },
      { id: 'npc_main_7',  skin: 15, x: 1036, y: 562, dir: 'left',  speed: 24, pauseTime: 2.3, waypoints: [{ x: 1036, y: 562 }, { x: 984, y: 534 }, { x: 1062, y: 582 }] },
      { id: 'npc_main_8',  skin: 16, x: 1010, y: 556, dir: 'down',  speed: 0,  pauseTime: 5.0, waypoints: [{ x: 1010, y: 556 }] },
      { id: 'npc_main_9',  skin: 17, x: 988,  y: 536, dir: 'up',    speed: 22, pauseTime: 2.6, cameraFlash: true, waypoints: [{ x: 988, y: 536 }, { x: 940, y: 510 }, { x: 1018, y: 554 }] },
      { id: 'npc_main_10', skin: 9,  x: 1172, y: 638, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 1172, y: 638 }, { x: 1120, y: 606 }, { x: 1200, y: 656 }] },

      // --- Main Pier Mid Village & Seafood Pavilions (14 NPCs) ---
      { id: 'npc_vil_1',  skin: 10, x: 952, y: 518, dir: 'down',  speed: 0,  pauseTime: 4.5, waypoints: [{ x: 952, y: 518 }] },
      { id: 'npc_vil_2',  skin: 11, x: 926, y: 502, dir: 'left',  speed: 24, pauseTime: 2.2, waypoints: [{ x: 926, y: 502 }, { x: 874, y: 472 }, { x: 944, y: 512 }] },
      { id: 'npc_vil_3',  skin: 12, x: 904, y: 488, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 904, y: 488 }] },
      { id: 'npc_vil_4',  skin: 13, x: 882, y: 476, dir: 'right', speed: 24, pauseTime: 2.4, waypoints: [{ x: 882, y: 476 }, { x: 932, y: 504 }, { x: 852, y: 460 }] },
      { id: 'npc_vil_5',  skin: 14, x: 858, y: 464, dir: 'left',  speed: 22, pauseTime: 2.6, waypoints: [{ x: 858, y: 464 }, { x: 810, y: 438 }, { x: 884, y: 478 }] },
      { id: 'npc_vil_6',  skin: 15, x: 834, y: 452, dir: 'down',  speed: 0,  pauseTime: 4.5, waypoints: [{ x: 834, y: 452 }] },
      { id: 'npc_vil_7',  skin: 16, x: 812, y: 440, dir: 'up',    speed: 22, pauseTime: 2.5, waypoints: [{ x: 812, y: 440 }, { x: 766, y: 416 }, { x: 838, y: 454 }] },
      { id: 'npc_vil_8',  skin: 17, x: 786, y: 426, dir: 'right', speed: 24, pauseTime: 2.1, waypoints: [{ x: 786, y: 426 }, { x: 832, y: 450 }, { x: 752, y: 410 }] },
      { id: 'npc_vil_9',  skin: 9,  x: 762, y: 414, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 762, y: 414 }] },
      { id: 'npc_vil_10', skin: 10, x: 738, y: 404, dir: 'left',  speed: 22, pauseTime: 2.3, waypoints: [{ x: 738, y: 404 }, { x: 688, y: 382 }, { x: 766, y: 418 }] },
      { id: 'npc_vil_11', skin: 11, x: 710, y: 392, dir: 'right', speed: 24, pauseTime: 2.2, waypoints: [{ x: 710, y: 392 }, { x: 754, y: 412 }, { x: 670, y: 374 }] },
      { id: 'npc_vil_12', skin: 12, x: 680, y: 380, dir: 'down',  speed: 22, pauseTime: 2.6, cameraFlash: true, waypoints: [{ x: 680, y: 380 }, { x: 636, y: 360 }, { x: 708, y: 392 }] },
      { id: 'npc_vil_13', skin: 13, x: 646, y: 364, dir: 'left',  speed: 22, pauseTime: 2.4, waypoints: [{ x: 646, y: 364 }, { x: 606, y: 348 }, { x: 676, y: 378 }] },
      { id: 'npc_vil_14', skin: 14, x: 612, y: 348, dir: 'right', speed: 20, pauseTime: 2.8, waypoints: [{ x: 612, y: 348 }, { x: 648, y: 364 }, { x: 586, y: 348 }] },

      // --- West Fishing Pier (10 NPCs) ---
      { id: 'npc_west_1',  skin: 15, x: 560, y: 348, dir: 'left',  speed: 22, pauseTime: 2.5, waypoints: [{ x: 560, y: 348 }, { x: 492, y: 348 }, { x: 588, y: 348 }] },
      { id: 'npc_west_2',  skin: 16, x: 522, y: 346, dir: 'down',  speed: 0,  pauseTime: 5.0, waypoints: [{ x: 522, y: 346 }] },
      { id: 'npc_west_3',  skin: 17, x: 478, y: 348, dir: 'right', speed: 20, pauseTime: 2.6, waypoints: [{ x: 478, y: 348 }, { x: 534, y: 348 }, { x: 438, y: 348 }] },
      { id: 'npc_west_4',  skin: 10, x: 446, y: 350, dir: 'down',  speed: 0,  pauseTime: 5.5, waypoints: [{ x: 446, y: 350 }] },
      { id: 'npc_west_5',  skin: 12, x: 410, y: 346, dir: 'left',  speed: 22, pauseTime: 2.4, waypoints: [{ x: 410, y: 346 }, { x: 352, y: 346 }, { x: 432, y: 348 }] },
      { id: 'npc_west_6',  skin: 9,  x: 382, y: 348, dir: 'right', speed: 22, pauseTime: 2.3, waypoints: [{ x: 382, y: 348 }, { x: 430, y: 348 }, { x: 334, y: 348 }] },
      { id: 'npc_west_7',  skin: 11, x: 336, y: 348, dir: 'down',  speed: 0,  pauseTime: 4.5, cameraFlash: true, waypoints: [{ x: 336, y: 348 }] },
      { id: 'npc_west_8',  skin: 13, x: 294, y: 348, dir: 'left',  speed: 22, pauseTime: 2.4, waypoints: [{ x: 294, y: 348 }, { x: 224, y: 348 }, { x: 326, y: 348 }] },
      { id: 'npc_west_9',  skin: 14, x: 248, y: 346, dir: 'right', speed: 20, pauseTime: 2.6, waypoints: [{ x: 248, y: 346 }, { x: 302, y: 348 }, { x: 192, y: 348 }] },
      { id: 'npc_west_10', skin: 15, x: 196, y: 348, dir: 'left',  speed: 20, pauseTime: 2.5, waypoints: [{ x: 196, y: 348 }, { x: 162, y: 348 }, { x: 238, y: 348 }] },

      // --- Crescent Sandy Beach (8 NPCs) ---
      { id: 'npc_beach_1', skin: 12, x: 168, y: 374, dir: 'right', speed: 18, pauseTime: 2.8, waypoints: [{ x: 168, y: 374 }, { x: 140, y: 406 }, { x: 182, y: 356 }] },
      { id: 'npc_beach_2', skin: 9,  x: 136, y: 392, dir: 'down',  speed: 18, pauseTime: 3.0, waypoints: [{ x: 136, y: 392 }, { x: 108, y: 426 }, { x: 154, y: 376 }] },
      { id: 'npc_beach_3', skin: 11, x: 114, y: 432, dir: 'right', speed: 0,  pauseTime: 5.0, waypoints: [{ x: 114, y: 432 }] },
      { id: 'npc_beach_4', skin: 17, x: 86,  y: 424, dir: 'up',    speed: 18, pauseTime: 2.8, waypoints: [{ x: 86, y: 424 }, { x: 116, y: 390 }, { x: 76, y: 438 }] },
      { id: 'npc_beach_5', skin: 14, x: 124, y: 332, dir: 'down',  speed: 18, pauseTime: 2.6, waypoints: [{ x: 124, y: 332 }, { x: 156, y: 336 }, { x: 108, y: 362 }] },
      { id: 'npc_beach_6', skin: 15, x: 162, y: 320, dir: 'left',  speed: 18, pauseTime: 2.9, waypoints: [{ x: 162, y: 320 }, { x: 122, y: 326 }, { x: 184, y: 332 }] },
      { id: 'npc_beach_7', skin: 13, x: 186, y: 394, dir: 'right', speed: 0,  pauseTime: 4.5, cameraFlash: true, waypoints: [{ x: 186, y: 394 }] },
      { id: 'npc_beach_8', skin: 10, x: 96,  y: 378, dir: 'right', speed: 0,  pauseTime: 5.0, waypoints: [{ x: 96, y: 378 }] },

      // --- NE Lighthouse Jetty (8 NPCs) ---
      { id: 'npc_ne_1', skin: 16, x: 642, y: 338, dir: 'right', speed: 20, pauseTime: 2.5, waypoints: [{ x: 642, y: 338 }, { x: 696, y: 322 }, { x: 618, y: 344 }] },
      { id: 'npc_ne_2', skin: 14, x: 682, y: 326, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 682, y: 326 }] },
      { id: 'npc_ne_3', skin: 9,  x: 716, y: 316, dir: 'right', speed: 20, pauseTime: 2.6, waypoints: [{ x: 716, y: 316 }, { x: 744, y: 308 }, { x: 688, y: 324 }] },
      { id: 'npc_ne_4', skin: 11, x: 834, y: 282, dir: 'right', speed: 18, pauseTime: 2.5, waypoints: [{ x: 834, y: 282 }, { x: 868, y: 274 }, { x: 842, y: 280 }] },
      { id: 'npc_ne_5', skin: 12, x: 850, y: 278, dir: 'right', speed: 18, pauseTime: 2.7, waypoints: [{ x: 850, y: 278 }, { x: 882, y: 270 }, { x: 832, y: 283 }] },
      { id: 'npc_ne_6', skin: 13, x: 830, y: 284, dir: 'up',    speed: 0,  pauseTime: 4.5, cameraFlash: true, waypoints: [{ x: 830, y: 284 }] },
      { id: 'npc_ne_7', skin: 17, x: 862, y: 274, dir: 'right', speed: 18, pauseTime: 3.0, waypoints: [{ x: 862, y: 274 }, { x: 888, y: 268 }, { x: 836, y: 282 }] },
      { id: 'npc_ne_8', skin: 10, x: 886, y: 268, dir: 'up',    speed: 0,  pauseTime: 5.5, waypoints: [{ x: 886, y: 268 }] }
    ],

    effects: {
      outline: '#3d322c',
      beacons: [
        { x: 918, y: 204, speed: 2.2, phase: 0.0, coreSize: 3, glowSize: 10 }
      ],
      flickerLights: [
        { x: 726, y: 492, w: 12, h: 8, baseAlpha: 0.16, amp: 0.05, speed: 3.4, phase: 0.0 },
        { x: 862, y: 422, w: 12, h: 8, baseAlpha: 0.14, amp: 0.05, speed: 3.6, phase: 1.3 },
        { x: 988, y: 446, w: 14, h: 9, baseAlpha: 0.16, amp: 0.05, speed: 3.2, phase: 2.5 }
      ],
      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('bang-bao', {
    id: 'bang-bao',
    name: 'Bang Bao',
    country: 'Thailand',
    title: 'Bang Bao, Koh Chang — Stilt Village & Turquoise Bay',
    defaultZoneName: 'Bang Bao Pier',
    theme: { '--ui-accent': '#38aeb3' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
