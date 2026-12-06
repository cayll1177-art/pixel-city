# 도시 생성 플레이북 (Reference-to-City SOP)

사용자가 **특정 도시의 레퍼런스 이미지를 첨부하고 도시 제작을 요청**했을 때, 모든 에이전트가 어떤 도시·지형·시간대 입력에도 일관된 `Pixel City` 16-bit 픽셀아트 품질을 산출하기 위한 표준 실행 프로토콜이다.

> **핵심 원칙**: 신규 도시 생성 시 **절대로 1회 작성(1-Shot)으로 종료하지 않는다.** 반드시 **Stage 0(해부) → Pass 1 → Pass 2 → Pass 3(+α 보강) → Pass 4(라이브 이펙트 & 시각 대조)**의 최소 3회 이상 반복 드로잉과 각 회차의 자가 검수 게이트(Critique Gate)를 통과해야 한다.

---

## 1. Stage 0 — 레퍼런스 이미지 7-Point 해부 프로토콜

코드를 작성하기 전에 첨부된 레퍼런스 이미지를 분석하여 아래 7가지 명세를 `worlds/<city_slug>/map-config.js` 설계의 청사진으로 확정한다.

1. **공간 아키타입 선택 (5대 표준 아키타입)**
   - **A. 파노라마 전망형 (Overlook Panorama)**: 근경 고지대 광장/산책로 + 중경 강/도심 + 원경 수평선 (예: 서울 남산, 피렌체 미켈란젤로 광장, 리우)
   - **B. 수변·운하 교차형 (Waterfront & Canal)**: 수계가 화면 중앙/대각선을 관통하고 교량과 양안 데크가 연결 (예: 베네치아, 암스테르담, 파리 센강, 싱가포르)
   - **C. 고밀도 도심·교차로형 (Urban Canyon & Crossing)**: 하늘 비중이 낮고 3/4 시점 빌딩숲·네온사인·횡단보도 중심 (예: 도쿄 시부야/신주쿠, 뉴욕 타임스스퀘어)
   - **D. 해안·절벽 마을형 (Coastal & Terraced Cliff)**: 바다/항만 + 계단식 경사 지형 건축물 (예: 산토리니, 아말피, 부산 감천/해운대, 시드니)
   - **E. 역사·성곽 광장형 (Historic Plaza & Citadel)**: 석조/목조 전통 건축, 성벽, 첨탑/돔, 돌바닥 광장과 노천카페 (예: 교토 기온, 프라하, 로마)
   - 필요 시 주 아키타입 1개 + 보조 아키타입 1개를 조합한다.
2. **Y-Band 깊이 분할 (`1280×720` 수직 매핑)**
   - 원경 하늘(`y0..y1`), 수평선·원경 스카이라인(`y1..y2`), 중경 수계·지구(`y2..y3`), 근경 주 보행 무대(`y3..720`)의 Y 구간을 픽셀 단위로 확정한다.
   - 원근 깊이감이 큰 아키타입(B, C, D 등)은 `cfg.perspective = { minY, maxY, minScale, maxScale }`를 지정해 캐릭터 크기와 이동 속도를 자연스럽게 보정한다.
3. **시그니처 랜드마크 3~6개 바운딩 박스 정의**
   - 도시를 한눈에 식별할 수 있는 핵심 건축물·교량·조형물 3~6개의 중심 좌표(`cx, cy`), 폭·높이(`w, h`), 고유 조형 요소(첨탑, 돔, 아치, 외장재, 시그니처 간판)를 정의한다.
4. **주광원 방향 및 32~64색 로파이 팔레트 추출**
   - 주광원 방향(좌상단 석양, 야간 네온, 정오 직사광, 흐린 새벽 등)을 고정해 모든 건물의 밝은 면/어두운 3/4 측면 방향을 통일한다.
   - `palette.outline`(공통 짙은 외곽선 1색) + 하늘 4단 + 수계 4단 + 지형/석재 4단 + 식생 5단 + 건축 주조/보조/강조색으로 조화로운 32~64색 팔레트를 구성한다.
5. **보행 동선(`walkableZones`) 및 스토리 랜드마크(`landmarks`) 설계**
   - 플레이어가 레퍼런스 속 매력적인 공간(광장, 산책로, 계단, 교량, 상점가)을 끊김 없이 이동할 수 있게 `walkableZones` 폴리곤과 `spawn` 좌표를 설계한다.
   - `landmarks` 6~15개(상호작용 반경 `radius`와 스토리 `pages`)를 보행 영역에 닿도록 배치한다.
