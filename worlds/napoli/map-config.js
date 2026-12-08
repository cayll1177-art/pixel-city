(function (global) {
  'use strict';

  var PixelCity = global.PixelCity = global.PixelCity || {};
  PixelCity.Worlds = PixelCity.Worlds || {};

  // Exact shared 1280x720 closed-loop Mediterranean Racing Championship track
  var RALLY_TRACK = [
    [ 530, 592, 'tarmac',      17, 'RACING SERVICE PARK',     'FLYING FINISH / 6 STRAIGHT',   'FINISH'],
    [ 605, 592, 'tarmac',      17, 'START PODIUM GATE',    '3-2-1 GO! FLAT PADDOCK 170',   'START'],
    [ 695, 592, 'tarmac',      17, 'SERVICE PADDOCK',      '6 RIGHT FAST KEEP CENTER',     ''],
    [ 780, 592, 'tarmac',      16, 'AUTOSTRADA RAMP',      '5 RIGHT ONTO SEA VIADUCT',     ''],
    [ 860, 618, 'tarmac',      16, 'AUTOSTRADA A3 WEST',   '6 LEFT FAST OVER VIADUCT',     ''],
    [ 970, 628, 'tarmac',      16, 'COASTAL VIADUCT',      'FLAT SEAFRONT STRAIGHT 210',   ''],
    [1052, 608, 'tarmac',      16, 'AUTOSTRADA A3 EAST',   '4 LEFT LONG APEX KERBS',       ''],
    [1106, 566, 'tarmac',      16, 'VALLEY JUNCTION',      '3 LEFT INTO LUSH VALLEY',      ''],
    [1128, 514, 'gravel',      15, 'VALLE FERRIERE ENTRY', '2 LEFT PAST WATCHTOWER',       ''],
    [1122, 486, 'dirt',        15, 'LIMONAIA TERRACE',     '3 LEFT LEMON PERGOLAS',        ''],
    [1050, 472, 'dirt',        15, 'WATERMILL HAIRPIN',    '1 RIGHT PAST MILLPOND', 'HAIRPIN'],
    [1032, 428, 'gravel',      15, 'CERTOSA CLOISTER',     '2 RIGHT MONASTERY WALL',          ''],
    [1190, 400, 'dirt',        15, 'CYPRESS HAIRPIN',      '1 LEFT VALLEY OVERLOOK',       'HAIRPIN'],
    [1208, 350, 'gravel',      15, 'SANCTUARY RIM',        '3 LEFT INTO PINE FOREST',      ''],
    [1125, 312, 'gravel',      14, 'MONTE FAITO GATE',     '2 RIGHT STEEP FOREST CLIMB',   ''],
    [1186, 272, 'gravel',      14, 'PINE SWITCHBACK',      '3 LEFT UMBRELLA PINES',        ''],
    [1154, 246, 'mud',         14, 'MUDDY HOLLOW',         '4 LEFT DEEP MUD WATERSPLASH',  'PUDDLE'],
    [1148, 212, 'gravel',      14, 'HIGH PINE RIDGE',      '2 LEFT SUMMIT CLIMB',          ''],
    [1122, 168, 'gravel',      14, 'VESUVIO OVERLOOK',     '4 LEFT PANORAMA RIDGE',        ''],
    [1094, 154, 'mud',         14, 'ALPINE SPRING MUD',    '5 LEFT SLIPPERY PUDDLES',      'PUDDLE'],
    [1060, 148, 'gravel',      14, 'RAVINE APPROACH',      '4 LEFT LINE UP BRIDGE',        ''],
    [1005, 152, 'wood_bridge', 14, 'WATERFALL BRIDGE',     'CAUTION NARROW TIMBER BRIDGE', 'BRIDGE'],
    [ 945, 159, 'gravel',      14, 'CREST APPROACH',       'KEEP MIDDLE OVER CREST!',      ''],
    [ 918, 161, 'gravel',      14, 'MONTE FAITO JUMP',     'BIG CREST JUMP 60!',           'JUMP'],
    [ 880, 169, 'gravel',      14, 'JUMP LANDING ZONE',    '4 LEFT FAST INTO TUNNEL',      ''],
    [ 838, 176, 'tunnel',      14, 'MOUNTAIN ROCK TUNNEL', 'TUNNEL 80 LIGHTS ON',          'TUNNEL'],
    [ 795, 178, 'gravel',      14, 'ROMAN VIA ENTRY',      '4 RIGHT ONTO ROMAN STONES',    ''],
    [ 735, 166, 'cobble',      14, 'TEMPLE OF APOLLO',     '4 LEFT VIA APPIA BASALT',      ''],
    [ 688, 170, 'cobble',      14, 'ACQUEDOTTO ROMANO',    'UNDER AQUEDUCT ARCHES!',       'AQUEDUCT'],
    [ 628, 198, 'cobble',      14, 'ROMAN AMPHITHEATER',   '2 LEFT SHARP PAST COLUMNS',    ''],
    [ 682, 244, 'cobble',      14, 'PORTA ANTICA GATE',    '3 RIGHT ENTER CENTRO STORICO', ''],
    [ 724, 268, 'cobble',      14, 'VIA DEI TRIBUNALI',    '2 RIGHT NARROW ALLEY!',        ''],
    [ 668, 276, 'cobble',      14, 'TORRE DELL OROLOGIO',  '3 RIGHT INTO DUOMO PIAZZA',    ''],
    [ 592, 272, 'cobble',      14, 'PIAZZA DEL DUOMO',     '4 RIGHT FOUNTAIN & CAFES',     ''],
    [ 532, 278, 'cobble',      14, 'TRATTORIA QUARTER',    '3 RIGHT UNDER BALCONIES',      ''],
    [ 492, 292, 'cobble',      14, 'VICOLO BUCATO ALLEY',  '1 RIGHT HAIRPIN LAUNDRY',      'HAIRPIN'],
    [ 474, 278, 'cobble',      14, 'CAMPANILE SQUARE',     '2 LEFT COBBLESTONE GATE',      ''],
    [ 456, 254, 'cobble',      14, 'WEST CITADEL ARCH',    '4 RIGHT INTO VINEYARDS',       ''],
    [ 418, 210, 'dirt',        14, 'CYPRESS COUNTRY LANE', '3 RIGHT STONE WALLS',          ''],
    [ 478, 160, 'gravel',      14, 'CANTINA WINERY',       '1 LEFT HAIRPIN OAK BARRELS',   'HAIRPIN'],
    [ 380, 150, 'dirt',        14, 'VIGNETO & OLIVETO',    '5 LEFT FAST SUNFLOWERS',       ''],
    [ 300, 192, 'dirt',        14, 'WINDMILL HILLTOP',     '2 LEFT LEMON ORCHARD',         ''],
    [ 338, 242, 'gravel',      14, 'MASSERIA SHEEP FARM',  '1 RIGHT ACUTE PASTURE',        'HAIRPIN'],
    [ 278, 252, 'dirt',        14, 'LIMONI TERRACE',       '3 RIGHT TO COAST CORNICE',     ''],
    [ 242, 182, 'tarmac',      14, 'AMALFI HIGH CORNICE',  '2 LEFT ONTO CLIFF TARMAC',     ''],
    [ 168, 178, 'tarmac',      14, 'POSITANO BELVEDERE',   '1 LEFT HAIRPIN SHEER CLIFF!',  'HAIRPIN'],
    [ 155, 215, 'tarmac',      14, 'CLIFF PARAPET UNO',    '2 LEFT HUG STONE GUARDRAIL',   ''],
    [ 228, 240, 'tarmac',      14, 'PASTEL VILLA TERRACE', '1 RIGHT HAIRPIN SWITCHBACK!',  'HAIRPIN'],
    [ 228, 275, 'tarmac',      14, 'BOUGAINVILLEA DROP',   '2 RIGHT INTO CLIFF TUNNEL',    ''],
    [ 162, 298, 'tunnel',      14, 'GROTTA AMALFI TUNNEL', 'CLIFF TUNNEL TO ARCH BRIDGE',  'TUNNEL'],
    [ 140, 338, 'tarmac',      14, 'FIORDO STONE BRIDGE',  '3 LEFT OVER COVE BEACH',       'BRIDGE'],
    [ 218, 370, 'tarmac',      14, 'LIMONCELLO TERRACES',  '1 RIGHT HAIRPIN VILLAS!',      'HAIRPIN'],
    [ 222, 410, 'tarmac',      14, 'LOWER CLIFF CORNICE',  '2 RIGHT SEA SPRAY DROP',       ''],
    [ 145, 438, 'tarmac',      14, 'CAPO COSTIERO',        '3 LEFT ENTER NATIONAL PARK',   ''],
    [ 115, 495, 'gravel',      14, 'PARCO NAZIONALE',      '4 LEFT ABOVE SEA ARCH',        ''],
    [ 125, 570, 'gravel',      14, 'CALA TURCHESE CAPE',   '3 LEFT SWEEP PAST FARO',       ''],
    [ 175, 618, 'tarmac',      14, 'FARO HEADLAND',        '2 LEFT LIGHTHOUSE POINT',      ''],
    [ 238, 582, 'tarmac',      15, 'PORTO WEST MOLE',      '4 RIGHT INTO FISHING HARBOR',  ''],
    [ 298, 572, 'cobble',      15, 'PESCHERIA QUAYSIDE',   '2 LEFT FISH MARKET CHICANE',   ''],
    [ 332, 525, 'tarmac',      14, 'HARBOR WAREHOUSE N',   '2 RIGHT TIGHT DOCK ALLEY',     ''],
    [ 405, 525, 'tarmac',      14, 'HARBOR WAREHOUSE E',   '2 RIGHT CRANE QUAY EXIT',      ''],
    [ 440, 580, 'tarmac',      16, 'MARINA PROMENADE',     '5 LEFT FULL THROTTLE SPRINT',  ''],
    [ 492, 592, 'tarmac',      17, 'FINISH STRAIGHT',      'FLAT OUT TO CHECKERED ARCH!',  '']
  ];

  // 13 researched Southern Italian tourist landmark bounding boxes [x, y, w, h]
  var MONUMENT_BOXES = [
    { id: 'castel_nuovo',  label: 'CASTEL NUOVO',  box: [453, 534, 46, 38] },
    { id: 'plebiscito',    label: 'PLEBISCITO',    box: [705, 454, 68, 36] },
    { id: 'caserta',       label: 'CASERTA',       box: [788, 224, 66, 46] },
    { id: 'alberobello',   label: 'ALBEROBELLO',   box: [368, 276, 59, 43] },
    { id: 'castel_monte',  label: 'CASTEL MONTE',  box: [1023, 238, 49, 40] },
    { id: 'matera',        label: 'MATERA',        box: [910, 431, 64, 48] },
    { id: 'amalfi_duomo',  label: 'AMALFI DUOMO',  box: [252, 276, 46, 43] },
    { id: 'villa_rufolo',  label: 'VILLA RUFOLO',  box: [252, 340, 48, 41] },
    { id: 'tropea',        label: 'TROPEA',        box: [42,  457, 51, 48] },
    { id: 'paestum',       label: 'PAESTUM',       box: [252, 404, 54, 41] },
    { id: 'taormina',      label: 'TAORMINA',      box: [760, 116, 56, 39] },
    { id: 'palermo',       label: 'PALERMO',       box: [368, 344, 49, 39] },
    { id: 'cefalu',        label: 'CEFALU',        box: [146, 516, 46, 41] },
    { id: 'centauro',      label: 'CENTAURO',      box: [514, 118, 64, 68] },
    { id: 'tindaro',       label: 'TINDARO',       box: [504, 424, 66, 66] }
  ];

  var PALETTE = {
    outline:       '#181310',

    // FoliageKit required keys
    forestOutline: '#181310',
    forestDeep:    '#182b1d',
    forestDark:    '#234028',
    forestMid:     '#356136',
    forestLight:   '#538746',
    forestRim:     '#7aad58',
    forestGold:    '#b5b858',

    coniferShade:  '#1b3324',
    coniferMidA:   '#284d33',
    coniferMidB:   '#386942',
    coniferLight:  '#538c56',

    pineBark:      '#4f3524',
    pineBarkLight: '#755038',
    pineDark:      '#214227',
    pineMid:       '#366638',
    pineLight:     '#598f4b',

    trunk:         '#573a28',
    trunkLight:    '#7d563c',

    // Cliff & stone palette
    cliffDark:     '#574b42',
    cliffMid:      '#827263',
    cliffLight:    '#b5a38e',
    cliffCream:    '#dfd0ba',

    // Plaza & promenade tilework
    plazaTileA:    '#d8c9b2',
    plazaTileB:    '#c9b89e',
    plazaTileC:    '#e6dac5',
    plazaGrid:     '#9e8e78',
    plazaWall:     '#b5a38c',
    plazaWallDark: '#7a6b59',
    railing:       '#c7ccd4',
    railingDark:   '#68707d',
    lampGlow:      '#ffe28a',

    // Mediterranean sea & sky accents
    seaDeep:       '#184878',
    seaMid:        '#23679c',
    seaTurquoise:  '#2f95b5',
    seaShallow:    '#57c4cc',
    seaFoam:       '#eff8fa',

    tuffRedDark:   '#823220',
    tuffRedMid:    '#ad482f',
    tuffRedLight:  '#d46a45',
    tuffOchre:     '#d69a52',

    terracottaA:   '#b84e32',
    terracottaB:   '#d46845',
    terracottaDark:'#85331f'
  };

  // Connected pedestrian walkable polygons (strictly valid for pointInPolygon([x,y], poly))
  var WALKABLE_ZONES = [
    {
      id: 'service_promenade',
      name: 'Racing Service Park Promenade',
      polygon: [[510, 606], [775, 606], [775, 668], [510, 668]]
    },
    {
      id: 'north_paddock',
      name: 'Team Service Paddock',
      polygon: [[525, 548], [765, 548], [765, 576], [525, 576]]
    },
    {
      id: 'marina_quay',
      name: 'Porto Pescatori Marina Quay',
      polygon: [[255, 588], [518, 588], [518, 620], [255, 620]]
    },
    {
      id: 'duomo_piazza',
      name: 'Piazza del Duomo',
      polygon: [[580, 342], [695, 342], [695, 392], [580, 392]]
    },
    {
      id: 'paddock_crosswalk',
      name: 'FIA Paddock Crosswalk',
      polygon: [[614, 572], [636, 572], [636, 610], [614, 610]]
    },
    {
      id: 'via_toledo',
      name: 'Via Toledo Heritage Walk',
      polygon: [[624, 388], [648, 388], [648, 552], [624, 552]]
    },
    {
      id: 'plebiscito_terrace',
      name: 'Plebiscito & Ruins Belvedere',
      polygon: [[616, 492], [748, 492], [748, 516], [616, 516]]
    },
    {
      id: 'autostrada_promenade',
      name: 'Autostrada Seafront Promenade',
      polygon: [[770, 548], [985, 548], [985, 574], [770, 574]]
    }
  ];

  // Named HUD zone regions across the 1280x720 map
  var ZONES = [
    { id: 'service_park',   name: 'Racing Service Park',             x: 505, y: 520, w: 285, h: 152 },
    { id: 'porto',          name: 'Porto Pescatori Marina',       x: 230, y: 510, w: 275, h: 164 },
    { id: 'autostrada',     name: 'Autostrada A3 Seafront',       x: 790, y: 542, w: 415, h: 130 },
    { id: 'cava_rossa',     name: 'Cava Rossa Quarry',            x: 1005,y: 340, w: 270, h: 200 },
    { id: 'monte_faito',    name: 'Monte Faito Pine Forest',      x: 810, y: 118, w: 465, h: 222 },
    { id: 'roman_ruins',    name: 'Pompeii & Roman Via Antica',   x: 565, y: 118, w: 245, h: 142 },
    { id: 'centro_storico', name: 'Centro Storico & Duomo',       x: 455, y: 260, w: 330, h: 175 },
    { id: 'plebiscito_gardens', name: 'Via Toledo & Plebiscito',  x: 560, y: 445, w: 220, h: 75  },
    { id: 'campania',       name: 'Campania Vineyards & Hills',   x: 255, y: 120, w: 245, h: 195 },
    { id: 'costiera',       name: 'Costiera Amalfitana Cliffs',   x: 95,  y: 155, w: 200, h: 295 },
    { id: 'parco_faro',     name: 'Parco Nazionale & Faro Cape',  x: 40,  y: 450, w: 190, h: 205 }
  ];

  // Colliders for solid props inside walkableZones (tested against player 8x6 footprint [x-4, y-3, 8, 6])
  var COLLIDERS = [
    // Championship Podium Stage (centered at x:645, y:619; leaves spawn {x:640,y:632} completely clear!)
    { x: 630, y: 613, w: 30, h: 12, label: 'Racing Championship Podium' },
    // Caffe Gambrinus Espresso Kiosk
    { x: 528, y: 644, w: 26, h: 14, label: 'Caffe Gambrinus Espresso Bar' },
    // Gelateria Artigianale Cart
    { x: 730, y: 644, w: 24, h: 14, label: 'Gelateria Artigianale' },
    // Rally HQ Timing LED Board
    { x: 566, y: 612, w: 18, h: 9,  label: 'FIA Timing Board' },
    // Racing Official Merch & Pacenote Tent
    { x: 702, y: 612, w: 20, h: 10, label: 'Racing Info Booth' },
    // Piazza del Duomo Central Baroque Fountain (centered at x:608, y:358)
    { x: 598, y: 350, w: 20, h: 16, label: 'Fontana del Duomo' },
    // Piazza del Duomo Trattoria Umbrella Table Cluster
    { x: 668, y: 350, w: 16, h: 12, label: 'Trattoria Tables' },
    // Marina Pescheria Fish Stall Counter
    { x: 344, y: 590, w: 22, h: 8,  label: 'Pescheria Ice Counter' },
    // Marina Harbor Bollard & Crate Stack
    { x: 438, y: 608, w: 18, h: 8,  label: 'Dockside Crates' }
  ];

  // 19 interactive landmarks — every single point is strictly inside WALKABLE_ZONES and clear of COLLIDERS
  var LANDMARKS = [
    {
      id: 'mitoraj_pompeii',
      name: 'Igor Mitoraj Pompeii Sculptures',
      title: 'Igor Mitoraj Pompeii Sculptures',
      zone: 'Via Toledo & Plebiscito',
      x: 628,
      y: 498,
      radius: 16,
      pages: [
        'Monumental patinated bronze sculptures by Polish-Italian master Igor Mitoraj stand in dialogue with Pompeii: Centauro rises before the Forum Ionic columns, while the colossal cracked bronze head Tindaro gazes across the South Archaeological Garden.',
        'West along the Amalfi shore, the wide golden sands, ochre lido pavilions, beached gozzo boats, and twin offshore sea-stacks of Marina di Vietri anchor the terraced pastel hillside town.'
      ]
    },
    {
      id: 'racing_podium',
      name: 'Mediterranean Racing Championship Podium',
      title: 'Mediterranean Racing Championship Podium',
      zone: 'Racing Service Park',
      x: 645,
      y: 636,
      radius: 18,
      pages: [
        'Welcome to the Mediterranean Racing Championship in Napoli! From this waterfront rostrum overlooking the Gulf of Naples, Rally1 crews launch onto a 63-sector closed loop spanning seaside tarmac, lush Mediterranean sanctuary valleys, alpine pine ridges, Roman basalt roads, and sheer Amalfi cliffs.',
        'Crews tackle seven distinct surfaces in a single lap: grippy coastal asphalt along Autostrada A3, winding Valle delle Ferriere gravel, slippery Monte Faito mud hollows, narrow timber bridges, centuries-old Neapolitan sanpietrini cobbles, dusty vineyard lanes, and tight harbor chicanes.'
      ]
    },
    {
      id: 'fia_timing_hq',
      name: 'FIA Split-Time & Pacenote Control Board',
      title: 'FIA Split-Time & Pacenote Control Board',
      zone: 'Racing Service Park',
      x: 588,
      y: 622,
      radius: 18,
      pages: [
        'Live telemetry tracks every split from the Start Podium Gate (605, 592) around the clockwise-to-counterclockwise loop back to the Flying Finish arch (530, 592). Co-drivers call over sixty rapid-fire pacenote transitions as road width narrows from 34px paddock asphalt to 28px cliff ledges.',
        'Key stage hazards flagged by Race Control include the 60-meter Monte Faito Jump crest, low-visibility rock tunnels requiring auxiliary light pods, polished basalt stepping zones near the Roman Aqueduct, and unguarded hairpins above Positano Cove.'
      ]
    },
    {
      id: 'caffe_gelato_promenade',
      name: 'Caffe Napoletano & Waterfront Gelateria',
      title: 'Caffe Napoletano & Waterfront Gelateria',
      zone: 'Racing Service Park',
      x: 562,
      y: 654,
      radius: 18,
      pages: [
        'Between service windows, mechanics and spectators crowd the waterfront espresso bar for traditional Neapolitan caffe sospeso brewed dark in lever machines, paired with flaky sfogliatella pastries dusted in icing sugar.',
        'Across the promenade, the striped gelateria serves Sorrento lemon sorbetto, Bronte pistachio, and Amalfi fig gelato while Gulf ferries and fishing gozzi cruise past the harbor seawall.'
      ]
    },
    {
      id: 'vesuvio_bay_overlook',
      name: 'Mount Vesuvius & Gulf Panorama Balustrade',
      title: 'Mount Vesuvius & Gulf Panorama Balustrade',
      zone: 'Racing Service Park',
      x: 688,
      y: 658,
      radius: 18,
      pages: [
        'Looking out across the Gulf of Naples, the twin silhouette of Mount Vesuvius and the ancient Monte Somma caldera rim dominates the northern skyline, with faint fumarole steam rising above the Gran Cono crater.',
        'Out in the Gulf rise both Castel dell\'Ovo and Ischia\'s volcanic Castello Aragonese linked by its 220m stone causeway, while traditional wooden gozzo sailboats cruise past the seawall and Ferragosto fireworks light up the night horizon.'
      ]
    },
    {
      id: 'scuderia_rossa_bay',
      name: 'Scuderia Rossa & Squadra Azzurra Service Bays',
      title: 'Scuderia Rossa & Squadra Azzurra Service Bays',
      zone: 'Racing Service Park',
      x: 558,
      y: 562,
      radius: 18,
      pages: [
        'Under the crimson and royal-blue team awnings, Racing mechanics have strictly timed 30-minute flexi-service windows to swap gravel suspension struts for low-slung tarmac dampers, bleed glowing brake calipers, and mount fresh soft-compound slicks.',
        'Every kilogram counts on the steep climb out of Valle delle Ferriere toward Monte Faito: engineers calibrate hybrid boost maps here so drivers get maximum electric torque exiting the cypress and watermill hairpins.'
      ]
    },
    {
      id: 'team_vesuvio_verde_bay',
      name: 'Team Vesuvio & Verde Italia Engineering Paddock',
      title: 'Team Vesuvio & Verde Italia Engineering Paddock',
      zone: 'Racing Service Park',
      x: 712,
      y: 562,
      radius: 18,
      pages: [
        'Lava-orange Team Vesuvio and emerald Verde Italia crews specialize in rough-road endurance, reinforcing carbon skidplates to survive the Monte Faito jump landing and the sunken ruts of the Alpine Spring mud splash.',
        'Stacked beside their haulers are quick-release LED bonnet light pods wired for the Mountain Rock Tunnel and Grotta Amalfi cliff tunnel, plus grooved wet-weather tires ready for sudden Tyrrhenian squalls.'
      ]
    },
    {
      id: 'autostrada_cava_overlook',
      name: 'Autostrada A3 Viaduct & Valle delle Ferriere Sanctuary',
      title: 'Autostrada A3 Viaduct & Valle delle Ferriere Sanctuary',
      zone: 'Autostrada A3 Seafront',
      x: 845,
      y: 562,
      radius: 18,
      pages: [
        'From this palm-lined promenade you can watch rally cars blast flat-out at 210 km/h across the concrete seafront piers of Autostrada A3 while turquoise Tyrrhenian waves break directly beneath the viaduct arches.',
        'At the eastern junction, drivers sweep off the viaduct into the verdant Valle delle Ferriere sanctuary—passing the Norman coastal watchtower, Sorrento lemon pergolas and Masseria villa, a spinning medieval watermill beside an emerald millpond, and the hilltop Certosa di San Lorenzo cloister.'
      ]
    },
    {
      id: 'matera_faito_belvedere',
      name: 'Sassi di Matera & Castel del Monte Belvedere',
      title: 'Sassi di Matera & Castel del Monte Belvedere',
      zone: 'Autostrada A3 Seafront',
      x: 955,
      y: 560,
      radius: 18,
      pages: [
        'Rising above the eastern ravine are the honeycomb honey-tufa cave dwellings of the Sassi di Matera—one of the oldest continuously inhabited troglodyte settlements in the Mediterranean, crowned by its rupestrian rock church.',
        'Higher still among the umbrella pines of Monte Faito stands Frederick II\'s enigmatic 13th-century Castel del Monte, an architectural marvel composed of an octagonal limestone curtain wall ringed by eight octagonal corner towers.'
      ]
    },
    {
      id: 'castel_nuovo_landmark',
      name: 'Castel Nuovo (Maschio Angioino)',
      title: 'Castel Nuovo (Maschio Angioino)',
      zone: 'Porto Pescatori Marina',
      x: 482,
      y: 598,
      radius: 18,
      pages: [
        'Guarding the threshold between Porto Pescatori and the Racing Service Park, Castel Nuovo—known to Neapolitans as Maschio Angioino—was begun in 1279 under Charles I of Anjou with five formidable dark piperno-stone cylindrical towers.',
        'Wedged dramatically between its western towers gleams the white Carrara marble Triumphal Arch of Alfonso of Aragon (1470), a masterpiece of Italian Renaissance sculpture celebrating the Aragonese entry into Naples.'
      ]
    },
    {
      id: 'porto_pescatori_crane',
      name: 'Porto Pescatori Dock Chicane & Harbor Crane',
      title: 'Porto Pescatori Dock Chicane & Harbor Crane',
      zone: 'Porto Pescatori Marina',
      x: 412,
      y: 600,
      radius: 18,
      pages: [
        'Just north of this quay, rally crews thread a needle-tight 90-degree chicane between red-brick 19th-century port warehouses and the towering yellow lattice cargo crane before sprinting onto the finish straight.',
        'Colorful wooden gozzo fishing skiffs bob alongside the piers below coiled hemp lines, stacked anchovy crates, and indigo nets drying in the salt breeze.'
      ]
    },
    {
      id: 'pescheria_faro_quay',
      name: 'Antica Pescheria & Faro Cape Headland View',
      title: 'Antica Pescheria & Faro Cape Headland View',
      zone: 'Porto Pescatori Marina',
      x: 312,
      y: 602,
      radius: 18,
      pages: [
        'At dawn the Pescheria quayside echoes with fishmongers auctioning silver sea bream, octopus, red mullet, and clams over crushed ice while rally cars slide across the damp harbor cobblestones only meters behind the awnings.',
        'West beyond the red-and-green breakwater beacons rises the red-and-white striped Faro lighthouse, the natural limestone sea arch of Cala Turchese, the Norman towers of Cefalu, and the island sanctuary crag of Tropea.'
      ]
    },
    {
      id: 'amalfi_paestum_vista',
      name: 'Costiera Amalfitana, Paestum & Sicily Heritage Point',
      title: 'Costiera Amalfitana, Paestum & Sicily Heritage Point',
      zone: 'Porto Pescatori Marina',
      x: 266,
      y: 602,
      radius: 18,
      pages: [
        'Looking northwest up the terraced limestone cliffs, you can spot the polychrome striped facade of Amalfi\'s Duomo di Sant\'Andrea and the hanging flower parterres of Ravello\'s Moorish Villa Rufolo above the coastal switchbacks.',
        'Along the coast gleam Sicily\'s dazzling white terraced Scala dei Turchi cliffs, Capri\'s electric-blue Grotta Azzurra, and Polignano a Mare\'s sea cove, while inland rise Paestum\'s Doric Temple of Neptune and San Giovanni degli Eremiti.'
      ]
    },
    {
      id: 'plebiscito_hemicycle',
      name: 'Piazza del Plebiscito & Royal Hemicycle',
      title: 'Piazza del Plebiscito & Royal Hemicycle',
      zone: 'Via Toledo & Plebiscito',
      x: 728,
      y: 504,
      radius: 18,
      pages: [
        'Naples\' grandest civic square opens onto a sweeping semicircular Neoclassical Doric colonnade modeled in lava stone and travertine, framing the Pantheon-inspired central dome and twin lateral cupolas of San Francesco di Paola.',
        'Twin bronze equestrian statues stand guard before the hemicycle steps, creating a stately architectural counterpoint to the roaring rally machinery echoing up from the seafront paddock below.'
      ]
    },
    {
      id: 'pompeii_mosaic_gardens',
      name: 'Pompeii Archaeological Mosaic & Column Gardens',
      title: 'Pompeii Archaeological Mosaic & Column Gardens',
      zone: 'Via Toledo & Plebiscito',
      x: 658,
      y: 504,
      radius: 18,
      pages: [
        'Preserved along Via Toledo are excavated Pompeian garden courts displaying intricate geometric tessera mosaics, fluted Corinthian column drums, opus-reticulatum brick walls, and a household Lararium shrine.',
        'East toward Lago d\'Averno stand the Arch of Trajan, the Flavian Amphitheater, and Agrigento\'s Doric Sanctuary, while Pompeii\'s Terme Stabiane baths and Villa dei Misteri fresco chambers nestle along the green eastern valley.'
      ]
    },
    {
      id: 'via_toledo_alberobello_view',
      name: 'Via Toledo Promenade & Trulli Countryside Overlook',
      title: 'Via Toledo Promenade & Trulli Countryside Overlook',
      zone: 'Via Toledo & Plebiscito',
      x: 636,
      y: 452,
      radius: 18,
      pages: [
        'Via Toledo links the waterfront Service Park directly up the hillside into the heart of Centro Storico, passing shaded archaeological terraces and artisan workshops.',
        'West of Centro Storico, a unified travertine Cultural Acropolis links Caltagirone\'s 142-step majolica ceramic staircase, Vietri ceramic workshops with Teste di Moro planters, the Riace Bronzes marble pavilion, and Lecce\'s Baroque balcony with live Tarantella dancers.'
      ]
    },
    {
      id: 'duomo_cathedral',
      name: 'Duomo di Napoli Baroque Facade & Dome',
      title: 'Duomo di Napoli Baroque Facade & Dome',
      zone: 'Centro Storico & Duomo',
      x: 640,
      y: 348,
      radius: 18,
      pages: [
        'Towering over Piazza del Duomo, the Cathedral blends soaring Gothic portals with an ornate Baroque travertine facade, twin flanking towers, and a gleaming majolica-tiled dome visible from the surrounding rooftops.',
        'When Racing cars burst through Porta Antica and thread Via dei Tribunali into this square, the roar of turbocharged four-cylinder engines reverberates off centuries-old church stone and wrought-iron balconies.'
      ]
    },
    {
      id: 'fontana_del_duomo',
      name: 'Fontana Barocca & Campanile Clock Square',
      title: 'Fontana Barocca & Campanile Clock Square',
      zone: 'Centro Storico & Duomo',
      x: 626,
      y: 368,
      radius: 18,
      pages: [
        'Carved from white marble and volcanic piperno, the circular Piazza Fountain cools the cobblestone square while café patrons sip limoncello spritzes beneath red-and-white umbrellas just meters behind the FIA barriers.',
        'To the east rises the renaissance Torre dell\'Orologio clock tower, and to the west narrow Vicolo Bucato loops beneath fluttering lines of freshly hung Neapolitan laundry.'
      ]
    },
    {
      id: 'antica_pizzeria',
      name: 'Antica Pizzeria Napoletana Wood-Fired Oven',
      title: 'Antica Pizzeria Napoletana Wood-Fired Oven',
      zone: 'Centro Storico & Duomo',
      x: 586,
      y: 382,
      radius: 18,
      pages: [
        'Naples is the birthplace of pizza, and the domed brick wood-fired oven inside this historic pizzeria burns oak logs at 485°C to blister a San Marzano tomato, fior di latte mozzarella, and fresh basil Margherita in 60 seconds.',
        'UNESCO recognized the traditional art of the Neapolitan Pizzaiuolo as Intangible Cultural Heritage—and during rally week, mechanics and drivers alike queue here once parc ferme locks for the night.'
      ]
    },
    {
      id: 'caserta_roman_aqueduct_view',
      name: 'Acquedotto Romano, Taormina & Reggia di Caserta Vista',
      title: 'Acquedotto Romano, Taormina & Reggia di Caserta Vista',
      zone: 'Centro Storico & Duomo',
      x: 689,
      y: 346,
      radius: 18,
      pages: [
        'North beyond the Old Town roofs, the rally stage dives beneath the two-tier arches of the Roman Stone Aqueduct before sweeping past the Temple of Apollo, the elliptical Amphitheater, and the Greek-Roman cliff theater of Taormina.',
        'Along the northern ridge stand Vanvitelli\'s Reggia di Caserta and Sicily\'s twin-towered Arab-Norman Cefalu Cathedral, while Calabrian Cattolica di Stilo\'s five terracotta Byzantine domes crown the northeastern pine clearing.'
      ]
    }
  ];

  // 8 custom world skins (indices 9..16; shared skins are 0..8)
  var EXTRA_SKINS = [
    { // 9: FIA Orange-Vest Rally Marshal
      hair: '#241c18', hairHi: '#42332c', skin: '#f0c49c',
      shirt: '#f06d22', shirtHi: '#ff8e47', shirtShade: '#b84c12',
      accent: '#e8f558', pack: '#24292e', pants: '#252c36', boots: '#14171c', hat: '#f06d22'
    },
    { // 10: Press Photographer (Lime Media Tabard)
      hair: '#36261b', hairHi: '#573f2e', skin: '#ebbf96',
      shirt: '#8eb82e', shirtHi: '#add448', shirtShade: '#63821c',
      accent: '#1f2429', pack: '#2b2825', pants: '#343d46', boots: '#1b1714', hat: '#38423b'
    },
    { // 11: Scuderia Rossa Red Racing Mechanic
      hair: '#1f1815', hairHi: '#3b2e28', skin: '#efc49d',
      shirt: '#cf3429', shirtHi: '#eb5246', shirtShade: '#911f17',
      accent: '#f5efe4', pack: null, pants: '#8f1f18', boots: '#171412', hat: '#cf3429'
    },
    { // 12: Azzurro Corse Blue/Yellow Racing Mechanic
      hair: '#2b2019', hairHi: '#4a382c', skin: '#f2c8a2',
      shirt: '#2563ad', shirtHi: '#4280cc', shirtShade: '#174073',
      accent: '#f2c94c', pack: null, pants: '#1a3b66', boots: '#171412', hat: '#2563ad'
    },
    { // 13: Vesuvio Orange/Black Racing Mechanic
      hair: '#211a16', hairHi: '#3d3029', skin: '#e8bb92',
      shirt: '#e36520', shirtHi: '#fc8342', shirtShade: '#a34410',
      accent: '#23201e', pack: null, pants: '#24211f', boots: '#141210', hat: '#24211f'
    },
    { // 14: Verde Sicilia Emerald Racing Mechanic
      hair: '#291f19', hairHi: '#47362c', skin: '#eec29a',
      shirt: '#1f8758', shirtHi: '#38a875', shirtShade: '#135939',
      accent: '#efe6cf', pack: null, pants: '#164d34', boots: '#171412', hat: '#1f8758'
    },
    { // 15: Neapolitan Pizzaiolo Chef
      hair: '#1f1714', hairHi: '#3b2d27', skin: '#f2c7a0',
      shirt: '#f5f1e8', shirtHi: '#ffffff', shirtShade: '#cfc8b8',
      accent: '#cf382b', pack: null, pants: '#2d333b', boots: '#1a1614', hat: '#f5f1e8'
    },
    { // 16: Porto Marinara Fisherman
      hair: '#382c24', hairHi: '#59473b', skin: '#e3b288',
      shirt: '#d9a432', shirtHi: '#f0be52', shirtShade: '#9e731b',
      accent: '#23496d', pack: null, pants: '#223a54', boots: '#17212b', hat: '#23496d'
    }
  ];

  // 64 NPC spawns across walkable promenades, service bays, harbor quay, Duomo piazza & scenic trackside posts
  var NPC_SPAWNS = [
    // --- Waterfront Service Park Promenade (20 NPCs) ---
    { x: 520, y: 616, skin: 9,  dir: 'up',    roam: 0,  role: 'FIA Finish Marshal',     dialog: ['Keep behind the yellow line—Flying Finish speeds top 195 km/h here!'] },
    { x: 604, y: 614, skin: 9,  dir: 'up',    roam: 0,  role: 'FIA Start Marshal',      dialog: ['Five seconds... three, two, one—GO! Listen to that anti-lag pop!'] },
    { x: 668, y: 620, skin: 10, dir: 'left',  roam: 14, role: 'Press Photographer',     dialog: ['Getting the podium trophy shot with Mount Vesuvius smoking right behind!'] },
    { x: 620, y: 626, skin: 10, dir: 'right', roam: 12, role: 'Motorsport Journalist',  dialog: ['Every driver says the Cava Rossa clay-to-cobble tyre choice is brutal.'] },
    { x: 545, y: 632, skin: 0,  dir: 'down',  roam: 20, role: 'Rally Fan Marco',        dialog: ['Forza Italia! Did you hear the echoes coming down from Monte Faito?'] },
    { x: 560, y: 646, skin: 1,  dir: 'left',  roam: 16, role: 'Espresso Patron',        dialog: ['Nothing beats a hot Neapolitan espresso between morning and afternoon loops.'] },
    { x: 582, y: 658, skin: 2,  dir: 'down',  roam: 22, role: 'Spectator Giulia',       dialog: ['Look across the bay—you can see Capri and Vesuvius clear as crystal today!'] },
    { x: 610, y: 652, skin: 3,  dir: 'right', roam: 24, role: 'Tifoso Matteo',          dialog: ['Scuderia Rossa shaved two tenths through the Roman Aqueduct sector!'] },
    { x: 656, y: 650, skin: 4,  dir: 'up',    roam: 20, role: 'Rally Visitor Claire',   dialog: ['I walked all the way down Via Toledo from Piazza del Duomo—what a city!'] },
    { x: 678, y: 636, skin: 5,  dir: 'left',  roam: 18, role: 'Co-Driver Coach',        dialog: ['Late apex on Positano Belvedere or you will kiss the limestone parapet!'] },
    { x: 700, y: 648, skin: 6,  dir: 'right', roam: 20, role: 'Spectator Lorenzo',      dialog: ['Grab a lemon gelato before heading over to watch the Autostrada viaduct run.'] },
    { x: 722, y: 634, skin: 7,  dir: 'down',  roam: 16, role: 'Gelato Fan Sofia',       dialog: ['Sorrento lemon and pistachio—fuel of champions!'] },
    { x: 760, y: 650, skin: 8,  dir: 'left',  roam: 12, role: 'Bayfront Walker',        dialog: ['The sea spray kicks right over the viaduct pillars when the mistral blows.'] },
    { x: 746, y: 616, skin: 9,  dir: 'up',    roam: 0,  role: 'FIA Paddock Marshal',    dialog: ['Cars accelerate hard out of Service Paddock toward the A3 ramp!'] },
    { x: 690, y: 616, skin: 10, dir: 'up',    roam: 10, role: 'TV Camera Operator',     dialog: ['Panning right as they exit the Start Podium Gate onto the coast!'] },
    { x: 518, y: 658, skin: 1,  dir: 'right', roam: 14, role: 'Harbor Stroller',        dialog: ['Castel Nuovo looks magnificent right next to the rally arches.'] },
    { x: 636, y: 660, skin: 2,  dir: 'down',  roam: 18, role: 'Tour Guide Elena',       dialog: ['Thirteen iconic monuments of Southern Italy surround this rally circuit!'] },
    { x: 716, y: 660, skin: 11, dir: 'left',  roam: 14, role: 'Off-Duty Mechanic',      dialog: ['Gearbox swap done in 22 minutes flat—time for a quick breather by the sea.'] },
    { x: 594, y: 638, skin: 12, dir: 'right', roam: 16, role: 'Tyre Engineer',          dialog: ['Asphalt temp is 28°C on the coast, but only 14°C up in the pine mud hollow!'] },
    { x: 764, y: 626, skin: 3,  dir: 'up',    roam: 14, role: 'Viaduct Spectator',      dialog: ['Listen to them shift into sixth gear heading onto Autostrada A3!'] },

    // --- North Team Service Paddock & Autostrada Palm Promenade (14 NPCs) ---
    { x: 536, y: 558, skin: 11, dir: 'down',  roam: 10, role: 'Scuderia Rossa Chief',   dialog: ['Front damper clicks stiffened for the Amalfi tarmac descent!'] },
    { x: 552, y: 566, skin: 11, dir: 'left',  roam: 12, role: 'Rossa Wheel Tech',       dialog: ['Torquing lug nuts—watch the air line!'] },
    { x: 582, y: 558, skin: 12, dir: 'down',  roam: 12, role: 'Squadra Azzurra Tech',   dialog: ['Hybrid battery cooled and ready for full deployment out of Start Gate.'] },
    { x: 602, y: 566, skin: 12, dir: 'right', roam: 10, role: 'Azzurra Data Analyst',   dialog: ['Jump telemetry showed 1.8 seconds of airtime over Monte Faito Crest!'] },
    { x: 646, y: 558, skin: 9,  dir: 'down',  roam: 0,  role: 'FIA Scrutineer',         dialog: ['Turbo restrictor seals verified—all five teams legal for Stage 2.'] },
    { x: 664, y: 566, skin: 13, dir: 'right', roam: 12, role: 'Team Vesuvio Crew',      dialog: ['Cleaned two kilos of red Cava Rossa clay out of the rear diffuser!'] },
    { x: 690, y: 558, skin: 13, dir: 'down',  roam: 10, role: 'Vesuvio Electrician',    dialog: ['Bonnet LED light-pod aligned for Mountain Rock Tunnel and Grotta Amalfi.'] },
    { x: 726, y: 558, skin: 14, dir: 'down',  roam: 12, role: 'Verde Italia Mechanic',  dialog: ['Skidplate held up great over the Roman basalt stones!'] },
    { x: 748, y: 566, skin: 14, dir: 'left',  roam: 10, role: 'Verde Tyre Specialist',  dialog: ['Crossed softs and mediums—best compromise for wet forest mud and hot tarmac.'] },
    { x: 792, y: 560, skin: 9,  dir: 'down',  roam: 0,  role: 'Autostrada Marshal',     dialog: ['High-speed sea viaduct ahead—210 km/h right above the surf!'] },
    { x: 830, y: 562, skin: 4,  dir: 'right', roam: 20, role: 'Promenade Jogger',       dialog: ['Palm trees on one side, rally cars flying over the sea on the other!'] },
    { x: 882, y: 560, skin: 10, dir: 'down',  roam: 14, role: 'Telephoto Shooter',      dialog: ['Shooting the cars diving into Cava Rossa\'s red quarry terraces!'] },
    { x: 924, y: 562, skin: 6,  dir: 'left',  roam: 20, role: 'Matera Heritage Fan',    dialog: ['Look just uphill—the stacked cave houses of Sassi di Matera glow like honey!'] },
    { x: 970, y: 560, skin: 5,  dir: 'down',  roam: 12, role: 'Viaduct Spotter',        dialog: ['Heavy braking zone coming up at Quarry Junction!'] },

    // --- Marina Pescatori Quay (10 NPCs) ---
    { x: 492, y: 602, skin: 0,  dir: 'up',    roam: 14, role: 'Castle Historian',       dialog: ['Castel Nuovo\'s marble triumphal arch has watched this harbor since 1470.'] },
    { x: 464, y: 600, skin: 9,  dir: 'up',    roam: 0,  role: 'Marina Sprint Marshal',  dialog: ['Cars blast out of the crane dock onto Marina Promenade flat in fifth!'] },
    { x: 422, y: 598, skin: 16, dir: 'down',  roam: 14, role: 'Skipper Gennaro',        dialog: ['Tied my gozzo skiff extra tight—those rally exhausts ripple the harbor water!'] },
    { x: 396, y: 606, skin: 16, dir: 'left',  roam: 16, role: 'Net Mender Ciro',        dialog: ['Brought in thirty crates of anchovies before the road closed at sunrise.'] },
    { x: 374, y: 598, skin: 10, dir: 'up',    roam: 12, role: 'Chicane Photographer',   dialog: ['They clip within inches of the red-brick harbor warehouse walls!'] },
    { x: 332, y: 604, skin: 16, dir: 'right', roam: 12, role: 'Fishmonger Peppe',       dialog: ['Freshest spigola and calamari in the Gulf right here at Antica Pescheria!'] },
    { x: 304, y: 598, skin: 7,  dir: 'up',    roam: 14, role: 'Market Shopper Anna',    dialog: ['Buying seafood for tonight while watching cars drift past the awnings!'] },
    { x: 284, y: 608, skin: 16, dir: 'down',  roam: 12, role: 'Harbor Pilot',           dialog: ['Keep green beacon to starboard entering Porto Pescatori mole!'] },
    { x: 266, y: 596, skin: 8,  dir: 'left',  roam: 10, role: 'Coastline Artist',       dialog: ['Painting the Faro lighthouse and the golden Greek columns of Paestum uphill.'] },
    { x: 462, y: 612, skin: 2,  dir: 'left',  roam: 14, role: 'Yacht Guest',            dialog: ['Best seats in motorsport—moored right in Napoli harbor!'] },

    // --- Via Toledo, Archaeological Gardens & Piazza del Plebiscito Walk (8 NPCs) ---
    { x: 636, y: 528, skin: 1,  dir: 'up',    roam: 16, role: 'Via Toledo Stroller',    dialog: ['Follow this stone avenue straight north to Piazza del Duomo!'] },
    { x: 636, y: 474, skin: 3,  dir: 'down',  roam: 18, role: 'Archaeology Student',    dialog: ['Notice the opus-reticulatum diamond brickwork in the Pompeian garden walls!'] },
    { x: 626, y: 504, skin: 5,  dir: 'up',    roam: 12, role: 'Mosaic Conservator',     dialog: ['Every tiny limestone and glass tessera in this marine mosaic was laid by hand.'] },
    { x: 676, y: 504, skin: 4,  dir: 'up',    roam: 16, role: 'Classical Scholar',      dialog: ['From Pompeii to Paestum and Taormina, antiquity lives on every hillside here.'] },
    { x: 714, y: 504, skin: 6,  dir: 'right', roam: 14, role: 'Plebiscito Visitor',     dialog: ['That sweeping Doric colonnade at Piazza del Plebiscito feels truly royal!'] },
    { x: 740, y: 504, skin: 0,  dir: 'up',    roam: 10, role: 'Architectural Sketcher', dialog: ['Drawing San Francesco di Paola\'s Pantheon dome and twin equestrian statues.'] },
    { x: 636, y: 424, skin: 9,  dir: 'up',    roam: 0,  role: 'Old Town Crossing Guard',dialog: ['Careful near the Duomo cobbles—listen for rally sirens down Via dei Tribunali!'] },
    { x: 636, y: 400, skin: 8,  dir: 'up',    roam: 10, role: 'Piazza Musician',        dialog: ['Mandolin chords between rally stages—O Sole Mio!'] },

    // --- Piazza del Duomo Old Town (12 NPCs) ---
    { x: 588, y: 374, skin: 15, dir: 'down',  roam: 8,  role: 'Master Pizzaiolo Tonino',dialog: ['485 degrees in the oak-fired brick oven—60 seconds for true Margherita!'] },
    { x: 596, y: 384, skin: 15, dir: 'right', roam: 10, role: 'Pizzeria Baker',         dialog: ['San Marzano tomatoes from Vesuvius volcanic soil make all the difference.'] },
    { x: 586, y: 354, skin: 2,  dir: 'right', roam: 10, role: 'Flower Seller Rosa',     dialog: ['Fresh bougainvillea, sunflowers, and Sorrento lemons from the countryside!'] },
    { x: 626, y: 356, skin: 4,  dir: 'left',  roam: 12, role: 'Fountain Admirer',       dialog: ['Cool mist off Fontana del Duomo feels wonderful after the midday sun.'] },
    { x: 642, y: 352, skin: 0,  dir: 'up',    roam: 14, role: 'Cathedral Sacristan',    dialog: ['The Baroque travertine facade and majolica dome shine across all Centro Storico.'] },
    { x: 656, y: 368, skin: 7,  dir: 'right', roam: 14, role: 'Cafe Guest Beatrice',    dialog: ['Watching Rally1 cars drift across sanpietrini cobbles from a trattoria table!'] },
    { x: 689, y: 366, skin: 1,  dir: 'left',  roam: 10, role: 'Trattoria Waiter',       dialog: ['Due caffe e una sfogliatella calda, subito!'] },
    { x: 678, y: 382, skin: 9,  dir: 'down',  roam: 0,  role: 'Duomo FIA Marshal',      dialog: ['Polished basalt cobbles get slippery—drivers handbrake-turn past the cafes!'] },
    { x: 650, y: 384, skin: 10, dir: 'down',  roam: 12, role: 'Alley Photographer',     dialog: ['Framing the cars with laundry fluttering across Vicolo Bucato behind them!'] },
    { x: 616, y: 384, skin: 3,  dir: 'down',  roam: 12, role: 'Local Nonna Carmela',    dialog: ['Mind my clean sheets hanging over the alley, you speedy rascals!'] },
    { x: 689, y: 346, skin: 5,  dir: 'up',    roam: 8,  role: 'Heritage Traveller',     dialog: ['From here you can glimpse Caserta\'s cascade gardens and the Roman Aqueduct!'] },
    { x: 606, y: 374, skin: 6,  dir: 'up',    roam: 10, role: 'Pizza Queue Fan',        dialog: ['Smell that charred sourdough crust and fresh basil!'] }
  ];

  // EffectsKit-compatible dynamic world effects scaled natively to 1280x720
  var EFFECTS = {
    watercraft: [
      { type: 'ferry',       x: 45,   y: 132, minX: 20,  maxX: 104,  speed: 6,  dir: 1,  col: '#f2efe9', accentCol: '#296894' },
      { type: 'yacht',       x: 38,   y: 280, minX: 16,  maxX: 84,   speed: 5,  dir: 1,  col: '#ebe4d8', sailCol: '#fff8ec', accentCol: '#d95b43' },
      { type: 'windsurf',    x: 60,   y: 395, minX: 18,  maxX: 92,   speed: 7,  dir: -1, col: '#e8c468', sailCol: '#fff5e4', accentCol: '#2f749e' },
      { type: 'kayak',       x: 78,   y: 338, minX: 52,  maxX: 96,   speed: 5,  dir: 1,  col: '#e06a3b', riderCol: '#f2c94c' },
      { type: 'paddleboard', x: 70,   y: 548, minX: 28,  maxX: 90,   speed: 4,  dir: -1, col: '#5eb0b5', riderCol: '#f2e0c2' },
      { type: 'ferry',       x: 310,  y: 696, minX: 245, maxX: 480,  speed: 6,  dir: 1,  col: '#f4f1ea', accentCol: '#d9683c' },
      { type: 'jetSki',      x: 910,  y: 692, minX: 790, maxX: 1220, speed: 13, dir: -1, col: '#f5e1be', accentCol: '#d9382e' },
      { type: 'yacht',       x: 1025, y: 686, minX: 810, maxX: 1240, speed: 6,  dir: 1,  col: '#f7f4ed', sailCol: '#fff9ed', accentCol: '#356d96' }
    ],
    flickerLights: [
      { x: 571,  y: 380, w: 10, h: 8, col: '#ffcf78', baseAlpha: 0.22, amp: 0.08, speed: 3.6 },
      { x: 608,  y: 358, w: 10, h: 8, col: '#9be7f2', baseAlpha: 0.20, amp: 0.09, speed: 4.4 },
      { x: 648,  y: 377, w: 10, h: 8, col: '#ffd080', baseAlpha: 0.22, amp: 0.08, speed: 3.2 },
      { x: 196,  y: 249, w: 8,  h: 7, col: '#ffc97a', baseAlpha: 0.20, amp: 0.07, speed: 2.9 },
      { x: 206,  y: 384, w: 8,  h: 7, col: '#ffc97a', baseAlpha: 0.20, amp: 0.07, speed: 3.5 },
      { x: 282,  y: 549, w: 10, h: 8, col: '#ffd588', baseAlpha: 0.22, amp: 0.08, speed: 3.8 },
      { x: 378,  y: 594, w: 9,  h: 8, col: '#ffcf74', baseAlpha: 0.20, amp: 0.07, speed: 3.3 },
      { x: 1005, y: 188, w: 12, h: 9, col: '#ccf4ff', baseAlpha: 0.18, amp: 0.09, speed: 5.2 }
    ],
    beacons: [
      { x: 105, y: 562, glowCol: '#fff2a6', coreCol: '#ffffff', glowSize: 9, coreSize: 3, speed: 2.4, phase: 0.0 },
      { x: 482, y: 664, glowCol: '#58e08e', coreCol: '#b8ffd2', glowSize: 7, coreSize: 2, speed: 3.2, phase: 0.8 },
      { x: 244, y: 664, glowCol: '#ff6454', coreCol: '#ffd0c9', glowSize: 7, coreSize: 2, speed: 3.2, phase: 2.1 },
      { x: 605, y: 576, glowCol: '#ff5538', coreCol: '#fff0eb', glowSize: 7, coreSize: 2, speed: 4.5, phase: 0.4 },
      { x: 530, y: 576, glowCol: '#ffd84d', coreCol: '#ffffff', glowSize: 7, coreSize: 2, speed: 4.8, phase: 1.5 },
      { x: 753, y: 629, glowCol: '#ff4f42', coreCol: '#ffc8c4', glowSize: 6, coreSize: 2, speed: 3.6, phase: 2.9 }
    ],
    crowdStreams: [
      { axis: 'x', minX: 525, maxX: 762, baseY: 636, spreadY: 6, count: 14, minSpeed: 6, scale: 'small', layer: 'behind' },
      { axis: 'x', minX: 582, maxX: 678, baseY: 369, spreadY: 5, count: 10, minSpeed: 5, scale: 'small', layer: 'behind' },
      { axis: 'x', minX: 260, maxX: 432, baseY: 598, spreadY: 4, count: 10, minSpeed: 5, scale: 'small', layer: 'behind' }
    ],
    plane: {
      x: 160, y: 38, speed: 12, dir: 1, tailCol: '#2667b8', stripeCol: '#d9382e', trailAlpha: 0.34
    }
  };

  var MAP_CONFIG = {
    id: 'napoli',
    name: 'Napoli Racing',
    title: 'Mediterranean Racing Championship',
    country: 'Italy',
    width: 1280,
    height: 720,
    zoomLevels: [1],
    defaultZoomIndex: 0,
    defaultZoneName: 'Racing Service Park',
    spawn: { x: 640, y: 632, dir: 'up' },
    palette: PALETTE,
    rallyTrack: RALLY_TRACK,
    monumentBoxes: MONUMENT_BOXES,
    zones: ZONES,
    walkableZones: WALKABLE_ZONES,
    colliders: COLLIDERS,
    landmarks: LANDMARKS,
    extraSkins: EXTRA_SKINS,
    npcSpawns: NPC_SPAWNS,
    effects: EFFECTS
  };

  var WORLD_DEF = {
    id: 'napoli',
    name: 'Napoli Racing',
    country: 'Italy',
    title: 'Mediterranean Racing Championship',
    defaultZoneName: 'Racing Service Park',
    theme: null,
    config: MAP_CONFIG,
    buildSprites: null,
    renderBackdrop: null,
    renderBehindEntities: null,
    renderAboveEntities: null,
    createEntities: null
  };

  PixelCity.Worlds.napoli = WORLD_DEF;

  if (typeof PixelCity.registerWorld === 'function') {
    PixelCity.registerWorld('napoli', WORLD_DEF);
  }
})(typeof window !== 'undefined' ? window : globalThis);
