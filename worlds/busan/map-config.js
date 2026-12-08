/* ==========================================================================
   World Pack: Busan — map-config.js (High-Detailing & Zero-Clipping Overhaul)
   - Spawn relocated to open Jagalchi Waterfront promenade (715, 618)
   - Full colliders covering SW tan shop [480..605, 615..720], green corner
     shop [600..665, 615..695], bottom tiled roof [690..860, 665..720],
     market tents, food carts & harbor water
   - 12 reachable landmarks & 55 summer-clad NPCs audited for 0 roof/water clip
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0,
    defaultZoneName: 'Jagalchi Waterfront',

    palette: {
      skyTop: '#5ca6db',
      skyUpper: '#79bde8',
      skyMid: '#9cd2f0',
      skyLow: '#c5e6f7',
      cloudBright: '#ffffff',
      cloudMid: '#e6f2fa',
      cloudShade: '#b8d4e8',

      seaDeep: '#35799e',
      seaMid: '#4396b8',
      seaLight: '#58b4c9',
      seaShallow: '#7fd1d6',
      seaFoam: '#ddf4f7',
      seaSparkle: '#ffffff',

      sandLight: '#f4e1ba',
      sandMid: '#e5cb9d',
      sandWet: '#c9b18a',
      rockLight: '#9ca8b0',
      rockMid: '#73818a',
      rockDark: '#4c5963',

      hillFar: '#6c9aa0',
      hillMid: '#588a68',
      forestOutline: '#2e3b46',
      forestDeep: '#2e5932',
      forestDark: '#3c6e3b',
      forestMid: '#4f8646',
      forestLight: '#74a858',
      forestRim: '#9bc46c',

      pastelPink: '#f09ca6',
      pastelYellow: '#f5dc78',
      pastelBlue: '#78b8db',
      pastelMint: '#82cbb0',
      pastelOrange: '#eb9d68',
      pastelCream: '#f5ebd6',

      bridgeWhite: '#e6ecef',
      bridgeShade: '#9aaab8',
      towerWhite: '#f0f4f7',
      towerShade: '#b4c2cc',
      lighthouseRed: '#b84b3e',
      woodPier: '#b37a4c',
      woodPierDark: '#7a4f2d',
      woodPierHi: '#d49d6a',

      roadAsphalt: '#9ea8b0',
      roadShade: '#76828c',
      roadMarking: '#f2f0e6',
      plazaTileA: '#d9d0be',
      plazaTileB: '#c7bda8',
      plazaGrid: '#9e9584',

      tentBlue: '#2f6ea8',
      tentBlueHi: '#5596d4',
      tentOrange: '#e67e38',
      tentYellow: '#f0c446',
      tentRed: '#d94c40',

      lampGlow: '#ffe596',
      outline: '#2e3b46'
    },

    // Bright summer Busan NPC skins (indices 9..14, warm charcoal #4A423D outlines)
    extraSkins: [
      {
        hair: '#4a3d35', hairHi: '#6b594e', skin: '#f2cba5',
        shirt: '#f0ece4', shirtHi: '#ffffff', shirtShade: '#cfc8bc',
        accent: '#6ba3c7', pack: '#c9b596', pants: '#6ba3c7', boots: '#5c5046', hat: null
      },
      {
        hair: '#453831', hairHi: '#665348', skin: '#f0c79e',
        shirt: '#6ba3c7', shirtHi: '#8cc0e0', shirtShade: '#4c7ea0',
        accent: '#f0ece4', pack: '#b89f7d', pants: '#e6dec8', boots: '#66584c', hat: '#e3c78a'
      },
      {
        hair: '#42352f', hairHi: '#635048', skin: '#f4d0ae',
        shirt: '#e07a68', shirtHi: '#f29a8a', shirtShade: '#b85b4c',
        accent: '#f0ece4', pack: '#c9b596', pants: '#c9b596', boots: '#5e4e44', hat: '#f0ece4'
      },
      {
        hair: '#4a3c33', hairHi: '#6b584c', skin: '#ecc198',
        shirt: '#c9b596', shirtHi: '#e0cfb3', shirtShade: '#a38f72',
        accent: '#6ba3c7', pack: '#78624d', pants: '#587894', boots: '#4f453e', hat: null
      },
      {
        hair: '#423630', hairHi: '#615149', skin: '#f2caa2',
        shirt: '#e8c468', shirtHi: '#f7dc8c', shirtShade: '#c29e46',
        accent: '#f0ece4', pack: null, pants: '#5c6e7d', boots: '#524943', hat: '#f0ece4'
      },
      {
        hair: '#423731', hairHi: '#61524a', skin: '#f0c8a0',
        shirt: '#88b89a', shirtHi: '#a8d4b8', shirtShade: '#649176',
        accent: '#e8c468', pack: '#c9b596', pants: '#e8e2d5', boots: '#5e534a', hat: null
      }
    ],

    // Relocated to completely clear open Jagalchi Waterfront promenade (well off green shop roof!)
    spawn: { x: 715, y: 618, dir: 'down' },

    perspective: { minY: 420, maxY: 700, minScale: 0.72, maxScale: 1.0 },

    regions: [
      {
        tag: 'water',
        polygon: [
          [0, 140], [920, 140], [920, 220], [1020, 320], [1020, 420],
          [1280, 440], [1280, 520], [960, 560], [820, 560], [790, 440],
          [560, 380], [280, 300], [0, 240]
        ]
      },
      {
        tag: 'road',
        polygon: [
          [518, 462], [588, 462], [608, 540], [634, 610], [568, 610], [520, 560]
        ]
      },
      {
        tag: 'plaza',
        rect: [586, 594, 564, 100]
      },
      {
        tag: 'plaza',
        rect: [560, 464, 176, 44]
      },
      {
        tag: 'plaza',
        polygon: [[938, 608], [1016, 578], [1032, 602], [954, 632]]
      }
    ],

    // Connected walkable polygons strictly on road asphalt, market aisles & wooden pier planks
    walkableZones: [
      {
        id: 'coastal_road',
        name: 'Jagalchi Coastal Road',
        polygon: [
          [516, 464], [592, 464], [608, 540], [678, 598], [678, 612], [566, 612], [520, 568]
        ]
      },
      {
        id: 'upper_market_walkway',
        name: 'Upper Harbor Market',
        polygon: [
          [560, 464], [734, 464], [734, 506], [560, 506]
        ]
      },
      {
        id: 'jagalchi_promenade',
        name: 'Jagalchi Waterfront',
        polygon: [
          [580, 594], [1148, 594], [1148, 694], [668, 694], [668, 612], [580, 612]
        ]
      },
      {
        id: 'lower_pier',
        name: 'Harbor Trawler Pier',
        polygon: [
          [940, 608], [1016, 576], [1032, 602], [956, 634]
        ]
      }
    ],

    // Solid obstacle AABBs — protect every building roof, market tent, food cart & water basin
    colliders: [
      { id: 'upper_stall_orange', label: 'Orange Market Stall', x: 586, y: 446, w: 32, h: 16 },
      { id: 'upper_stall_blue',   label: 'Blue Market Stall',   x: 624, y: 446, w: 32, h: 16 },
      { id: 'upper_stall_yellow', label: 'Yellow Market Stall', x: 662, y: 446, w: 32, h: 16 },
      { id: 'upper_stall_red',    label: 'Red Market Stall',    x: 702, y: 442, w: 34, h: 18 },

      { id: 'jagalchi_tent_1', label: 'Jagalchi Seafood Tent 1', x: 594, y: 516, w: 42, h: 58 },
      { id: 'jagalchi_tent_2', label: 'Jagalchi Seafood Tent 2', x: 644, y: 526, w: 42, h: 58 },
      { id: 'jagalchi_tent_3', label: 'Jagalchi Seafood Tent 3', x: 694, y: 536, w: 44, h: 56 },
      { id: 'jagalchi_tent_4', label: 'Jagalchi Seafood Tent 4', x: 744, y: 548, w: 42, h: 48 },

      { id: 'harbor_water_edge', label: 'Harbor Water Basin', x: 740, y: 468, w: 196, h: 126 },

      // Full roof colliders for SW tan shop [480..605, 615..720], green corner shop [600..665, 615..695]
      // and bottom-center traditional dark-blue tiled roof [690..860, 665..720]
      { id: 'sw_tan_building',   label: 'Coastal Corner Building', x: 480, y: 615, w: 125, h: 105 },
      { id: 'sw_green_shop',     label: 'Green Corner Shop',       x: 600, y: 615, w: 65,  h: 80  },
      { id: 'bottom_tiled_roof', label: 'Traditional Tiled Roof',  x: 690, y: 665, w: 170, h: 55  },

      { id: 'street_food_grill', label: 'Busan Street Food Grill', x: 806, y: 642, w: 76, h: 22 },
      { id: 'food_cart_orange',  label: 'Tteokbokki Stall',        x: 1008, y: 618, w: 40, h: 24 },
      { id: 'food_cart_red',     label: 'Eomuk Skewers Stall',     x: 1054, y: 614, w: 42, h: 24 },

      { id: 'west_shop_row',      label: 'Coastal Shops',      x: 442, y: 480, w: 70, h: 140 },
      { id: 'se_corner_building', label: 'Waterfront Building', x: 1152, y: 540, w: 128, h: 160 }
    ],

    foregroundProps: [],

    // 12 Interactive Story Landmarks (every center strictly inside walkableZones & outside colliders)
    landmarks: [
      {
        id: 'jagalchi_market',
        name: 'Jagalchi Fish Market',
        x: 696,
        y: 618,
        radius: 44,
        pages: [
          'Jagalchi Market is Korea\'s largest seafood market, where rows of bright blue canopies shelter fresh flounder, octopus, and abalone straight off the morning boats.',
          'For generations, Busan\'s famed Jagalchi ajumma merchants have greeted visitors with lively calls of "Oiso! Boiso! Saiso!" — Come, see, and buy!'
        ]
      },
      {
        id: 'gwangan_bridge',
        name: 'Gwangan Bridge Viewpoint',
        x: 706,
        y: 486,
        radius: 42,
        pages: [
          'Stretching 7.4 kilometers across Suyeong Bay, the double-deck Gwangan Bridge — nicknamed the Diamond Bridge — links Haeundae and Nam-gu.',
          'Its twin white suspension towers frame the horizon by day and illuminate the sea with synchronized light shows every evening.'
        ]
      },
      {
        id: 'gamcheon_village',
        name: 'Gamcheon Culture Village Entry',
        x: 542,
        y: 522,
        radius: 42,
        pages: [
          'Rising in terraced rows up the coastal hillside, Gamcheon Culture Village began in the 1950s as a hillside settlement built so no house blocked its neighbor\'s view.',
          'Today its pastel-painted roofs, winding stairways, and vibrant street murals make it one of Busan\'s most photogenic creative neighborhoods.'
        ]
      },
      {
        id: 'yongdusan_tower',
        name: 'Yongdusan Park & Busan Tower',
        x: 576,
        y: 478,
        radius: 42,
        pages: [
          'Crowned by a traditional octagonal pavilion and the 120-meter Busan Tower, Yongdusan Park sits atop a pine-covered hill shaped like a dragon\'s head.',
          'From the white lighthouse-inspired observation deck, visitors enjoy sweeping views over Busan Port, Yeongdo Island, and the mountain ridges.'
        ]
      },
      {
        id: 'haeundae_beach',
        name: 'Haeundae Beach & Skyline',
        x: 998,
        y: 594,
        radius: 44,
        pages: [
          'Across the turquoise bay curves Haeundae Beach, a sweeping crescent of golden sand lined with colorful parasols and soaring glass skyscrapers.',
          'Named by the 9th-century scholar Choe Chi-won, Haeundae blends classic seaside leisure with Busan\'s bold Marine City skyline.'
        ]
      },
      {
        id: 'sky_capsule',
        name: 'Blueline Park Sky Capsule',
        x: 1014,
        y: 604,
        radius: 40,
        pages: [
          'Gliding along a restored coastal railway viaduct above the cliffs, the colorful Blueline Park Sky Capsules carry riders between Mipo and Cheongsapo.',
          'Painted in cheerful red, yellow, green, and blue, each private retro cabin drifts slowly over the sparkling East Sea.'
        ]
      },
      {
        id: 'ktx_station',
        name: 'KTX Busan Station',
        x: 576,
        y: 602,
        radius: 44,
        pages: [
          'Just inland from the harbor, sleek white-and-navy KTX high-speed trains glide along the southern terminus of the Gyeongbu Line.',
          'Cruising at up to 305 km/h, the KTX connects Seoul and Busan in under two and a half hours, bringing travelers straight to the sea.'
        ]
      },
      {
        id: 'oryukdo_overlook',
        name: 'Oryukdo Islands Overlook',
        x: 628,
        y: 486,
        radius: 40,
        pages: [
          'Out beyond the western span of Gwangan Bridge sit the rocky Oryukdo Islets — a natural landmark whose name means "Five or Six Islands."',
          'Depending on the height of the ocean tide, the narrow rocky saddle either hides beneath the waves or emerges to turn five islands into six.'
        ]
      },
      {
        id: 'harbor_lighthouse',
        name: 'Harbor Lighthouse & Pier',
        x: 724,
        y: 486,
        radius: 40,
        pages: [
          'Standing guard at the corner of the stone quay, the red-and-white striped harbor lighthouse guides coastal fishing boats safely into port.',
          'Bright festival bunting flutters in the sea breeze above anglers and boat captains unloading the day\'s catch.'
        ]
      },
      {
        id: 'street_food_stalls',
        name: 'Busan Street Food Stalls',
        x: 846,
        y: 622,
        radius: 42,
        pages: [
          'Sizzling griddles and steaming broth pots line the Jagalchi waterfront, serving Busan classics like ssiat hotteok, spicy tteokbokki, and skewered eomuk.',
          'Locals and travelers gather around the open carts to trade stories over warm fish-cake soup in the crisp ocean air.'
        ]
      },
      {
        id: 'trawler_pier',
        name: 'Harbor Trawler Pier',
        x: 966,
        y: 608,
        radius: 42,
        pages: [
          'Heavy timber pilings support the bustling trawler pier, where white-hulled fishing vessels rock gently alongside coiled ropes and blue ice crates.',
          'Early every morning, crews sort fresh mackerel and squid here before heading back out past the breakwater.'
        ]
      },
      {
        id: 'waterfront_promenade',
        name: 'Waterfront Promenade',
        x: 1114,
        y: 658,
        radius: 44,
        pages: [
          'Paved with warm coastal stone and strung with festive pennants, the eastern promenade invites leisurely walks beside the harbor.',
          'Seagulls wheel overhead while tugboats carve foamy wakes across the sunlit waters of Busan Bay.'
        ]
      }
    ],

    // 55 Lively NPCs — every spawn and waypoint audited strictly clear of all roofs, tents, carts & water
    npcSpawns: [
      // --- Curved Coastal Road Strollers (10 NPCs) ---
      { id: 'npc_road_1',  skin: 9,  x: 530, y: 478, dir: 'down',  speed: 28, pauseTime: 2.2, waypoints: [{ x: 530, y: 478 }, { x: 546, y: 538 }, { x: 576, y: 598 }] },
      { id: 'npc_road_2',  skin: 10, x: 564, y: 484, dir: 'up',    speed: 26, pauseTime: 2.4, waypoints: [{ x: 564, y: 484 }, { x: 584, y: 546 }, { x: 554, y: 578 }] },
      { id: 'npc_road_3',  skin: 11, x: 534, y: 534, dir: 'down',  speed: 30, pauseTime: 2.0, waypoints: [{ x: 534, y: 534 }, { x: 568, y: 592 }, { x: 616, y: 604 }] },
      { id: 'npc_road_4',  skin: 12, x: 578, y: 526, dir: 'up',    speed: 26, pauseTime: 2.3, waypoints: [{ x: 578, y: 526 }, { x: 552, y: 476 }, { x: 582, y: 488 }] },
      { id: 'npc_road_5',  skin: 13, x: 546, y: 568, dir: 'right', speed: 24, pauseTime: 2.6, waypoints: [{ x: 546, y: 568 }, { x: 594, y: 602 }, { x: 564, y: 596 }] },
      { id: 'npc_road_6',  skin: 14, x: 572, y: 582, dir: 'down',  speed: 28, pauseTime: 2.1, waypoints: [{ x: 572, y: 582 }, { x: 620, y: 604 }, { x: 590, y: 604 }] },
      { id: 'npc_road_7',  skin: 9,  x: 582, y: 560, dir: 'down',  speed: 26, pauseTime: 2.0, waypoints: [{ x: 582, y: 560 }, { x: 558, y: 554 }, { x: 584, y: 602 }] },
      { id: 'npc_road_8',  skin: 10, x: 586, y: 604, dir: 'right', speed: 26, pauseTime: 2.5, waypoints: [{ x: 586, y: 604 }, { x: 636, y: 604 }, { x: 602, y: 602 }] },
      { id: 'npc_road_9',  skin: 11, x: 548, y: 498, dir: 'right', speed: 24, pauseTime: 2.8, cameraFlash: true, waypoints: [{ x: 548, y: 498 }, { x: 584, y: 494 }, { x: 536, y: 514 }] },
      { id: 'npc_road_10', skin: 12, x: 528, y: 510, dir: 'left',  speed: 0,  pauseTime: 4.0, waypoints: [{ x: 528, y: 510 }] },

      // --- Upper Harbor Market Walkway (10 NPCs) ---
      { id: 'npc_up_1',  skin: 13, x: 598, y: 478, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 598, y: 478 }] },
      { id: 'npc_up_2',  skin: 14, x: 634, y: 482, dir: 'right', speed: 26, pauseTime: 2.4, waypoints: [{ x: 634, y: 482 }, { x: 688, y: 486 }, { x: 614, y: 494 }] },
      { id: 'npc_up_3',  skin: 9,  x: 672, y: 478, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 672, y: 478 }] },
      { id: 'npc_up_4',  skin: 10, x: 706, y: 484, dir: 'left',  speed: 26, pauseTime: 2.2, waypoints: [{ x: 706, y: 484 }, { x: 654, y: 494 }, { x: 722, y: 496 }] },
      { id: 'npc_up_5',  skin: 11, x: 718, y: 478, dir: 'right', speed: 22, pauseTime: 2.8, cameraFlash: true, waypoints: [{ x: 718, y: 478 }, { x: 696, y: 496 }, { x: 726, y: 494 }] },
      { id: 'npc_up_6',  skin: 12, x: 726, y: 474, dir: 'up',    speed: 0,  pauseTime: 5.0, waypoints: [{ x: 726, y: 474 }] },
      { id: 'npc_up_7',  skin: 13, x: 698, y: 496, dir: 'left',  speed: 22, pauseTime: 2.6, waypoints: [{ x: 698, y: 496 }, { x: 646, y: 496 }, { x: 720, y: 496 }] },
      { id: 'npc_up_8',  skin: 14, x: 618, y: 496, dir: 'right', speed: 26, pauseTime: 2.3, waypoints: [{ x: 618, y: 496 }, { x: 678, y: 494 }, { x: 586, y: 496 }] },
      { id: 'npc_up_9',  skin: 9,  x: 660, y: 496, dir: 'left',  speed: 0,  pauseTime: 4.0, waypoints: [{ x: 660, y: 496 }] },
      { id: 'npc_up_10', skin: 10, x: 688, y: 476, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 688, y: 476 }] },

      // --- Jagalchi Market Shoppers & Vendors (14 NPCs, strictly clear of green shop & tiled roof) ---
      { id: 'npc_jag_1',  skin: 11, x: 612, y: 604, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 612, y: 604 }] },
      { id: 'npc_jag_2',  skin: 12, x: 642, y: 604, dir: 'right', speed: 28, pauseTime: 2.0, waypoints: [{ x: 642, y: 604 }, { x: 712, y: 618 }, { x: 678, y: 648 }] },
      { id: 'npc_jag_3',  skin: 13, x: 676, y: 612, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 676, y: 612 }] },
      { id: 'npc_jag_4',  skin: 14, x: 696, y: 614, dir: 'left',  speed: 28, pauseTime: 2.3, waypoints: [{ x: 696, y: 614 }, { x: 676, y: 626 }, { x: 734, y: 628 }] },
      { id: 'npc_jag_5',  skin: 9,  x: 728, y: 612, dir: 'up',    speed: 0,  pauseTime: 4.0, waypoints: [{ x: 728, y: 612 }] },
      { id: 'npc_jag_6',  skin: 10, x: 760, y: 614, dir: 'right', speed: 30, pauseTime: 1.9, waypoints: [{ x: 760, y: 614 }, { x: 838, y: 616 }, { x: 786, y: 632 }] },
      { id: 'npc_jag_7',  skin: 11, x: 784, y: 620, dir: 'left',  speed: 26, pauseTime: 2.5, waypoints: [{ x: 784, y: 620 }, { x: 716, y: 640 }, { x: 774, y: 644 }] },
      { id: 'npc_jag_8',  skin: 12, x: 676, y: 650, dir: 'right', speed: 28, pauseTime: 2.1, waypoints: [{ x: 676, y: 650 }, { x: 732, y: 642 }, { x: 678, y: 676 }] },
      { id: 'npc_jag_9',  skin: 13, x: 676, y: 636, dir: 'left',  speed: 26, pauseTime: 2.4, waypoints: [{ x: 676, y: 636 }, { x: 676, y: 662 }, { x: 728, y: 644 }] },
      { id: 'npc_jag_10', skin: 14, x: 718, y: 644, dir: 'right', speed: 26, pauseTime: 2.2, waypoints: [{ x: 718, y: 644 }, { x: 776, y: 644 }, { x: 732, y: 636 }] },
      { id: 'npc_jag_11', skin: 9,  x: 738, y: 638, dir: 'left',  speed: 24, pauseTime: 2.6, waypoints: [{ x: 738, y: 638 }, { x: 682, y: 644 }, { x: 776, y: 640 }] },
      { id: 'npc_jag_12', skin: 10, x: 604, y: 604, dir: 'right', speed: 26, pauseTime: 2.0, waypoints: [{ x: 604, y: 604 }, { x: 656, y: 604 }, { x: 622, y: 602 }] },
      { id: 'npc_jag_13', skin: 11, x: 702, y: 634, dir: 'down',  speed: 0,  pauseTime: 4.5, cameraFlash: true, waypoints: [{ x: 702, y: 634 }] },
      { id: 'npc_jag_14', skin: 12, x: 786, y: 652, dir: 'right', speed: 0,  pauseTime: 4.0, waypoints: [{ x: 786, y: 652 }] },

      // --- Street-Food Diners & Cooks (8 NPCs) ---
      { id: 'npc_food_1', skin: 13, x: 822, y: 626, dir: 'down',  speed: 0,  pauseTime: 5.0, waypoints: [{ x: 822, y: 626 }] },
      { id: 'npc_food_2', skin: 14, x: 856, y: 626, dir: 'down',  speed: 0,  pauseTime: 5.0, waypoints: [{ x: 856, y: 626 }] },
      { id: 'npc_food_3', skin: 9,  x: 892, y: 664, dir: 'left',  speed: 0,  pauseTime: 4.5, waypoints: [{ x: 892, y: 664 }] },
      { id: 'npc_food_4', skin: 10, x: 874, y: 678, dir: 'up',    speed: 0,  pauseTime: 4.5, waypoints: [{ x: 874, y: 678 }] },
      { id: 'npc_food_5', skin: 11, x: 896, y: 644, dir: 'left',  speed: 26, pauseTime: 2.3, waypoints: [{ x: 896, y: 644 }, { x: 954, y: 648 }, { x: 912, y: 676 }] },
      { id: 'npc_food_6', skin: 12, x: 1024, y: 654, dir: 'up',   speed: 0,  pauseTime: 4.0, waypoints: [{ x: 1024, y: 654 }] },
      { id: 'npc_food_7', skin: 13, x: 1068, y: 650, dir: 'up',   speed: 0,  pauseTime: 4.0, waypoints: [{ x: 1068, y: 650 }] },
      { id: 'npc_food_8', skin: 14, x: 992, y: 648, dir: 'right', speed: 26, pauseTime: 2.2, waypoints: [{ x: 992, y: 648 }, { x: 1044, y: 668 }, { x: 974, y: 672 }] },

      // --- Lower Trawler Pier Anglers & Diners (8 NPCs, strictly on wooden pier planks) ---
      { id: 'npc_pier_1', skin: 12, x: 956, y: 614, dir: 'up',    speed: 0,  pauseTime: 5.0, waypoints: [{ x: 956, y: 614 }] },
      { id: 'npc_pier_2', skin: 9,  x: 976, y: 604, dir: 'up',    speed: 0,  pauseTime: 5.0, waypoints: [{ x: 976, y: 604 }] },
      { id: 'npc_pier_3', skin: 10, x: 996, y: 594, dir: 'up',    speed: 20, pauseTime: 3.0, cameraFlash: true, waypoints: [{ x: 996, y: 594 }, { x: 1014, y: 592 }, { x: 970, y: 612 }] },
      { id: 'npc_pier_4', skin: 14, x: 960, y: 622, dir: 'right', speed: 22, pauseTime: 2.5, waypoints: [{ x: 960, y: 622 }, { x: 996, y: 608 }, { x: 952, y: 618 }] },
      { id: 'npc_pier_5', skin: 13, x: 1014, y: 588, dir: 'right', speed: 0, pauseTime: 5.0, waypoints: [{ x: 1014, y: 588 }] },
      { id: 'npc_pier_angler_a', skin: 11, x: 988, y: 598, dir: 'up', speed: 0, pauseTime: 6.0, waypoints: [{ x: 988, y: 598 }] },
      { id: 'npc_pier_angler_b', skin: 12, x: 1006, y: 596, dir: 'up', speed: 0, pauseTime: 6.0, waypoints: [{ x: 1006, y: 596 }] },
      { id: 'npc_pier_diner_c',  skin: 9,  x: 948, y: 624, dir: 'down', speed: 0, pauseTime: 6.0, waypoints: [{ x: 948, y: 624 }] },

      // --- East Waterfront Promenade Visitors (5 NPCs) ---
      { id: 'npc_east_1', skin: 11, x: 944,  y: 664, dir: 'right', speed: 30, pauseTime: 1.9, waypoints: [{ x: 944, y: 664 }, { x: 1054, y: 678 }, { x: 1126, y: 668 }] },
      { id: 'npc_east_2', skin: 9,  x: 1094, y: 664, dir: 'left',  speed: 28, pauseTime: 2.1, waypoints: [{ x: 1094, y: 664 }, { x: 996, y: 676 }, { x: 1134, y: 682 }] },
      { id: 'npc_east_3', skin: 10, x: 1124, y: 642, dir: 'down',  speed: 26, pauseTime: 2.4, waypoints: [{ x: 1124, y: 642 }, { x: 1136, y: 678 }, { x: 1106, y: 656 }] },
      { id: 'npc_east_4', skin: 14, x: 1114, y: 612, dir: 'up',    speed: 24, pauseTime: 2.8, cameraFlash: true, waypoints: [{ x: 1114, y: 612 }, { x: 1136, y: 620 }, { x: 1116, y: 646 }] },
      { id: 'npc_east_5', skin: 13, x: 1076, y: 680, dir: 'right', speed: 0,  pauseTime: 5.0, waypoints: [{ x: 1076, y: 680 }] }
    ],

    effects: {
      outline: '#2e3b46',

      beacons: [
        { x: 562, y: 246, speed: 3.2, phase: 0.0, coreSize: 3, glowSize: 9 },
        { x: 774, y: 368, speed: 2.6, phase: 1.4, coreSize: 3, glowSize: 9 },
        { x: 1002, y: 372, speed: 2.8, phase: 2.7, coreSize: 2, glowSize: 7 }
      ],

      flickerLights: [
        { x: 616,  y: 544, w: 12, h: 8, baseAlpha: 0.14, amp: 0.05, speed: 3.6, phase: 0.0 },
        { x: 668,  y: 554, w: 12, h: 8, baseAlpha: 0.14, amp: 0.05, speed: 3.6, phase: 1.2 },
        { x: 718,  y: 566, w: 12, h: 8, baseAlpha: 0.14, amp: 0.05, speed: 3.6, phase: 2.4 },
        { x: 766,  y: 576, w: 12, h: 8, baseAlpha: 0.14, amp: 0.05, speed: 3.6, phase: 3.6 },
        { x: 844,  y: 648, w: 14, h: 10, baseAlpha: 0.18, amp: 0.06, speed: 4.2, phase: 0.8 },
        { x: 1030, y: 624, w: 12, h: 8, baseAlpha: 0.16, amp: 0.05, speed: 3.9, phase: 1.9 },
        { x: 1074, y: 618, w: 12, h: 8, baseAlpha: 0.16, amp: 0.05, speed: 3.9, phase: 3.1 }
      ],

      weather: { type: 'none' }
    }
  };

  PixelCity.registerWorld('busan', {
    id: 'busan',
    name: 'Busan',
    country: 'Korea',
    title: 'Gwangan Bridge, Haeundae & Jagalchi Harbor',
    defaultZoneName: 'Jagalchi Waterfront',
    theme: { '--ui-accent': '#3b8db8' },
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