6. **지역 고유 생활상(Local Flavor) 및 탈것 추출**
   - 해당 도시의 상징적 이동체(예: 순환버스, 트램, 곤돌라, 페리, 택시, 열기구), 거리 소품(가로등 양식, 노점, 공중전화, 석등), NPC 의상(`extraSkins`)과 행동 트레이트(`traits`: `photographer`, `busker`, `umbrella` 또는 커스텀 트레이트)를 정의한다.
7. **`RegionMask` 금지 영역(`cfg.regions`) 정의**
   - 수계(`water`), 차도(`road`), 보행 광장(`plaza`), 대형 건물 바닥(`building`) 등 식생·잔디·바위 스캐터가 절대 침범하면 안 되는 폴리곤/사각형을 `cfg.regions`에 먼저 등록한다.

---

## 2. Pixel City 16-Bit 아트 디렉션 핵심 수칙

1. **안티앨리어싱·블러·그라데이션 객체 금지**
   - 모든 캔버스는 `imageSmoothingEnabled = false`를 유지한다.
   - `createLinearGradient`, `createRadialGradient`, `shadowBlur`, CSS 필터를 금지하고 **계단식 픽셀 밴드 + Bayer 디더링(`DrawUtils.drawDitherSeam`) + 정수 좌표(`Math.round` / `Math.floor`)**만 사용한다.
2. **박스형 단조로움(Boxy Rectangles) 및 둥근 블롭 금지**
   - 모든 건물은 **정면(밝음/중간) + 3/4 음영 측면 + 지붕/처마(Coping) + `1px` 외곽선(`palette.outline`)**을 갖춘다.
   - 구름은 4-lobe 계단식 타원(`SkyWaterKit.drawClouds`), 수목은 4단 톱니 침엽수·3슬래브 활엽수·소나무·야자수(`FoliageKit`)로 표현하여 단순 원형 블롭을 배제한다.
3. **접지감(Grounding) 확보**
   - 모든 건물, 전경 소품(`foregroundProps`), 수목, 차량, 캐릭터 하단에는 반투명 픽셀 접지 그림자(`globalAlpha` + 고정 Hex) 또는 기단(Plinth)/연석(Curb)을 배치한다.
4. **보행 영역 가독성 유지**
   - `walkableZones` 바닥(광장, 보도, 계단)은 배경 숲이나 지붕보다 채도를 절제하고 명도 대비를 정리해 `16×24` 캐릭터와 `!` 말풍선이 선명하게 구분되도록 한다.

---

## 3. 최소 3회+(4-Stage) 반복 드로잉 및 자가 검수 게이트(Critique Gate)

`SceneComposer.defineBackdrop('<city_slug>', (composer, cfg, kits) => { ... })`를 사용하여 패스별로 구조화하며, 각 게이트를 통과하기 전에는 다음 패스로 넘어가지 않는다.

### Pass 1 (`layout-and-masks`) — 구도·원근·실루엣 & `RegionMask`
- **드로잉 범위**:
  - 하늘 다단 밴드 + Bayer 디더링 경계 + 천체/수평선 글로우/별 + 구름 (`SkyWaterKit`)
  - 원경 산맥/수평선/바다/강·운하 수계 밴드 + 해안/호안 제방 (`SkyWaterKit`, `TerrainKit`)
  - 지형 슬로프/기반 매스, 주요 도로(`TerrainKit.drawRoadPath`), 광장 바닥 기반 및 옹벽 매스
  - 시그니처 랜드마크의 대략적 실루엣 자리 확보 및 `RegionMask`(`cfg.regions` 또는 `mask.addPoly` / `mask.addRect`) 완성
- **Gate 1 자가 검수 체크리스트**:
  - [ ] `?city=<id>&dev=1&maxPass=1`에서 레퍼런스 이미지 대비 하늘:중경:근경 비율과 수평선 높이가 일치하는가?
  - [ ] `D` 키 디버그 오버레이에서 `spawn`이 `walkableZones` 내부에 있고 모든 보행 구역이 끊김 없이 연결되는가?
  - [ ] `RegionMask` 시안색 영역이 수계·차도·광장·건물 바닥을 정확히 감싸는가?

