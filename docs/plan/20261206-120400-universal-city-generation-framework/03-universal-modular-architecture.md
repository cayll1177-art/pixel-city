# 03. 범용 도시 생성을 위한 모듈형 아키텍처 설계

어떠한 지형·건축 양식·시간대·기후의 도시 레퍼런스 이미지가 입력되더라도 엔진 수정 없이 조합·확장할 수 있는 **범용 모듈형 아키텍처**를 정의한다.

---

## 1. 목표 디렉터리 및 모듈 구조

```text
pixel-city/
├── engine/
│   ├── core.js              # PixelCity 네임스페이스, MathUtils, ColorUtils, PathUtils, Sound, Input
│   ├── draw-utils.js        # 기본 픽셀 기하 프리미티브 (다각형, 직선, 타원/원, Bayer 디더링, 클리핑)
│   ├── composer.js          # [신규] SceneComposer (레이어 × 패스 파이프라인) & RegionMask (영역 마스킹)
│   ├── kits/                # [신규] 재사용 가능한 범용 픽셀 생성 키트
│   │   ├── pixel-font.js    # 3x5 / 5x5 비트맵 폰트 렌더러 (간판, 전광판, 불꽃 글씨 공용)
│   │   ├── sky-water-kit.js # 시간대별 하늘 밴드, 구름/별, 수면(강/바다/운하) 리플 및 반사광
│   │   ├── terrain-kit.js   # 산맥, 언덕, 암벽, 도로(차선/횡단보도), 석축 옹벽, 계단, 광장 타일링
│   │   ├── arch-kit.js      # 원경 스카이라인, 3/4 상업빌딩, 저층 주거, 아파트, 교량, 노점/어닝/가로등
│   │   └── foliage-kit.js   # 침엽수, 활엽수, 소나무, 야자수, 벚나무/단풍, 화단 + RegionMask 기반 숲 배치
│   ├── effects-kit.js       # [신규] Zero-GC 범용 라이브 이펙트 (경로 교통, 군중 스트림, 선박, 조명, 날씨)
│   ├── world.js             # CollisionSystem, Camera (줌/바운드), DialogueSystem, PackedSpriteSheet
│   ├── entities.js          # EntityFactory (원근 스케일 + 플러그인 NPC 트레이트) & EntityPool
│   └── renderer.js          # MapBackdrop, Renderer, Game 루프, 매니페스트 지연 로더 & 테마 적용
└── worlds/
    ├── manifest.js          # [신규] 등록 도시 카탈로그 메타데이터
    └── <city_slug>/         # 도시별 월드팩 (다단계 패스 구조)
        ├── map-config.js    # 공간 블루프린트, 팔레트, 지형 마스크 영역, 보행존, 충돌체, 랜드마크, 이펙트 설정
        ├── sprites.js       # 해당 도시 고유 랜드마크/소품 오프스크린 스프라이트
        ├── backdrop.js      # SceneComposer 기반 Pass 1 ~ Pass 3+ 레이어 드로잉 등록
        └── effects.js       # EffectsKit 프리셋 바인딩 + 도시 고유 시그니처 연출
```

---

## 2. 5대 도시 공간 아키타입 (Spatial Archetypes) 대응 설계

레퍼런스 이미지가 어떤 구도를 취하더라도 아래 5가지 표준 공간 아키타입(또는 하이브리드)으로 매핑할 수 있도록 카메라·지형·원근 설정을 일반화한다.

| 아키타입 | 대표 도시 예시 | 구도 특징 | 핵심 사용 키트 |
| --- | --- | --- | --- |
| **A. 파노라마 전망형 (Overlook Panorama)** | 서울 남산, 피렌체 미켈란젤로 광장, 리우 코르코바두 | 근경 고지대 광장/산책로 + 중경 강/도심 + 원경 수평선 | `TerrainKit`(옹벽/계단), `SkyWaterKit`, 원경 `ArchKit` |
| **B. 수변·운하 교차형 (Waterfront & Canal)** | 베네치아, 암스테르담, 파리 센강, 싱가포르 마리나베이 | 수계가 화면 중앙/대각선을 관통, 다리와 양안 보행 데크 연결 | `SkyWaterKit`(수면 반사), `ArchKit`(아치/트러스 교량), 수상 이동체 |
| **C. 고밀도 도심·교차로형 (Urban Canyon & Crossing)** | 도쿄 시부야/신주쿠, 뉴욕 타임스스퀘어, 서울 명동 | 하늘 비중이 낮고 3/4 시점 빌딩숲·네온사인·대규모 횡단보도 중심 | `ArchKit`(고층/상업/네온), `PixelFont`, `EffectsKit`(군중/차량/미디어파사드) |
| **D. 해안·절벽 마을형 (Coastal & Terraced Cliff)** | 산토리니, 아말피, 부산 감천/해운대, 시드니 하버 | 바다 파도/백사장/항만 + 계단식 경사 지형 건축물 | `SkyWaterKit`(파도/해안선), `TerrainKit`(단차 테라스), 선박/갈매기 |
| **E. 역사·성곽 광장형 (Historic Plaza & Citadel)** | 교토 기온, 프라하 구시가지, 로마 콜로세움 주변 | 석조/목조 전통 건축, 성벽, 첨탑/돔, 돌바닥 광장과 노천카페 | `ArchKit`(박공/돔/첨탑/아케이드), `TerrainKit`(코블스톤 패턴) |

---

## 3. 핵심 공통 모듈 상세 규약

