/* ==========================================================================
   World Pack: Seoul / Namsan — map-config.js
   Centralized spatial blueprint, palette, walkable zones, colliders & NPCs.
   Duplicate this folder to build Tokyo, Kyoto, Paris, or any other city!
   ========================================================================== */
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  const MAP_CONFIG = {
    width: 1280,
    height: 720,
    zoomLevels: [1, 1.5, 2, 3],
    defaultZoomIndex: 0, // 1x wide panorama (cycles 1x / 1.5x / 2x / 3x via Z key)

    palette: {
      skyTop: '#eb8d60',
      skyUpper: '#f1a374',
      skyMid: '#f4bc8c',
      skyLow: '#fbe1b8',
      cloudBright: '#fff4da',
      cloudMid: '#f6d1a4',
      cloudShade: '#d89b74',
      farMountain: '#84948b',
      midMountain: '#6c8078',
      warmHill: '#dfa47a',
      riverLight: '#82bab5',
      riverMid: '#649e9c',
      riverDark: '#4d7d80',
      riverDeep: '#3d686e',
      riverSparkle: '#f7ddb0',
      bridge: '#c2b4a0',
      bridgeShadow: '#766e63',
      cityLight: '#cfc6b6',
      cityWarm: '#d6c3a5',
      cityMid: '#969285',
      cityDark: '#61635b',
      cityWindowWarm: '#f7d88f',
      cityWindowCool: '#9ec2c0',
      forestOutline: '#101d12',
      forestDeep: '#182b16',
      forestDark: '#243c1e',
      forestMid: '#3a5429',
      forestLight: '#5a7837',
      forestRim: '#8da352',
      forestGold: '#b0b862',
      cliffDark: '#4d463e',
      cliffMid: '#6e6458',
      cliffLight: '#948879',
      trunk: '#593927',
      trunkLight: '#7a5038',
      dirtMain: '#9e7047',
      dirtLight: '#bc8d5e',
      dirtShadow: '#6d4b2f',
      wallTop: '#d4bc98',
      wallFace: '#947a5e',
      wallMid: '#786048',
      wallShadow: '#4f3c2d',
      plazaTileA: '#cab89e',
      plazaTileB: '#b9a68b',
      plazaTileC: '#c2af94',
      plazaGrid: '#8f7c66',
      plazaAccent: '#9e8466',
      plazaWall: '#9c8166',
      plazaWallDark: '#69533f',
      railing: '#dfd0b8',
      railingDark: '#524438',
      pavilionRoofDark: '#192b36',
      pavilionRoofMid: '#2a4654',
      pavilionRoofLight: '#456b7a',
      pavilionRoofRim: '#729ca8',
      pavilionWood: '#8f4230',
      pavilionWoodHi: '#b55c45',
      pavilionWoodDark: '#4f2218',
      dancheongGreen: '#467a60',
      dancheongRed: '#bd4e3a',
      dancheongGold: '#e3b664',
      towerCream: '#f5e1be',
      towerCreamMid: '#dec8a2',
      towerCreamShade: '#bda683',
      towerDeck: '#82523d',
      towerGlass: '#456b73',
      towerGlassLight: '#7ba8ab',
      stationRoof: '#526466',
      stationRoofLight: '#798f91',
      stationShadow: '#283336',
      cableCarTop: '#2e4552',
      cableCarBody: '#de9c54',
      cableCarAccent: '#b5613e',
      lampGlow: '#ffe08f',
      outline: '#16110e'
    },

    spawn: { x: 702, y: 492, dir: 'down' },

    // Spacious walkable zones across Love Locks Deck, Grand Namsan Plaza,
    // Tower Courtyard, Beacon Mounds Terrace, Cable Car Station, Grand Stairs & Fortress Trails
    walkableZones: [
      {
        id: 'love_locks',
        name: 'Love Locks Deck',
        polygon: [
          [422, 468], [588, 382], [612, 542], [532, 520]
        ]
      },
      {
        id: 'namsan_plaza',
        name: 'Namsan Plaza',
        polygon: [
          [576, 388], [632, 352], [688, 362], [768, 404],
          [848, 362], [972, 384], [916, 444], [818, 502],
          [702, 574], [600, 534]
        ]
      },
      {
        id: 'tower_courtyard',
        name: 'N Seoul Tower Courtyard',
        polygon: [
          [632, 352], [688, 362], [768, 404], [848, 362],
          [888, 384], [842, 434], [768, 446], [680, 412]
        ]
      },
      {
        id: 'beacon_terrace',
        name: 'Namsan Beacon Mounds',
        polygon: [
          [848, 446], [946, 442], [954, 496], [856, 510]
        ]
      },
      {
        id: 'cable_approach',
        name: 'Cable Car Station',
        polygon: [
          [736, 486], [858, 462], [872, 558], [768, 566], [736, 532]
        ]
      },
      {
        id: 'stone_steps_plaza',
        name: 'Stone Steps Terrace',
        polygon: [
          [736, 542], [836, 496], [880, 568], [872, 608],
          [774, 616], [740, 584]
        ]
      },
      {
        id: 'cable_stairs',
        name: 'Namsan Grand Stairs',
        polygon: [
          [830, 588], [876, 586], [938, 714], [890, 714]
        ]
      },
      {
        id: 'south_stairs',
        name: 'Bus Stop Plaza Stairs',
        polygon: [
          [642, 550], [688, 568], [628, 650], [584, 632]
        ]
      },
      {
        id: 'bus_stop_platform',
        name: 'Namsan Bus Stop (01A/01B)',
        polygon: [
          [384, 548], [556, 548], [622, 628], [588, 654],
          [536, 586], [384, 586]
        ]
      },
      {
        id: 'fortress_link',
        name: 'Hanyangdoseong Trail',
        polygon: [
          [344, 404], [438, 460], [430, 484], [332, 430]
        ]
      },
      {
        id: 'fortress_upper_left',
        name: 'Hanyangdoseong Trail',
        polygon: [
          [282, 462], [358, 396], [374, 422], [316, 476], [286, 550], [248, 542]
        ]
      },
      {
        id: 'fortress_mid_left',
        name: 'Hanyangdoseong Trail',
        polygon: [
          [248, 538], [288, 540], [306, 634], [262, 634]
        ]
      },
      {
        id: 'fortress_lower_left',
        name: 'Hanyangdoseong Trail',
        polygon: [
          [262, 626], [306, 630], [250, 714], [198, 714]
        ]
      },
      {
        id: 'mineral_spring',
        name: 'Namsan Mineral Spring',
        polygon: [
          [96, 626], [190, 620], [266, 634], [260, 660],
          [186, 674], [98, 668]
        ]
      },
      {
        id: 'myeongdong_overlook',
        name: 'Myeong-dong Overlook',
        polygon: [
          [906, 378], [972, 384], [956, 434], [902, 442]
        ]
      }
    ],

    // Solid obstacle AABBs
    colliders: [
      { id: 'pavilion',          label: 'Octagonal Pavilion',    x: 868,  y: 390, w: 78,  h: 36 },
      { id: 'tower_base_a',      label: 'N Seoul Tower Base',    x: 690,  y: 288, w: 156, h: 74 },
      { id: 'tower_base_b',      label: 'Tower Podium',          x: 716,  y: 356, w: 104, h: 40 },
      { id: 'convenience_store', label: '24H Convenience Store', x: 610,  y: 336, w: 64,  h: 34 },
      { id: 'nw_store_cafe',     label: 'Namsan Coffee Shop',    x: 544,  y: 372, w: 46,  h: 22 },
      { id: 'nw_store_locks',    label: 'Love Locks Shop',       x: 784,  y: 444, w: 46,  h: 22 },
      { id: 'nw_store_bakery',   label: 'Namsan Bakery Shop',    x: 490,  y: 404, w: 46,  h: 22 },
      { id: 'snack_kiosk',       label: 'Summit Snack Kiosk',    x: 690,  y: 452, w: 56,  h: 28 },
      { id: 'beacon_mounds',     label: 'Namsan Beacon Mounds',  x: 842,  y: 454, w: 96,  h: 42 },
      { id: 'cable_roof',        label: 'Cable Car Station',     x: 750,  y: 492, w: 108, h: 50 },
      { id: 'photo_zone',        label: 'N SEOUL Photo Zone',    x: 584,  y: 506, w: 46,  h: 16 },
      { id: 'umbrella_1',        label: 'Cafe Table 1',          x: 660,  y: 424, w: 22,  h: 14 },
      { id: 'umbrella_2',        label: 'Cafe Table 2',          x: 818,  y: 416, w: 22,  h: 14 },
      { id: 'umbrella_3',        label: 'Cafe Table 3',          x: 748,  y: 434, w: 22,  h: 14 },
      { id: 'umbrella_4',        label: 'Cafe Table 4',          x: 752,  y: 472, w: 22,  h: 14 },
      { id: 'planter_1',         label: 'Pine Planter',          x: 632,  y: 452, w: 22,  h: 14 },
      { id: 'planter_2',         label: 'Pine Planter',          x: 722,  y: 522, w: 22,  h: 14 },
      { id: 'planter_3',         label: 'Pine Planter',          x: 680,  y: 538, w: 22,  h: 14 },
      { id: 'bench_1',           label: 'Plaza Bench',           x: 496,  y: 432, w: 24,  h: 12 },
      { id: 'bench_2',           label: 'Plaza Bench',           x: 576,  y: 392, w: 24,  h: 12 },
      { id: 'bench_3',           label: 'Plaza Bench',           x: 646,  y: 386, w: 24,  h: 12 },
      { id: 'mineral_spring_c',  label: 'Mineral Spring',        x: 256,  y: 636, w: 34,  h: 18 },
      { id: 'outdoor_gym_c',     label: 'Outdoor Gym Bars',      x: 244,  y: 676, w: 34,  h: 14 },
      { id: 'bus_shelter_c',     label: 'Bus Stop Shelter',      x: 410,  y: 536, w: 88,  h: 18 }
    ],

    // Y-sorted foreground props
    foregroundProps: [
      { id: 'pavilion_prop', type: 'pavilion',         x: 854,  y: 332, yBase: 426 },
      { id: 'conv_store',    type: 'convenienceStore', x: 604,  y: 312, yBase: 372 },
      { id: 'nw_cafe',       type: 'miniStoreCafe',    x: 540,  y: 350, yBase: 392 },
      { id: 'nw_locks',      type: 'miniStoreLocks',   x: 780,  y: 422, yBase: 464 },
      { id: 'nw_bakery',     type: 'miniStoreBakery',  x: 486,  y: 382, yBase: 424 },
      { id: 'kiosk_prop',    type: 'snackKiosk',       x: 686,  y: 434, yBase: 482 },
      { id: 'beacon_prop',   type: 'beaconMounds',     x: 834,  y: 434, yBase: 500 },
      { id: 'station_prop',  type: 'stationRoof',      x: 742,  y: 468, yBase: 546 },
      { id: 'photo_prop',    type: 'photoZone',        x: 580,  y: 484, yBase: 522 },
      { id: 'postbox_prop',  type: 'slowPostbox',      x: 534,  y: 492, yBase: 516 },
      { id: 'umb_1',         type: 'umbrellaTeal',     x: 656,  y: 406, yBase: 439 },
      { id: 'umb_2',         type: 'umbrellaRust',     x: 814,  y: 398, yBase: 431 },
      { id: 'umb_3',         type: 'umbrellaRust',     x: 744,  y: 416, yBase: 449 },
      { id: 'umb_4',         type: 'umbrellaOchre',    x: 748,  y: 454, yBase: 487 },
      { id: 'planter_p1',    type: 'planter',          x: 628,  y: 436, yBase: 465 },
      { id: 'planter_p2',    type: 'planter',          x: 718,  y: 506, yBase: 535 },
      { id: 'planter_p3',    type: 'planter',          x: 676,  y: 522, yBase: 551 },
      { id: 'lock_tree_1',   type: 'lockTree',         x: 446,  y: 436, yBase: 466 },
      { id: 'lock_tree_2',   type: 'lockTree',         x: 494,  y: 472, yBase: 502 },
      { id: 'telescope_1',   type: 'telescope',        x: 472,  y: 454, yBase: 476 },
      { id: 'telescope_2',   type: 'telescope',        x: 544,  y: 408, yBase: 430 },
      { id: 'spring_prop',   type: 'mineralSpring',    x: 252,  y: 616, yBase: 656 },
      { id: 'gym_prop',      type: 'outdoorGym',       x: 240,  y: 658, yBase: 692 },
      { id: 'guitar_case',   type: 'guitarCase',       x: 658,  y: 494, yBase: 504 },
      { id: 'bus_shelter',   type: 'busShelter',       x: 404,  y: 510, yBase: 554 }
    ],

    // Interactive Landmark Triggers
    landmarks: [
      {
        id: 'pavilion',
        name: 'Namsan Octagonal Pavilion',
        x: 908,
        y: 432,
        radius: 46,
        pages: [
          'Palgakjeong — the Namsan Octagonal Pavilion — anchors the north-east summit terrace with traditional Joseon timberwork.',
          'Beneath its double-tiered giwa roof sit painted dancheong rafters, corner guardian figurines, and a carved wooden plaque.'
        ]
      },
      {
        id: 'love_locks',
        name: 'Love Locks Observation Deck',
        x: 498,
        y: 470,
        radius: 48,
        pages: [
          'Thousands of colorful padlocks, heart-shaped lock trees, and the crimson Slow Postbox line this panoramic western terrace.',
          'Look out across the Han River — ferries, bridge traffic, and Seoul\'s golden skyline shimmer below in the sunset.'
        ]
      },
      {
        id: 'tower',
        name: 'N Seoul Tower Entrance',
        x: 768,
        y: 404,
        radius: 48,
        pages: [
          'N Seoul Tower rises 236.7 meters from Namsan\'s peak — topped with its red-and-white broadcast spire and 360-degree glass pod.',
          'From this granite courtyard, express elevators carry visitors straight up to the glowing summit observatory.'
        ]
      },
      {
        id: 'convenience_store',
        name: 'Namsan 24H Convenience Store',
        x: 642,
        y: 382,
        radius: 38,
        pages: [
          'A cozy 24-hour summit convenience store tucked right beside the northwest corner of N Seoul Tower plaza.',
          'Warm light spills from the beverage coolers and snack aisles — hikers love grabbing hot cup ramyeon and canned coffee at dusk.'
        ]
      },
      {
        id: 'nw_cafe_lm',
        name: 'Namsan Summit Roastery Cafe',
        x: 568,
        y: 404,
        radius: 32,
        pages: [
          'Freshly roasted espresso and warm yuja tea drift out from this cozy northwest terrace coffee kiosk.',
          'Grab a cup to warm your hands while watching the sunset glow over the Han River.'
        ]
      },
      {
        id: 'nw_locks_lm',
        name: 'Love Locks & Souvenir Boutique',
        x: 804,
        y: 472,
        radius: 34,
        pages: [
          'Heart-shaped padlocks, permanent markers, and N Seoul Tower keychains fill the bright window display.',
          'Visitors stop here along the north-east terrace overlooking Seoul Station and Myeong-dong.'
        ]
      },
      {
        id: 'nw_bakery_lm',
        name: 'Namsan Sweet Bakery & Gelato',
        x: 526,
        y: 434,
        radius: 34,
        pages: [
          'Warm walnut pastries, butter croissants, and soft-serve cones await hikers who reach the summit plaza.',
          'The golden bakery light welcomes travelers stepping up from the Hanyangdoseong Fortress Trail.'
        ]
      },
      {
        id: 'snack_kiosk',
        name: 'Summit Snack & Souvenir Kiosk',
        x: 718,
        y: 488,
        radius: 38,
        pages: [
          'Steaming fish-cake skewers (eomuk), sweet hotteok pancakes, and Namsan padlock souvenirs line this bustling plaza kiosk.',
          'The savory aroma drifts across the central promenade as evening breezes cool the mountain ridge.'
        ]
      },
      {
        id: 'beacon_mounds',
        name: 'Namsan Beacon Mounds (Bongsudae)',
        x: 890,
        y: 502,
        radius: 46,
        pages: [
          'Mokmyeoksan Bongsudae — the central Joseon Dynasty signal-fire station where five stone hearths received nationwide alerts.',
          'One lit beacon meant peace across the realm; up to five flames warned the royal palace of urgent frontier news.'
        ]
      },
      {
        id: 'cable_car',
        name: 'Cable Car Station',
        x: 804,
        y: 550,
        radius: 46,
        pages: [
          'Namsan Cable Car Summit Terminal — gliding smoothly above the pine canopy since 1962.',
          'Two counterbalanced cabins travel steadily between this boarding concourse and the foothills of Myeong-dong.'
        ]
      },
      {
        id: 'fortress',
        name: 'Hanyangdoseong Fortress Trail',
        x: 282,
        y: 520,
        radius: 52,
        pages: [
          'Hanyangdoseong — the historic Seoul City Wall — winds along the steep pine-and-granite ridges of Mount Namsan.',
          'Hand-hewn granite blocks and crenellated parapets have guarded the capital for more than six centuries.'
        ]
      },
      {
        id: 'mineral_spring',
        name: 'Namsan Mineral Spring & Forest Gym',
        x: 146,
        y: 646,
        radius: 44,
        pages: [
          'Cool mountain water trickles from a carved bamboo spout beside Namsan\'s beloved outdoor forest gym (sanseujang).',
          'Local hikers stop here at dawn and dusk to stretch on the pull-up bars before tackling the fortress trail.'
        ]
      },
      {
        id: 'fortress_cat',
        name: 'Namsan Fortress Cat',
        x: 266,
        y: 590,
        radius: 34,
        pages: [
          'Mrrrow~ A plump tabby cat perches calmly atop the warm granite fortress stones, watching the sunset over Haebangchon.',
          'Regular hikers say this cat has ruled the south-west Namsan wall longer than anyone can remember.'
        ]
      },
      {
        id: 'plaza_busker',
        name: 'Summit Acoustic Busker',
        x: 648,
        y: 498,
        radius: 36,
        pages: [
          'Gentle acoustic guitar chords drift across Palgakjeong Square as twilight settles over the Han River.',
          'Travelers pause by the open guitar case to enjoy a warm sunset serenade high above Seoul.'
        ]
      },
      {
        id: 'bus_stop',
        name: 'Namsan Bus Stop (01A / 01B)',
        x: 468,
        y: 574,
        radius: 44,
        pages: [
          'Namsan Circular Electric Bus Terminal (01A / 01B) — connecting Chungmuro, Myeong-dong, and Namsan Library to the summit.',
          'Over a dozen evening travelers wait patiently in line as yellow-green electric shuttle buses climb and descend the winding mountain loop.'
        ]
      }
    ],

    // 18 Lively NPCs (strolling, couples taking photos with camera flash, shoppers, hikers, guards)
    npcSpawns: [
      // Love Locks Deck (3 NPCs, including photographer with flash)
      {
        id: 'npc_photographer', skin: 1, x: 486, y: 468, dir: 'left', speed: 30, cameraFlash: true,
        waypoints: [{ x: 486, y: 468 }, { x: 522, y: 492 }, { x: 464, y: 472 }], pauseTime: 3.2
      },
      {
        id: 'npc_couple_a', skin: 2, x: 544, y: 444, dir: 'up', speed: 0,
        waypoints: [{ x: 544, y: 444 }], pauseTime: 4.0
      },
      {
        id: 'npc_couple_b', skin: 5, x: 560, y: 448, dir: 'up', speed: 0, cameraFlash: true,
        waypoints: [{ x: 560, y: 448 }], pauseTime: 4.0
      },
      // Central & Compact Plaza (5 NPCs)
      {
        id: 'npc_stroller_1', skin: 2, x: 642, y: 416, dir: 'right', speed: 38,
        waypoints: [{ x: 642, y: 416 }, { x: 754, y: 412 }, { x: 804, y: 446 }, { x: 714, y: 504 }, { x: 636, y: 486 }], pauseTime: 1.9
      },
      {
        id: 'npc_plaza_2', skin: 7, x: 616, y: 524, dir: 'up', speed: 34,
        waypoints: [{ x: 616, y: 524 }, { x: 668, y: 546 }, { x: 716, y: 528 }, { x: 652, y: 504 }], pauseTime: 2.4
      },
      {
        id: 'npc_plaza_3', skin: 3, x: 774, y: 442, dir: 'left', speed: 34,
        waypoints: [{ x: 774, y: 442 }, { x: 834, y: 422 }, { x: 776, y: 472 }], pauseTime: 2.2
      },
      {
        id: 'npc_plaza_4', skin: 8, x: 616, y: 404, dir: 'down', speed: 32,
        waypoints: [{ x: 616, y: 404 }, { x: 678, y: 392 }, { x: 716, y: 418 }], pauseTime: 2.6
      },
      {
        id: 'npc_plaza_5', skin: 4, x: 670, y: 542, dir: 'left', speed: 32,
        waypoints: [{ x: 670, y: 542 }, { x: 712, y: 514 }, { x: 668, y: 512 }], pauseTime: 2.1
      },
      // 24H Convenience Store, Tower Courtyard & Compact NE Palgakjeong Terrace (4 NPCs)
      {
        id: 'npc_conv_1', skin: 3, x: 634, y: 388, dir: 'up', speed: 30,
        waypoints: [{ x: 634, y: 388 }, { x: 692, y: 404 }, { x: 676, y: 384 }], pauseTime: 2.9
      },
      {
        id: 'npc_courtyard', skin: 6, x: 768, y: 414, dir: 'down', speed: 32,
        waypoints: [{ x: 768, y: 414 }, { x: 826, y: 418 }, { x: 794, y: 406 }], pauseTime: 2.5
      },
      {
        id: 'npc_kiosk_1', skin: 7, x: 876, y: 436, dir: 'up', speed: 26,
        waypoints: [{ x: 876, y: 436 }, { x: 924, y: 428 }, { x: 856, y: 442 }], pauseTime: 2.8
      },
      {
        id: 'npc_cafe', skin: 8, x: 846, y: 422, dir: 'right', speed: 32,
        waypoints: [{ x: 846, y: 422 }, { x: 882, y: 434 }, { x: 830, y: 442 }], pauseTime: 2.1
      },
      // Compact Beacon Mounds Overlook (2 NPCs)
      {
        id: 'npc_beacon_1', skin: 6, x: 916, y: 502, dir: 'up', speed: 26,
        waypoints: [{ x: 916, y: 502 }, { x: 944, y: 496 }, { x: 880, y: 504 }], pauseTime: 3.0
      },
      {
        id: 'npc_beacon_2', skin: 1, x: 876, y: 504, dir: 'right', speed: 28, cameraFlash: true,
        waypoints: [{ x: 876, y: 504 }, { x: 924, y: 500 }, { x: 866, y: 504 }], pauseTime: 2.7
      },
      // Cable Car Concourse & Grand Stairs (2 NPCs)
      {
        id: 'npc_stairs_1', skin: 5, x: 856, y: 602, dir: 'down', speed: 32,
        waypoints: [{ x: 856, y: 602 }, { x: 908, y: 694 }, { x: 848, y: 590 }], pauseTime: 1.8
      },
      {
        id: 'npc_stairs_2', skin: 4, x: 642, y: 590, dir: 'up', speed: 30,
        waypoints: [{ x: 642, y: 590 }, { x: 664, y: 556 }, { x: 608, y: 634 }, { x: 556, y: 584 }], pauseTime: 1.6
      },
      // Hanyangdoseong Trails & NE Overlook (2 NPCs)
      {
        id: 'npc_hiker', skin: 4, x: 274, y: 562, dir: 'up', speed: 38,
        waypoints: [{ x: 274, y: 562 }, { x: 304, y: 468 }, { x: 368, y: 416 }, { x: 282, y: 626 }], pauseTime: 1.5
      },
      {
        id: 'npc_east_walker', skin: 5, x: 918, y: 428, dir: 'right', speed: 28,
        waypoints: [{ x: 918, y: 428 }, { x: 948, y: 396 }, { x: 896, y: 438 }], pauseTime: 2.2
      },
      // Additional Plaza Crowd, Acoustic Busker & Mineral Spring Hikers
      {
        id: 'npc_busker', skin: 7, x: 644, y: 496, dir: 'down', speed: 0, isBusker: true,
        waypoints: [{ x: 644, y: 496 }], pauseTime: 5.0
      },
      {
        id: 'npc_busker_fan1', skin: 2, x: 636, y: 512, dir: 'up', speed: 0,
        waypoints: [{ x: 636, y: 512 }], pauseTime: 5.0
      },
      {
        id: 'npc_busker_fan2', skin: 8, x: 672, y: 514, dir: 'left', speed: 0,
        waypoints: [{ x: 672, y: 514 }], pauseTime: 5.0
      },
      {
        id: 'npc_pavilion_guest', skin: 3, x: 896, y: 434, dir: 'up', speed: 26,
        waypoints: [{ x: 896, y: 434 }, { x: 924, y: 426 }, { x: 874, y: 434 }], pauseTime: 2.7
      },
      {
        id: 'npc_photo_couple', skin: 7, x: 602, y: 534, dir: 'up', speed: 0, cameraFlash: true,
        waypoints: [{ x: 602, y: 534 }], pauseTime: 4.0
      },
      {
        id: 'npc_conv_shopper2', skin: 5, x: 678, y: 396, dir: 'left', speed: 30,
        waypoints: [{ x: 678, y: 396 }, { x: 628, y: 396 }, { x: 702, y: 408 }], pauseTime: 2.4
      },
      {
        id: 'npc_kiosk_guest2', skin: 2, x: 714, y: 494, dir: 'up', speed: 26,
        waypoints: [{ x: 714, y: 494 }, { x: 744, y: 494 }, { x: 690, y: 496 }], pauseTime: 2.8
      },
      {
        id: 'npc_plaza_jogger', skin: 1, x: 688, y: 422, dir: 'right', speed: 44,
        waypoints: [{ x: 688, y: 422 }, { x: 836, y: 416 }, { x: 804, y: 468 }, { x: 712, y: 532 }, { x: 564, y: 466 }], pauseTime: 1.0
      },
      {
        id: 'npc_spring_hiker', skin: 4, x: 162, y: 646, dir: 'left', speed: 28,
        waypoints: [{ x: 162, y: 646 }, { x: 126, y: 648 }, { x: 196, y: 644 }], pauseTime: 2.6
      },
      // 12 Bus Stop Waiting Passengers
      { id: 'npc_bus_q1',  skin: 1, x: 400, y: 572, dir: 'down',  speed: 0, waypoints: [{ x: 400, y: 572 }], pauseTime: 5 },
      { id: 'npc_bus_q2',  skin: 2, x: 414, y: 574, dir: 'down',  speed: 0, waypoints: [{ x: 414, y: 574 }], pauseTime: 5 },
      { id: 'npc_bus_q3',  skin: 5, x: 428, y: 572, dir: 'down',  speed: 0, waypoints: [{ x: 428, y: 572 }], pauseTime: 5 },
      { id: 'npc_bus_q4',  skin: 3, x: 442, y: 575, dir: 'down',  speed: 0, waypoints: [{ x: 442, y: 575 }], pauseTime: 5 },
      { id: 'npc_bus_q5',  skin: 7, x: 456, y: 573, dir: 'down',  speed: 0, waypoints: [{ x: 456, y: 573 }], pauseTime: 5 },
      { id: 'npc_bus_q6',  skin: 8, x: 470, y: 575, dir: 'down',  speed: 0, waypoints: [{ x: 470, y: 575 }], pauseTime: 5 },
      { id: 'npc_bus_q7',  skin: 6, x: 484, y: 573, dir: 'down',  speed: 0, waypoints: [{ x: 484, y: 573 }], pauseTime: 5 },
      { id: 'npc_bus_q8',  skin: 4, x: 498, y: 576, dir: 'down',  speed: 0, waypoints: [{ x: 498, y: 576 }], pauseTime: 5 },
      { id: 'npc_bus_q9',  skin: 2, x: 512, y: 574, dir: 'left',  speed: 0, waypoints: [{ x: 512, y: 574 }], pauseTime: 5 },
      { id: 'npc_bus_q10', skin: 5, x: 526, y: 576, dir: 'down',  speed: 0, waypoints: [{ x: 526, y: 576 }], pauseTime: 5 },
      { id: 'npc_bus_q11', skin: 1, x: 434, y: 562, dir: 'down',  speed: 0, waypoints: [{ x: 434, y: 562 }], pauseTime: 5 },
      {
        id: 'npc_bus_q12', skin: 7, x: 540, y: 578, dir: 'left', speed: 24,
        waypoints: [{ x: 540, y: 578 }, { x: 586, y: 616 }, { x: 540, y: 578 }], pauseTime: 3.0
      },
      // +20 Compact Namsan Tower, NE Palgakjeong & Summit Plaza Crowd NPCs (all strictly inside red-line plaza!)
      { id: 'npc_nt_1',  skin: 1, x: 742, y: 412, dir: 'up',    speed: 30, cameraFlash: true, waypoints: [{ x: 742, y: 412 }, { x: 786, y: 414 }, { x: 718, y: 418 }], pauseTime: 2.5 },
      { id: 'npc_nt_2',  skin: 2, x: 794, y: 408, dir: 'up',    speed: 0,  waypoints: [{ x: 794, y: 408 }], pauseTime: 4.0 },
      { id: 'npc_nt_3',  skin: 3, x: 856, y: 382, dir: 'left',  speed: 26, waypoints: [{ x: 856, y: 382 }, { x: 866, y: 402 }, { x: 846, y: 396 }], pauseTime: 2.2 },
      { id: 'npc_nt_4',  skin: 5, x: 874, y: 432, dir: 'down',  speed: 26, waypoints: [{ x: 874, y: 432 }, { x: 912, y: 434 }, { x: 852, y: 432 }], pauseTime: 2.8 },
      { id: 'npc_nt_5',  skin: 7, x: 904, y: 436, dir: 'left',  speed: 26, waypoints: [{ x: 904, y: 436 }, { x: 938, y: 408 }, { x: 882, y: 444 }], pauseTime: 2.1 },
      { id: 'npc_nt_6',  skin: 8, x: 952, y: 412, dir: 'up',    speed: 0,  cameraFlash: true, waypoints: [{ x: 952, y: 412 }], pauseTime: 4.5 },
      { id: 'npc_nt_7',  skin: 6, x: 822, y: 432, dir: 'right', speed: 30, waypoints: [{ x: 822, y: 432 }, { x: 856, y: 432 }, { x: 816, y: 468 }, { x: 788, y: 446 }], pauseTime: 1.9 },
      { id: 'npc_nt_8',  skin: 4, x: 744, y: 488, dir: 'left',  speed: 28, waypoints: [{ x: 744, y: 488 }, { x: 722, y: 496 }, { x: 782, y: 484 }], pauseTime: 2.4 },
      { id: 'npc_nt_9',  skin: 1, x: 712, y: 526, dir: 'up',    speed: 28, waypoints: [{ x: 712, y: 526 }, { x: 708, y: 548 }, { x: 750, y: 530 }], pauseTime: 2.3 },
      { id: 'npc_nt_10', skin: 2, x: 694, y: 492, dir: 'up',    speed: 0,  waypoints: [{ x: 694, y: 492 }], pauseTime: 4.0 },
      { id: 'npc_nt_11', skin: 5, x: 714, y: 416, dir: 'down',  speed: 32, waypoints: [{ x: 714, y: 416 }, { x: 668, y: 406 }, { x: 642, y: 426 }], pauseTime: 2.0 },
      { id: 'npc_nt_12', skin: 7, x: 678, y: 454, dir: 'right', speed: 0,  waypoints: [{ x: 678, y: 454 }], pauseTime: 4.0 },
      { id: 'npc_nt_13', skin: 3, x: 608, y: 402, dir: 'right', speed: 30, waypoints: [{ x: 608, y: 402 }, { x: 638, y: 396 }, { x: 622, y: 414 }], pauseTime: 2.4 },
      { id: 'npc_nt_14', skin: 8, x: 636, y: 402, dir: 'right', speed: 26, waypoints: [{ x: 636, y: 402 }, { x: 684, y: 398 }, { x: 624, y: 404 }], pauseTime: 2.7 },
      { id: 'npc_nt_15', skin: 1, x: 576, y: 418, dir: 'left',  speed: 30, cameraFlash: true, waypoints: [{ x: 576, y: 418 }, { x: 518, y: 446 }, { x: 586, y: 454 }], pauseTime: 2.6 },
      { id: 'npc_nt_16', skin: 2, x: 458, y: 472, dir: 'left',  speed: 0,  waypoints: [{ x: 458, y: 472 }], pauseTime: 4.0 },
      { id: 'npc_nt_17', skin: 4, x: 526, y: 502, dir: 'up',    speed: 30, waypoints: [{ x: 526, y: 502 }, { x: 574, y: 518 }, { x: 506, y: 490 }], pauseTime: 2.5 },
      { id: 'npc_nt_18', skin: 6, x: 654, y: 552, dir: 'right', speed: 30, waypoints: [{ x: 654, y: 552 }, { x: 696, y: 562 }, { x: 676, y: 530 }], pauseTime: 2.2 },
      { id: 'npc_nt_19', skin: 5, x: 774, y: 546, dir: 'up',    speed: 26, waypoints: [{ x: 774, y: 546 }, { x: 816, y: 542 }, { x: 756, y: 554 }], pauseTime: 2.6 },
      { id: 'npc_nt_20', skin: 3, x: 896, y: 503, dir: 'up',    speed: 26, waypoints: [{ x: 896, y: 503 }, { x: 934, y: 498 }, { x: 870, y: 502 }], pauseTime: 2.8 },
      // 7 NPCs sitting & gathering on the Relocated Stone Steps Terrace & Lower Landing Plaza!
      { id: 'npc_step_1', skin: 2, x: 774, y: 560, dir: 'down',  speed: 0, waypoints: [{ x: 774, y: 560 }], pauseTime: 5 },
      { id: 'npc_step_2', skin: 5, x: 790, y: 556, dir: 'down',  speed: 0, waypoints: [{ x: 790, y: 556 }], pauseTime: 5 },
      { id: 'npc_step_3', skin: 7, x: 810, y: 550, dir: 'down',  speed: 0, waypoints: [{ x: 810, y: 550 }], pauseTime: 5 },
      { id: 'npc_step_4', skin: 1, x: 786, y: 586, dir: 'right', speed: 0, waypoints: [{ x: 786, y: 586 }], pauseTime: 5 },
      { id: 'npc_step_5', skin: 8, x: 804, y: 588, dir: 'left',  speed: 0, waypoints: [{ x: 804, y: 588 }], pauseTime: 5 },
      { id: 'npc_step_6', skin: 3, x: 834, y: 576, dir: 'down',  speed: 24, waypoints: [{ x: 834, y: 576 }, { x: 856, y: 590 }, { x: 818, y: 594 }], pauseTime: 2.6 },
      { id: 'npc_step_7', skin: 4, x: 850, y: 562, dir: 'left',  speed: 0, waypoints: [{ x: 850, y: 562 }], pauseTime: 5 },
      // +10 Hikers & Park Strollers Walking Namsan Park Trails, Library & Stairs!
      { id: 'npc_trail_1',  skin: 4, x: 246, y: 702, dir: 'up',    speed: 32, waypoints: [{ x: 246, y: 702 }, { x: 274, y: 644 }, { x: 292, y: 602 }, { x: 330, y: 564 }, { x: 346, y: 468 }], pauseTime: 1.4 },
      { id: 'npc_trail_2',  skin: 1, x: 288, y: 604, dir: 'right', speed: 28, waypoints: [{ x: 288, y: 604 }, { x: 348, y: 618 }, { x: 432, y: 624 }, { x: 496, y: 638 }], pauseTime: 1.8 },
      { id: 'npc_trail_3',  skin: 5, x: 356, y: 622, dir: 'down',  speed: 26, waypoints: [{ x: 356, y: 622 }, { x: 356, y: 692 }, { x: 332, y: 712 }, { x: 356, y: 622 }], pauseTime: 1.6 },
      { id: 'npc_trail_4',  skin: 2, x: 332, y: 554, dir: 'up',    speed: 30, waypoints: [{ x: 332, y: 554 }, { x: 346, y: 466 }, { x: 386, y: 462 }, { x: 346, y: 466 }], pauseTime: 1.5 },
      { id: 'npc_trail_5',  skin: 7, x: 422, y: 622, dir: 'down',  speed: 0,  waypoints: [{ x: 422, y: 622 }], pauseTime: 4.0 },
      { id: 'npc_trail_6',  skin: 3, x: 386, y: 462, dir: 'right', speed: 28, waypoints: [{ x: 386, y: 462 }, { x: 418, y: 472 }, { x: 352, y: 462 }], pauseTime: 1.8 },
      { id: 'npc_trail_7',  skin: 8, x: 282, y: 658, dir: 'right', speed: 26, waypoints: [{ x: 282, y: 658 }, { x: 292, y: 604 }, { x: 342, y: 616 }, { x: 274, y: 658 }], pauseTime: 2.0 },
      { id: 'npc_trail_8',  skin: 4, x: 616, y: 626, dir: 'up', speed: 30, waypoints: [{ x: 616, y: 626 }, { x: 664, y: 560 }, { x: 604, y: 634 }, { x: 558, y: 586 }], pauseTime: 1.4 },
      { id: 'npc_trail_9',  skin: 5, x: 652, y: 576, dir: 'down', speed: 28, waypoints: [{ x: 652, y: 576 }, { x: 608, y: 634 }, { x: 568, y: 596 }, { x: 662, y: 558 }], pauseTime: 1.5 },
      { id: 'npc_trail_10', skin: 1, x: 904, y: 694, dir: 'up', speed: 33, waypoints: [{ x: 904, y: 694 }, { x: 852, y: 594 }, { x: 882, y: 650 }], pauseTime: 1.4 }
    ],

    // Two detailed pixel cable cars gliding from relocated SE station across expanded Myeong-dong
    cableCars: [
      { id: 'cable_car_upper', ax: 854, ay: 498, bx: 1266, by: 360, phase: 0.20, speed: 0.075 },
      { id: 'cable_car_lower', ax: 848, ay: 520, bx: 1266, by: 668, phase: 0.72, speed: 0.068 }
    ],

    // Softly flickering warm plaza lantern streetlamps (synced to compact red-line plaza)
    streetlights: [
      { x: 440, y: 444 },
      { x: 544, y: 396 },
      { x: 682, y: 368 },
      { x: 852, y: 356 },
      { x: 702, y: 548 },
      { x: 768, y: 506 },
      { x: 936, y: 398 }
    ],

    // Animated Han River ferries
    ferries: [
      { x: 210, y: 314, dir: 1,  speed: 8.5, minX: 118, maxX: 590 },
      { x: 486, y: 282, dir: -1, speed: 7.2, minX: 365, maxX: 615 }
    ],
    stoneLanterns: [
      { x: 286, y: 582 },
      { x: 344, y: 642 },
      { x: 382, y: 458 },
      { x: 266, y: 668 }
    ],
    cats: [
      { x: 284, y: 616, col: '#c98a4b', stripe: '#6e4320' },
      { x: 360, y: 626, col: '#dfd5c5', stripe: '#6e6358' }
    ],

    // Drifting sunset birds
    birds: [
      { x: 140, y: 92,  speed: 17.0, amp: 4.2, phase: 0.0 },
      { x: 310, y: 66,  speed: 14.5, amp: 3.6, phase: 1.4 },
      { x: 495, y: 116, speed: 18.2, amp: 4.8, phase: 2.9 },
      { x: 670, y: 84,  speed: 15.6, amp: 3.4, phase: 4.1 },
      { x: 810, y: 126, speed: 16.0, amp: 4.0, phase: 5.3 },
      { x: 1120, y: 68, speed: 13.8, amp: 3.2, phase: 2.1 }
    ],

    // Spatial exclusion regions auto-registered into SceneComposer's RegionMask
    regions: [
      {
        tag: 'water',
        polygon: [[0, 236], [760, 236], [760, 244], [500, 358], [0, 358]]
      },
      {
        tag: 'plaza',
        polygon: [
          [428, 464], [632, 352], [688, 326], [848, 336],
          [972, 384], [916, 444], [818, 502], [702, 578]
        ]
      },
      {
        tag: 'plaza',
        polygon: [[426, 466], [702, 582], [702, 626], [426, 506]]
      },
      {
        tag: 'plaza',
        polygon: [[828, 588], [878, 588], [944, 720], [888, 720]]
      },
      {
        tag: 'road',
        rect: [376, 540, 186, 62]
      },
      {
        tag: 'road',
        polygon: [
          [314, 424], [356, 412], [382, 456], [386, 546],
          [402, 574], [546, 588], [574, 650], [556, 720],
          [514, 720], [532, 654], [514, 618], [412, 616],
          [356, 608], [334, 558], [338, 496], [334, 454]
        ]
      },
      {
        tag: 'building',
        polygon: [[0, 424], [292, 424], [286, 514], [264, 586], [234, 636], [134, 646], [0, 598]]
      },
      {
        tag: 'road',
        polygon: [
          [0, 588], [120, 636], [192, 640], [236, 612], [292, 486],
          [372, 380], [504, 344], [504, 372], [386, 408], [316, 500],
          [260, 634], [194, 668], [112, 664], [0, 618]
        ]
      },
      {
        tag: 'building',
        rect: [378, 398, 86, 62]
      },
      {
        tag: 'building',
        rect: [842, 238, 222, 94]
      },
      {
        tag: 'road',
        polygon: [[1008, 320], [1280, 320], [1280, 720], [954, 720], [976, 548], [1008, 392]]
      }
    ],

    // Declarative Zero-GC live effects powered by PixelCity.EffectsKit
    effects: {
      outline: '#16110e',

      trafficLanes: [
        { ax: 354, ay: 240, bx: 298, by: 352, count: 4, speed: 0.14,  col: '#fce39d', w: 2, h: 1 },
        { ax: 294, ay: 352, bx: 350, by: 240, count: 4, speed: 0.12,  col: '#e06954', w: 2, h: 1 },
        { ax: 0,   ay: 362, bx: 590, by: 362, count: 8, speed: 0.09,  col: '#fce39d', w: 2, h: 1 },
        { ax: 590, ay: 365, bx: 0,   by: 365, count: 7, speed: 0.08,  col: '#de6552', w: 2, h: 1 },
        { ax: 0,    ay: 227, bx: 1278, by: 227, count: 9, speed: 0.036, col: '#fce39d', w: 3, h: 1 },
        { ax: 1278, ay: 229, bx: 0,    by: 229, count: 9, speed: 0.033, col: '#e06954', w: 3, h: 1 }
      ],

      pathVehicles: [
        // Sowol-ro Seoul Blue Trunk Bus ('B' trunk bus — driving full south-curved Sowol-ro)
        {
          style: 'bus',
          compact: true,
          count: 1,
          speed: 0.036,
          useSegmentSampling: false,
          points: [
            [0, 602], [54, 624], [118, 650], [192, 654], [246, 622],
            [278, 558], [304, 492], [338, 428], [376, 394], [432, 368], [496, 358]
          ],
          color: '#2f6ea8',
          roofHighlight: '#5596d4',
          lowerShade: '#1d4a75',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        // Sowol-ro oncoming Seoul Blue Trunk Bus heading downhill
        {
          style: 'bus',
          compact: true,
          count: 1,
          speed: 0.033,
          phaseOffset: 0.52,
          reverse: true,
          useSegmentSampling: false,
          points: [
            [0, 602], [54, 624], [118, 650], [192, 654], [246, 622],
            [278, 558], [304, 492], [338, 428], [376, 394], [432, 368], [496, 358]
          ],
          color: '#2f6ea8',
          roofHighlight: '#5596d4',
          lowerShade: '#1d4a75',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        {
          style: 'car',
          count: 1,
          speed: 0.058,
          phaseOffset: 0.22,
          reverse: true,
          useSegmentSampling: false,
          points: [
            [0, 602], [54, 624], [118, 650], [192, 654], [246, 622],
            [278, 558], [304, 492], [338, 428], [376, 394], [432, 368], [496, 358]
          ],
          colors: ['#c9644f', '#d6cbb8'],
          headlightColor: '#ffe599'
        },
        // Namsan Circular Road — Seoul Green Bus ('G' circular shuttle, compact size matching Blue Bus)
        {
          style: 'bus',
          compact: true,
          count: 2,
          duration: 18,
          spacing: 0.5,
          useSegmentSampling: false,
          stopWindow: [0.48, 0.64],
          stopAt: 0.606,
          points: [
            [340, 424], [358, 454], [362, 502], [356, 552],
            [374, 588], [418, 594], [472, 594], [530, 606], [552, 654], [534, 720]
          ],
          color: '#388e3c',
          roofHighlight: '#62bd5c',
          lowerShade: '#215c27',
          roofPodColor: '#48a346',
          roofPodHighlight: '#7ad46e',
          badgeLetter: 'G',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#f7e1a1',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        // Seoul Station <-> Expanded Myeong-dong West Avenue Blue Trunk Bus ('B')
        {
          style: 'bus',
          compact: true,
          count: 1,
          speed: 0.032,
          phaseOffset: 0.14,
          useSegmentSampling: false,
          points: [
            [854, 325], [964, 325], [1018, 332], [1020, 392],
            [1004, 470], [988, 548], [974, 626], [970, 700], [1280, 700]
          ],
          color: '#2f6ea8',
          roofHighlight: '#5596d4',
          lowerShade: '#1d4a75',
          roofPodColor: '#ebe4d5',
          roofPodHighlight: '#fffbf0',
          badgeLetter: 'B',
          badgeBg: '#f5f0e4',
          plateColor: '#e6b842',
          windowColor: '#fae09e',
          windshieldColor: '#8ec2c4',
          headlightColor: '#fff8de'
        },
        // Seoul Station -> DDP Front -> Central Myeong-dong Spine -> Mid Cross-Avenue Taxi/Car
        {
          style: 'car',
          count: 2,
          speed: 0.044,
          phaseOffset: 0.35,
          useSegmentSampling: false,
          points: [
            [854, 325], [1082, 325], [1116, 354], [1116, 392],
            [1116, 548], [1280, 548]
          ],
          colors: ['#e07a38', '#d6cbb8'],
          headlightColor: '#ffe599'
        },
        // Toegye-ro Main Boulevard -> Central Spine -> Upper Cross-Street Return Car
        {
          style: 'car',
          count: 2,
          speed: 0.048,
          phaseOffset: 0.65,
          useSegmentSampling: false,
          points: [
            [1280, 700], [1116, 700], [1116, 548], [1116, 392], [1280, 392]
          ],
          colors: ['#d4d8dc', '#c9644f'],
          headlightColor: '#ffe599'
        }
      ],

      crowdStreams: [
        // Continuous 1280px North-bank Han River Promenade
        {
          layer: 'behind',
          scale: 'mini',
          count: 50,
          minX: 12,
          maxX: 1272,
          baseY: 235,
          spreadY: 2,
          minSpeed: 6,
          speedStep: 2.5,
          speedBuckets: 5,
          coats: ['#e8c468', '#d96f5b', '#74bfb8', '#f2e4c4', '#e08ca6', '#8eb56c', '#6e8ea0']
        },
        // Myeong-dong Band 1 (Upper 1st Street)
        {
          layer: 'above',
          scale: 'medium',
          count: 18,
          minX: 1130,
          maxX: 1274,
          baseY: 384,
          spreadY: 18,
          seed: 3,
          minSpeed: 9,
          speedStep: 2.8,
          speedBuckets: 5
        },
        // Myeong-dong Band 2 (Expanded West & East Street-Food Avenue + standing shoppers at all 8 stalls!)
        {
          layer: 'above',
          scale: 'medium',
          count: 46,
          minX: 1004,
          maxX: 1274,
          baseY: 504,
          spreadY: 32,
          seed: 11,
          minSpeed: 9,
          speedStep: 2.8,
          speedBuckets: 5,
          staticPoints: [
            [1014, 497], [1022, 499],
            [1044, 497], [1052, 499],
            [1074, 497], [1082, 499],
            [1138, 497], [1146, 499],
            [1168, 497], [1176, 499],
            [1198, 497], [1206, 499],
            [1228, 497], [1236, 499],
            [1258, 497], [1266, 499]
          ]
        },
        // Myeong-dong Band 3 (Expanded Station Boulevard Sidewalk x: 988..1274)
        {
          layer: 'above',
          scale: 'medium',
          count: 34,
          minX: 988,
          maxX: 1274,
          baseY: 646,
          spreadY: 28,
          seed: 29,
          minSpeed: 9,
          speedStep: 2.8,
          speedBuckets: 5
        },
        // Itaewon-ro evening strollers
        {
          layer: 'above',
          scale: 'small',
          count: 10,
          minX: 6,
          maxX: 312,
          baseY: 414,
          spreadY: 2,
          seed: 0,
          minSpeed: 8,
          speedStep: 2.2,
          speedBuckets: 4,
          coats: ['#e8c468', '#d96b57', '#6cb0ad', '#f2e0c2', '#c97892', '#82a358', '#6b8594']
        },
        // Itaewon Global Village Festival — Bustling Upper Booth Promenade Crowd (~80% density)
        {
          layer: 'above',
          scale: 'small',
          count: 19,
          minX: 6,
          maxX: 274,
          baseY: 452,
          spreadY: 2,
          seed: 10,
          minSpeed: 7,
          speedStep: 2.2,
          speedBuckets: 4,
          coats: ['#e8c468', '#d96b57', '#6cb0ad', '#f2e0c2', '#c97892', '#82a358', '#5b7db8']
        },
        // Itaewon Global Village Festival — Lower Tasting Promenade Crowd (~80% density)
        {
          layer: 'above',
          scale: 'small',
          count: 18,
          minX: 6,
          maxX: 270,
          baseY: 473,
          spreadY: 2,
          seed: 17,
          minSpeed: 6.5,
          speedStep: 2.0,
          speedBuckets: 4,
          coats: ['#e8c468', '#d96b57', '#6cb0ad', '#f2e0c2', '#c97892', '#82a358', '#5b7db8']
        },
        // Itaewon Global Village Festival — Left & Right Plaza Strollers (~80% density, framing central "ITAEWON")
        {
          layer: 'above',
          scale: 'small',
          count: 8,
          minX: 8,
          maxX: 88,
          baseY: 462,
          spreadY: 4,
          seed: 24,
          minSpeed: 6.5,
          speedStep: 2.0,
          speedBuckets: 3,
          coats: ['#e8c468', '#d96b57', '#6cb0ad', '#f2e0c2', '#c97892', '#82a358', '#5b7db8']
        },
        {
          layer: 'above',
          scale: 'small',
          count: 8,
          minX: 196,
          maxX: 274,
          baseY: 462,
          spreadY: 4,
          seed: 31,
          minSpeed: 6.5,
          speedStep: 2.0,
          speedBuckets: 3,
          coats: ['#e8c468', '#d96b57', '#6cb0ad', '#f2e0c2', '#c97892', '#82a358', '#5b7db8']
        }
      ],

      watercraft: [
        // Classic Sailboats / Yachts (in open Han River lanes, clear of floating festival deck)
        { type: 'yacht',       x: 62,  y: 258, dir: 1,  speed: 3.6,  minX: 18,  maxX: 118, col: '#ebe4d8', accentCol: '#456b73' },
        { type: 'yacht',       x: 404, y: 274, dir: 1,  speed: 3.8,  minX: 358, maxX: 462, col: '#ebe4d8', accentCol: '#bd4e3a' },
        { type: 'yacht',       x: 562, y: 282, dir: -1, speed: 4.2,  minX: 498, maxX: 642, col: '#f5e1be', accentCol: '#5eb0b5' },

        // Iconic Han River Pedal Duck Boats (5 boats across Sebitseom & Banpo bays)
        { type: 'duckBoat',    x: 168, y: 318, dir: 1,  speed: 3.2,  minX: 132, maxX: 284, col: '#f7f0dc', shadeCol: '#cfc4ab', accentCol: '#e06a3b', riderCol: '#d96452', riderCol2: '#5eb0b5' },
        { type: 'duckBoat',    x: 248, y: 332, dir: -1, speed: 2.9,  minX: 132, maxX: 280, col: '#fae08c', shadeCol: '#d6ae4b', accentCol: '#d95830', riderCol: '#456b73', riderCol2: '#f2e0c2' },
        { type: 'duckBoat',    x: 364, y: 318, dir: 1,  speed: 3.4,  minX: 332, maxX: 558, col: '#f7f0dc', shadeCol: '#cfc4ab', accentCol: '#e06a3b', riderCol: '#e8c468', riderCol2: '#d96452' },
        { type: 'duckBoat',    x: 534, y: 298, dir: -1, speed: 3.1,  minX: 498, maxX: 636, col: '#fae08c', shadeCol: '#d6ae4b', accentCol: '#d95830', riderCol: '#5eb0b5', riderCol2: '#f2e0c2' },
        { type: 'duckBoat',    x: 472, y: 332, dir: -1, speed: 3.0,  minX: 332, maxX: 540, col: '#f7f0dc', shadeCol: '#cfc4ab', accentCol: '#e06a3b', riderCol: '#c97892', riderCol2: '#82a358' },

        // Water-Leisure Enthusiasts: Kayaks, Stand-Up Paddleboards (SUP), Windsurfers & Jet Ski
        { type: 'kayak',       x: 42,  y: 326, dir: 1,  speed: 6.2,  minX: 16,  maxX: 92,  col: '#d96452', riderCol: '#e8c468' },
        { type: 'kayak',       x: 212, y: 310, dir: -1, speed: 5.8,  minX: 134, maxX: 288, col: '#e8b84c', riderCol: '#456b73' },
        { type: 'kayak',       x: 416, y: 325, dir: 1,  speed: 6.4,  minX: 330, maxX: 548, col: '#5eb0b5', riderCol: '#d96452' },

        { type: 'paddleboard', x: 74,  y: 339, dir: -1, speed: 3.5,  minX: 16,  maxX: 90,  col: '#5eb0b5', riderCol: '#f5e1be' },
        { type: 'paddleboard', x: 196, y: 338, dir: 1,  speed: 3.8,  minX: 132, maxX: 280, col: '#d96452', riderCol: '#ffe08f' },
        { type: 'paddleboard', x: 572, y: 312, dir: -1, speed: 3.6,  minX: 498, maxX: 622, col: '#e8c468', riderCol: '#456b73' },

        { type: 'windsurf',    x: 476, y: 276, dir: 1,  speed: 9.2,  minX: 368, maxX: 616, col: '#e8c468', sailCol: '#fff4da', accentCol: '#d96452', riderCol: '#2d4652' },
        { type: 'windsurf',    x: 598, y: 290, dir: -1, speed: 8.6,  minX: 500, maxX: 646, col: '#5eb0b5', sailCol: '#fae09e', accentCol: '#456b73', riderCol: '#bd4e3a' },

        { type: 'jetSki',      x: 520, y: 271, dir: 1,  speed: 14.5, minX: 368, maxX: 626, col: '#f5e1be', accentCol: '#bd4e3a', riderCol: '#e8c468' },

        // Hangang Park Riverside Cyclists
        { type: 'cyclist',     x: 40,  y: 355, dir: 1,  speed: 14.0, minX: 0,   maxX: 580, col: '#e8c468' },
        { type: 'cyclist',     x: 220, y: 356, dir: -1, speed: 12.5, minX: 0,   maxX: 580, col: '#d96f5b' },
        { type: 'cyclist',     x: 390, y: 355, dir: 1,  speed: 15.2, minX: 0,   maxX: 580, col: '#7ec4c0' },
        { type: 'cyclist',     x: 540, y: 356, dir: -1, speed: 13.0, minX: 0,   maxX: 580, col: '#f2e4c4' }
      ],

      fireworks: [
        { cx: 438, cy: 112, offset: 0.0,  col: '#ff5247', mid: '#ffd966', inner: '#ffffff', maxR: 44, glowCol: '#ff7056', reflectionY: 264 },
        { cx: 516, cy: 76,  offset: 0.55, col: '#ff5ea8', mid: '#80f5ee', inner: '#fff7d6', maxR: 50, glowCol: '#ff70b8', reflectionY: 271 },
        { cx: 682, cy: 96,  offset: 1.15, col: '#38dfd4', mid: '#ffe66d', inner: '#ffffff', maxR: 46, glowCol: '#54e8dc', reflectionY: 278 },
        { cx: 478, cy: 142, offset: 1.75, col: '#ff9b30', mid: '#fff08a', inner: '#ffffff', maxR: 38, glowCol: '#ffb048', reflectionY: 285 },
        { cx: 634, cy: 66,  offset: 2.30, col: '#b37dff', mid: '#ff96c5', inner: '#fff7e8', maxR: 48, glowCol: '#ba8aff', reflectionY: 264 },
        { cx: 734, cy: 124, offset: 2.85, col: '#ff6452', mid: '#ffe078', inner: '#ffffff', maxR: 42, glowCol: '#ff7460', reflectionY: 271 },
        { cx: 556, cy: 138, offset: 3.40, col: '#ffe047', mid: '#ff7066', inner: '#ffffff', maxR: 44, glowCol: '#ffe060', reflectionY: 278 },
        { cx: 706, cy: 78,  offset: 3.95, col: '#69e8a8', mid: '#fff280', inner: '#ffffff', maxR: 40, glowCol: '#74eeb0', reflectionY: 285 },
        { cx: 454, cy: 72,  offset: 4.35, col: '#ff70b8', mid: '#ffdf6b', inner: '#ffffff', maxR: 42, glowCol: '#ff7ec0', reflectionY: 264 }
      ],

      wordFireworks: {
        cx: 556,
        cy: 84,
        launchY: 268,
        duration: 7.4,
        scale: 4,
        charGap: 7,
        lineStep: 30,
        spaceWidth: 12,
        shows: [
          { lines: ['WELCOME TO', 'SEOUL'], main: '#ffe66d', edge: '#6e2314', hi: '#ffffff', halo: '#ff7a52' },
          { lines: ['HELLO', '@ SEOUL'],   main: '#ff7aa2', edge: '#5e1a36', hi: '#fff5e6', halo: '#7ef5eb' }
        ]
      },

      plane: { x: 90, y: 15, speed: 11.5 },

      driftingSprites: [
        { spriteKey: 'seoulDal', minX: 92, maxX: 326, baseY: 56, speedX: 0.095, speedY: 0.75, ampY: 6, layer: 'above' }
      ],

      beacons: [
        { x: 768, y: 50, speed: 3.4, phase: 0.0, coreSize: 4, glowSize: 10 },
        { x: 38,  y: 23, speed: 3.0, phase: 1.2, coreSize: 2, glowSize: 8 }
      ],

      mediaFacades: [
        {
          cx: 38,
          topY: 24,
          baseY: 235,
          topHalfW: 7,
          bottomHalfW: 22,
          bandStep: 8,
          bandH: 3,
          speed: 5.7,
          waveSpeed: 42,
          reflectionY: 244,
          reflectionW: 28
        }
      ],

      flickerLights: [
        // 7 Warm Plaza Lantern Streetlamps (synced to compact red-line plaza)
        { x: 440,  y: 444, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 0.0 },
        { x: 544,  y: 396, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 1.7 },
        { x: 682,  y: 368, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 3.4 },
        { x: 852,  y: 356, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 5.1 },
        { x: 702,  y: 548, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 6.8 },
        { x: 768,  y: 506, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 8.5 },
        { x: 936,  y: 398, w: 16, h: 14, baseAlpha: 0.20, amp: 0.08, speed: 4.0, phase: 10.2 },
        // 3 Seoul Station Forecourt Plaza Lamps + 4 Expanded Myeong-dong Intersection Lamps
        { x: 866,  y: 312, w: 12, h: 10, baseAlpha: 0.18, amp: 0.06, speed: 3.6, phase: 0.6 },
        { x: 948,  y: 312, w: 12, h: 10, baseAlpha: 0.18, amp: 0.06, speed: 3.6, phase: 2.3 },
        { x: 996,  y: 312, w: 12, h: 10, baseAlpha: 0.18, amp: 0.06, speed: 3.6, phase: 4.0 },
        { x: 1020, y: 392, w: 14, h: 12, baseAlpha: 0.18, amp: 0.06, speed: 3.8, phase: 1.1 },
        { x: 1116, y: 392, w: 14, h: 12, baseAlpha: 0.18, amp: 0.06, speed: 3.8, phase: 2.9 },
        { x: 988,  y: 548, w: 14, h: 12, baseAlpha: 0.18, amp: 0.06, speed: 3.8, phase: 4.7 },
        { x: 1116, y: 548, w: 14, h: 12, baseAlpha: 0.18, amp: 0.06, speed: 3.8, phase: 6.5 },
        // 4 Namsan Park, Namsan Library & Mineral Spring Stone Lanterns
        { x: 286, y: 578, w: 11, h: 9, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 0.0, innerCol: false },
        { x: 344, y: 638, w: 11, h: 9, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 2.1, innerCol: false },
        { x: 382, y: 454, w: 11, h: 9, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 4.2, innerCol: false },
        { x: 266, y: 664, w: 11, h: 9, baseAlpha: 0.20, amp: 0.07, speed: 3.8, phase: 6.3, innerCol: false }
      ]
    }
  };

  PixelCity.registerWorld('seoul', {
    id: 'seoul',
    name: 'Seoul',
    country: 'South Korea',
    title: 'Namsan & Seoul Panorama',
    defaultZoneName: 'Namsan Mountain',
    theme: null,
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null
  });
})(window);