### Pass 2 (`structures-and-foliage`) — 건축·지형 구조화·식생 & `sprites.js`
- **드로잉 범위**:
  - 시그니처 랜드마크 3~6개의 3/4 입체 기단·입면·지붕·첨탑/돔 정밀 구현
  - 지구별 상업 빌딩·주거 가옥·아파트·교량·옹벽·계단·성곽 (`ArchKit`, `TerrainKit`)
  - `RegionMask`를 통과시킨 수종별 Y-정렬 수목 클러스터 (`FoliageKit.scatterCluster`)
  - 플레이어가 앞뒤를 지나갈 전경 오프스크린 소품/정자/정류장/상점 (`worlds/<city>/sprites.js` → `SpriteAtlas.props` / `worldSprites`)
- **Gate 2 자가 검수 체크리스트**:
  - [ ] `?city=<id>&dev=1&maxPass=2`에서 수면·차도·광장 위 식생/소품 침범이 **0건**인가?
  - [ ] 모든 건물이 평면 사각형이 아닌 3/4 입체면, 지붕 처마, `1px` 외곽선을 갖추었는가?
  - [ ] 전경 소품(`foregroundProps`)의 `yBase`와 `colliders`가 일치하여 캐릭터가 앞뒤로 자연스럽게 가려지는가?

### Pass 3 (`micro-details-and-fixtures`, 필요 시 Pass 3-2 / 3-3 보강) — 마이크로 디테일 & 밀도 마감
- **드로잉 범위**:
  - 광장 타일 변주/아이소메트릭·직교·코블스톤 패턴(`TerrainKit.drawPavedPlaza`), 돌길 자갈·이끼·바위(`TerrainKit.scatterGroundDetails`)
  - `PixelFont` 기반 상점 간판·돌출 네온·역명판·표지판, 줄무늬 어닝, 노점(`ArchKit.drawStreetStall`)
  - 난간 및 장식(`TerrainKit.drawRailing`), 벤치(`ArchKit.drawBench`), 가로등/석등(`ArchKit.drawStreetlampPost`), 수면 네온 반사(`SkyWaterKit.drawWaterReflection`)
  - **Dead Zone 제거(3-2, 3-3차 보강)**: 화면 구석·경계면·도로변에 텅 빈 구간이 보이면 소품·화단·식생·접지 그림자로 추가 보강
- **Gate 3 자가 검수 체크리스트**:
  - [ ] `?city=<id>&dev=1&maxPass=3`에서 화면 전체에 밀도가 비는 Dead Zone이 없는가?
  - [ ] 레퍼런스 이미지의 핵심 분위기(석양, 야경 네온, 벚꽃, 해안 빛 등)와 색온도가 살아 있는가?
  - [ ] 보행 구역의 캐릭터 가독성이 저해되지 않는가?

### Pass 4 (`Living World & Visual QA`) — 라이브 이펙트·NPC·레퍼런스 최종 대조
- **드로잉 및 통합 범위**:
  - `cfg.effects`에 `EffectsKit` 선언적 이펙트(교통, 경로 차량, 군중, 선박, 가로등 플리커, 비콘, 미디어 파사드, 불꽃놀이/글자 불꽃, 항공기, 표류 스프라이트, 날씨) 연결
  - 필요 시 `worlds/<city>/effects.js`에 도시 고유 시그니처 이펙트 추가 (**Strict Zero-GC 규약 준수**)
  - `npcSpawns`(스킨, 웨이포인트, `traits`) 및 `landmarks` 대화 텍스트 완성, `worlds/manifest.js` 등록
  - `?city=<id>&dev=1&ref=<imgUrl>&refAlpha=0.35`로 레퍼런스 이미지와 최종 시각 대조 후 오차 발견 시 Pass 2~3에 역반영

---

## 4. `?dev=1` 개발자 시각 검증 명령어 가이드

> **주의 (`ui-ux-guidelines.md` 준수)**: 아래 검증 도구와 단축키는 **`?dev=1` 쿼리가 있을 때만 활성화**되며, 일반 사용자 화면(HUD)에는 개발자 버튼이나 디버그 UI를 절대 노출하지 않는다.