### 3.1 `SceneComposer` & `RegionMask` (`engine/composer.js`)
- **`RegionMask` (공간 영역 레지스트리)**:
  - 월드팩이 `water`(수계), `road`(차도), `plaza`(보도/광장), `buildingFootprint`(건물 바닥) 폴리곤/사각형을 등록하면 `mask.isBlocked(x, y, ['water', 'road'])`로 즉시 판별한다.
  - 식생 클러스터(`FoliageKit.scatterTrees`), 잔디/바위 스캐터, 정적 군중 배치기는 `RegionMask`를 자동 참조하여 **물 위나 차도 한가운데 나무가 심어지는 문제를 아키텍처 레벨에서 원천 방지**한다.
- **`SceneComposer` (레이어 × 패스 파이프라인)**:
  - 표준 깊이 레이어(`L0_SKY`, `L1_HORIZON`, `L2_WATER_TERRAIN`, `L3_DISTRICTS`, `L4_ROADS_PLAZAS`, `L5_LANDMARKS`, `L6_FOLIAGE_LIGHTING`, `L7_MICRO_DETAIL`) 순서대로 드로잉 작업을 정렬 실행한다.
  - 각 드로잉 단계에 `pass: 1 | 2 | 3` 태그를 부여하여, 패스별 누적 렌더링 및 디버그 검증을 지원한다.

### 3.2 범용 픽셀 생성 키트 (`engine/kits/*`)
모든 키트 함수는 **특정 도시 색상을 하드코딩하지 않고 `palette` 및 옵션 객체를 주입받는 순수 파라미터 함수**로 작성한다.

1. **`SkyWaterKit`**:
   - `drawSkyBands(ctx, width, bands, ditherHeight)`: 주간·석양·야경·새벽 등 임의 개수의 하늘 밴드와 Bayer 디더링 경계 생성.
   - `drawCelestialGlow(ctx, cx, cy, rings)` / `drawStars(ctx, rect, density, seed)` / `drawClouds(ctx, clouds, palette)`.
   - `drawWaterBody(ctx, region, bands, rippleOpts)` & `drawWaterReflection(ctx, x, y, w, h, color, seed)`: 강·바다·운하의 깊이 그라데이션, 물결, 건물/네온 수면 반사 표현.
2. **`TerrainKit`**:
   - `drawMountainRidge`, `drawRockCliff`, `drawRetainingWall`, `drawPavedPlaza`(다각형 클리핑 + 아이소메트릭/직교/코블스톤 타일 패턴), `drawParapetStairs`, `drawRoadPath`(연석 + 아스팔트/돌길 + 중앙선/횡단보도).
3. **`ArchKit`**:
   - `drawDistantSkyline(ctx, range, baseY, styleOpts)`: 원경 빌딩 실루엣 및 점등 창문 자동 생성.
   - `drawCommercialBuilding(ctx, spec)`: 3/4 시점 상가/오피스 빌딩(외벽, 우측 입체 음영면, 지붕 스타일, 창문 그리드, 어닝, 전면/돌출 간판 슬롯).
   - `drawResidentialBlock(ctx, spec)`: 저층 타운하우스/빌라/전통 가옥/중층 아파트 변형 생성.
   - `drawBridge(ctx, spec)`: 거더교, 트러스교, 아치교, 현수교 스타일 파라미터 지원.
   - `drawStreetFurniture(ctx, type, x, y, style)`: 벤치, 가로등, 석등, 버스/트램 정류장, 노점 부스, 파라솔 테이블.
4. **`FoliageKit`**:
   - 수종 프리셋(`conifer`, `broadleaf`, `autumnOak`, `redPine`, `cherryBlossom`, `palm`, `cypress`, `shrub`) 제공.
   - `scatterCluster(ctx, bounds, count, speciesMix, regionMask, seed)`: Y-정렬 및 금지 영역(`water`, `road`, `plaza`) 자동 회피 배치.
5. **`PixelFont`**:
   - 영문/숫자/기본 기호 `3×5`, `5×5` 글리프 통합, 외곽선(outline)·스케일·자간 옵션 지원.

### 3.3 선언적 라이브 이펙트 키트 (`engine/effects-kit.js`)
월드팩의 `MAP_CONFIG.effects`에 데이터만 선언하면 코드 작성 없이도 즉시 동작하는 Zero-GC 이펙트 러너를 제공한다.
- `trafficRoutes`: 폴리라인 경로 + 차량 스타일(`car`, `bus`, `tram`, `train`) + 정류장 정차 구간(`stopRange`) 지원.
- `crowdStreams`: 가로/세로/폴리라인 보행 구간 + 인원수 + 의상 팔레트 + 보행 속도.
- `watercraftRoutes`: 유람선, 요트, 곤돌라, 페리, 바지선 왕복/순환.
- `blinkingBeacons` & `streetlamps`: 항공장애등, 등대, 가로등 글로우, 네온 점멸, 미디어 파사드 웨이브.
- `weather`: `none | rain | snow | petals | mist | fireflies` 파티클 및 노면 반사 프리셋.
- `skyShows`: 불꽃놀이(`bursts`), 픽셀 텍스트 불꽃놀이(`wordBursts`), 항공기/열기구.

### 3.4 엔티티 범용성 확장 (`engine/entities.js`)
- **원근 깊이 스케일(`depthScale`)**:
  - `config.perspective = { minY, maxY, minScale, maxScale }`가 설정되면 플레이어와 NPC의 렌더링 크기 및 이동 속도를 `y` 깊이에 비례해 미세 보정(기본값 `1.0` 고정으로 하위 호환 100% 유지).
- **플러그인형 NPC 트레이트(`EntityFactory.registerTrait`)**:
  - 기존 `cameraFlash`, `isBusker`를 내장 트레이트(`photographer`, `busker`)로 분리하고, 월드팩이 커스텀 트레이트(예: `umbrella`, `cafeSeated`, `lanternHolder`)를 등록할 수 있게 개방한다.