### URL 쿼리 파라미터
| 쿼리 예시 | 동작 |
| --- | --- |
| `?city=<id>&dev=1` | 해당 도시를 개발자 검증 모드로 부팅 |
| `?city=<id>&dev=1&maxPass=1` | `Pass 1`까지만 렌더링 (`maxPass=1`, `2`, `3` 지원) |
| `?city=<id>&dev=1&ref=<imgUrl>&refAlpha=0.35` | 레퍼런스 이미지를 지정 투명도(`0.0~1.0`, 기본 `0.35`)로 캔버스 위에 반투명 오버레이 |

### `?dev=1` 전용 키보드 단축키 (`engine/core.js`, `engine/renderer.js`)
| 키 | 기능 |
| --- | --- |
| `1` / `2` / `3` | 배경을 각각 `Pass 1` / `Pass 2` / `Pass 3`까지만 즉시 재렌더링 |
| `0` | 전체 패스(`ALL`) 렌더링으로 복귀 |
| `D` | 디버그 오버레이 토글 (`100px` 좌표 그리드, 시안색 `RegionMask`, 초록 `walkableZones`, 빨강 `colliders`, 노랑 `landmarks`, 마우스 크로스헤어; 클릭 시 콘솔에 `[x, y]` 출력) |
| `R` | 레퍼런스 이미지 오버레이 표시/숨김 토글 (`&ref=` 지정 시) |
| `[` / `]` | 레퍼런스 이미지 오버레이 투명도(`refAlpha`) `-0.1` / `+0.1` 조절 |

---

## 5. 공통 픽셀 키트 및 `EffectsKit` 빠른 참조표

`SceneComposer.defineBackdrop` 콜백의 `kits` 인자(`{ MathUtils, DrawUtils, ColorUtils, PathUtils, PixelFont, SkyWaterKit, TerrainKit, ArchKit, FoliageKit }`) 또는 `PixelCity.<Kit>`으로 접근한다.

### 5.1 코어 & 기본 기하 (`engine/core.js`, `engine/draw-utils.js`)
- **`ColorUtils`**: `hslToHex(h, s, l)`, `buildHueLUT(steps, sat, light)`, `fillRectAlpha(ctx, x, y, w, h, hex, alpha)`, `HUE_LUT_64`, `HUE_LUT_BRIGHT_64`
- **`PathUtils`**: `compile(pts)`, `sample(compiled, t, outVec)`, `sampleBySegment(compiled, t, outVec)`
- **`DrawUtils`**: `fillPoly(ctx, pts)`, `drawStrokePath(ctx, pts, width, col)`, `drawLineThick(ctx, x1, y1, x2, y2, w, col)`, `fillPixelDisc(ctx, cx, cy, r)`, `fillPixelDisc1px(ctx, cx, cy, r)`, `fillPixelEllipse(ctx, cx, cy, rx, ry)`, `drawDitherSeam(ctx, x0, y0, w, h, col, densityThreshold)`, `clipPoly(ctx, pts, drawFn)`, `drawDashedPath(ctx, pts, col, width, dashLen, gapLen)`, `drawMountainRidge(ctx, x0, x1, baseY, amp, col, freq, bottomY)`

### 5.2 `PixelFont` (`engine/kits/pixel-font.js`)
| 메서드 | 시그니처 & 주요 옵션 |
| --- | --- |
| `GLYPHS` | `A-Z`, `0-9`, `@`(하트), `*`(별), `!`, `?`, `-`, `/`, `:`, `.`, `&`, `+`, `'`, ` `, `#` (5행 비트맵) |
| `getGlyph` | `getGlyph(ch, customGlyphs)` |
| `measureWidth` | `measureWidth(text, scale, charGap, customGlyphs, spaceWidth)` → 정수 폭(px) |
| `drawGlyph` | `drawGlyph(ctx, glyphRows, x, y, scale, color, outlineColor)` |
| `drawText` | `drawText(ctx, text, x, y, { scale, gap, spaceWidth, color, outlineColor, align, customGlyphs })` (`align`: `'left'\|'center'\|'right'`) |

### 5.3 `SkyWaterKit` (`engine/kits/sky-water-kit.js`)
| 메서드 | 시그니처 & 주요 옵션 |
| --- | --- |
| `drawSkyBands` | `drawSkyBands(ctx, width, bands, ditherSeams)` (`bands`: `[{ y, h, col }]`, `ditherSeams`: `[{ y, h, col, threshold?, x0?, w? }]`) |
| `drawCelestialGlow` | `drawCelestialGlow(ctx, cx, cy, rings)` (`rings`: `[{ rx, ry, col, alpha? }]`) |
| `drawStars` | `drawStars(ctx, x, y, w, h, count, seed, colors)` |
| `drawClouds` | `drawClouds(ctx, clouds, palette)` (`clouds`: `[{ x, y, s? }]`, `palette`: `{ cloudShade, cloudMid, cloudBright }`) |
| `drawWaterBody` | `drawWaterBody(ctx, bands, rippleOpts)` (`bands`: `[{ x?, y, w, h, col }]`, `rippleOpts`: `{ count, x0, width, y0, height, sparkleMinX, sparkleMaxX, sparkleCol, darkCol, lightCol, seedA, seedB }`) |
| `drawWaterReflection` | `drawWaterReflection(ctx, x, y, w, h, col, alpha, seed)` |
| `drawWaterfrontEmbankment` | `drawWaterfrontEmbankment(ctx, x, y, w, layers)` (`layers`: `[{ h, col, dashCol?, dashStep?, dashW?, dashH? }]`) |

### 5.4 `TerrainKit` (`engine/kits/terrain-kit.js`)
| 메서드 | 시그니처 & 주요 옵션 |
| --- | --- |
| `drawMountainLayers` | `drawMountainLayers(ctx, layers)` (`[{ x0, x1, baseY, amp, col, freq, bottomY }]`) |
| `drawGraniteCliff` | `drawGraniteCliff(ctx, x, y, w, h, palette)` (`{ outline, cliffDark, cliffMid, cliffLight, moss }`) |
| `drawRetainingWall` | `drawRetainingWall(ctx, topPts, depth, opts)` (`{ outline, wallCol, shadeCol, splitIndex, jointCol, jointStep, capCol }`) |
| `drawPavedPlaza` | `drawPavedPlaza(ctx, polygon, opts)` (`{ baseCol, outlineCol, outlineWidth, tileB, tileC, stepX, stepY, style: 'isometric'\|'orthogonal'\|'cobble'\|'none', gridCol, gridStep, onClipped }`) |
| `drawParapetStairs` | `drawParapetStairs(ctx, x1, y1, x2, y2, width, count, palette)` |
| `drawRoadPath` | `drawRoadPath(ctx, pts, opts)` (`{ outline, outlineWidth, curbWidth, curbCol, asphaltWidth, asphaltCol, innerWidth, innerCol, centerDashCol, dashLen, gapLen }`) |
| `drawRailing` | `drawRailing(ctx, x1, y1, x2, y2, opts)` (`{ outline, curbCol, railCol, postCol, postStep, height, withOrnaments, ornamentColors }`) |
| `drawFortressWall` | `drawFortressWall(ctx, pts, palette)` |
| `scatterGroundDetails` | `scatterGroundDetails(ctx, bounds, count, opts, regionMask)` (`bounds`: `{ x, y, w, h }`, `opts`: `{ seed, blockedTags, guardFn, boulderEvery, ... }`) |

### 5.5 `ArchKit` (`engine/kits/arch-kit.js`)
| 메서드 | 시그니처 & 주요 옵션 |
| --- | --- |
| `drawDistantSkyline` | `drawDistantSkyline(ctx, { x0, x1, step, baseY, minH, maxH, seed, shadeCol, litCol, windowCol, windowProb })` |
| `drawCommercialBuilding` | `drawCommercialBuilding(ctx, { x, baseY, w, h, wall, shade, roof, outline, rimCol, sign1, sign2, bladeSide, isGlass, rooftopBillboard, windowCol, glassCol, awningCols, doorCol })` |
| `drawResidentialHouse` | `drawResidentialHouse(ctx, { x, baseY, w, h, wall, shade, roof, outline, style: 'flat'\|'gable'\|'rooftopLights'\|'mansard', windowWarm, windowCool, doorCol, rimCol })` |
| `drawApartmentBlock` | `drawApartmentBlock(ctx, { x, y, w, h, col, shade, outline, isFront, windowWarm, windowCool, windowDark, rimCol, rooftopUnit })` |
| `drawBridge` | `drawBridge(ctx, { x1, y1, x2, y2, w, piers, style: 'girder'\|'truss'\|'arch'\|'suspension', deckCol, shadowCol, highlightCol, trussCol, towerHeight })` |
| `drawStreetStall` | `drawStreetStall(ctx, x, y, { w, h, outline, awningCol, stripeCol, counterGlow, counterBase })` |
| `drawBench` | `drawBench(ctx, x, y, outlineOrOpts)` |
| `drawStreetlampPost` | `drawStreetlampPost(ctx, x, y, { style: 'vintage'\|'modern'\|'stoneLantern', outline, lampGlow, postCol, armDir })` |

### 5.6 `FoliageKit` (`engine/kits/foliage-kit.js`)
| 메서드 | 시그니처 & 주요 옵션 |
| --- | --- |
| `drawConifer` | `drawConifer(ctx, cx, cy, r, seed, palette)` |
| `drawBroadleaf` | `drawBroadleaf(ctx, cx, cy, r, seed, palette, variant)` (`variant`: `'auto'\|'green'\|'olive'\|'autumn'\|'cherry'`) |
| `drawPine` | `drawPine(ctx, cx, cy, r, seed, palette)` |
| `drawPalm` | `drawPalm(ctx, cx, cy, r, seed, palette)` |
| `drawRoadsideTree` | `drawRoadsideTree(ctx, cx, cy, r, opts)` (`{ outline, trunkCol, midCol, lightCol, withPit, seed }`) |
| `scatterCluster` | `scatterCluster(ctx, rx, ry, rw, rh, count, opts, regionMask)` (`opts`: `{ speciesMix, minRadius, maxRadius, seed, densityScale, palette, blockedTags, guardFn }`) |

### 5.7 `EffectsKit` (`engine/effects-kit.js` — Strict Zero-GC)
`cfg.effects`에 선언하면 `Game.init()`이 `EffectsKit.prepare(cfg.effects)`를 1회 실행하고 매 프레임 `renderBehind` / `renderAbove`를 자동 호출한다. 개별 메서드 직접 호출도 가능하다.

| `cfg.effects` 키 / 메서드 | 지원 옵션 및 기능 |
| --- | --- |
| `trafficLanes` / `renderTrafficLanes` | `[{ ax, ay, bx, by, count, speed, col, w?, h? }]` 직선 원경 차량 불빛 |
| `pathVehicles` / `renderPathVehicles` | `[{ points, style: 'bus'\|'shuttle'\|'car'\|'tram', count, duration\|speed, reverse, stopWindow: [s0, s1], stopAt, color, colorSecondary, colors }]` |
| `crowdStreams` / `renderCrowdStreams` | `[{ axis: 'x'\|'y', count, minX, maxX, baseY, spreadY, minY, maxY, xPositions, scale: 'mini'\|'small'\|'medium', layer: 'behind'\|'above', coats, staticPoints }]` |
| `watercraft` / `renderWatercraft` | `[{ type: 'yacht'\|'sailboat'\|'gondola'\|'ferry'\|'cyclist', x, y, minX, maxX, speed, dir, col, sailCol, accentCol }]` |
| `flickerLights` / `renderFlickerLights` | `[{ x, y, w, h, innerW, innerH, col, innerCol, baseAlpha, amp, speed, phase }]` |
| `beacons` / `renderBlinkingBeacons` | `[{ x, y, speed, phase, threshold, glowSize, coreSize, glowCol, coreCol, glowAlpha }]` |
| `mediaFacades` / `renderMediaFacades` | `[{ cx, topY, baseY, topHalfW, bottomHalfW, bandStep, bandH, speed, waveSpeed, crownGlow, reflectionY, reflectionW }]` (`HUE_LUT_64` 순환) |
| `fireworks` / `renderFireworks` | `[{ cx, cy, launchY, offset, period, col, mid, inner, maxR, glowCol, reflectionY }]` |
| `wordFireworks` / `renderWordFireworks` | `{ cx, cy, launchY, duration, scale, charGap, lineStep, spaceWidth, shows: [{ lines, main, edge, hi, halo }] }` (`PixelFont` 연동) |
| `plane` / `renderDistantPlane` | `{ x, y, speed, dir, bodyCol, trailCol, trailAlpha, strobeCol }` |
| `driftingSprites` / `renderDriftingSprite` | `[{ spriteKey, minX, maxX, baseY, speedX, speedY, ampY, phase, layer: 'behind'\|'above' }]` |
| `weather` / `renderWeather` | `{ type: 'none'\|'rain'\|'snow'\|'petals'\|'mist'\|'fireflies', count, speed, wind, color, colors, alpha, minX, maxX, minY, maxY }` |
