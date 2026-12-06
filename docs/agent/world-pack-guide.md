# 신규 도시 월드팩 제작 가이드 (World Pack Guide)

새로운 도시(예: `tokyo`, `paris`, `venice`, `london`)를 추가할 때 따르는 표준 파일 구조, WorldPack 계약, 매니페스트 등록 및 3-Pass 제작 가이드다.
레퍼런스 이미지를 기반으로 도시를 생성할 때는 [city-generation-playbook.md](./city-generation-playbook.md)의 7-Point 해부 및 4-Stage 검수 절차를 함께 따른다.

---

## 1. 디렉터리 및 파일 구성

`worlds/<city_slug>/` 폴더를 만들고 아래 4개 파일로 역할을 분리한다(도시 규모가 크면 `backdrop.js`를 `backdrop-pass1.js`, `backdrop-pass2.js`, `backdrop-pass3.js`로 분할해도 동일하게 동작한다).

| 파일 | 역할 |
| --- | --- |
| `map-config.js` | 해상도(`1280×720`), `defaultZoneName`, `palette`, `regions`(지형 마스크), `perspective`(선택), `extraSkins`(선택), `spawn`, `walkableZones`, `colliders`, `landmarks`, `npcSpawns`, `foregroundProps`, `effects`(선언적 `EffectsKit` 설정) 정의 및 `PixelCity.registerWorld` 호출 |
| `sprites.js` | 해당 도시 고유의 랜드마크·전경 소품·탈것 오프스크린 스프라이트 생성 (`world.buildSprites(atlas, cfg)`) |
| `backdrop.js` | `SceneComposer.defineBackdrop` 기반 Pass 1 → Pass 2 → Pass 3(+) 정적 도시 파노라마 렌더링 |
| `effects.js` | 선언적 `cfg.effects`로 커버되지 않는 도시 고유 시그니처 실시간 애니메이션 (`world.renderBehindEntities`, `world.renderAboveEntities` — Strict Zero-GC 필수) |

---

## 2. 필수 WorldPack 계약 (`map-config.js`)

```js
PixelCity.registerWorld('<city_slug>', {
  id: '<city_slug>',
  name: '<City Display Name>',      // 예: 'Tokyo'
  country: '<Country>',             // 예: 'Japan'
  title: '<City Panorama Title>',   // 예: 'Shibuya & Tokyo Tower'
  defaultZoneName: '<Default Zone>',
  theme: null,                      // 선택적 CSS 변수 오버라이드 (예: { '--hud-accent': '#f0829d' })
  config: MAP_CONFIG,
  buildSprites: null,
  renderBackdrop: null,
  renderBehindEntities: null,
  renderAboveEntities: null,
  createEntities: null              // 선택적 커스텀 Y-정렬 엔티티 팩토리 훅
});
```

### 2.1 확장 `MAP_CONFIG` 필드 명세

| 필드 | 형식 및 설명 |
| --- | --- |
| `regions` | `RegionMask` 자동 등록 영역 배열: `[{ tag: 'water'\|'road'\|'plaza'\|'building', polygon: [[x,y], ...] }]` 또는 `{ tag, rect: [x, y, w, h] }` / `{ tag, x, y, w, h }`. `FoliageKit.scatterCluster`와 `TerrainKit.scatterGroundDetails`가 자동 회피한다. |
| `effects` | `EffectsKit.prepare(cfg.effects)`에 전달되는 선언적 Zero-GC 이펙트 설정 (`trafficLanes`, `pathVehicles`, `crowdStreams`, `watercraft`, `flickerLights`, `beacons`, `mediaFacades`, `fireworks`, `wordFireworks`, `plane`, `driftingSprites`, `weather`). |
| `perspective` | 선택적 원근 깊이 스케일: `{ minY: 320, maxY: 700, minScale: 0.78, maxScale: 1.08 }`. 미지정 시 `1.0` 고정. |
| `extraSkins` | 공용 9종 스킨(`0..8`) 외에 도시 전용 NPC 스킨 팔레트 배열. `SpriteAtlas.extraSheet`에 단일 패킹되며 인덱스 `9`부터 참조한다. |
| `npcSpawns[].traits` | 내장 트레이트(`'photographer'`, `'busker'`, `'umbrella'`) 또는 `EntityFactory.registerTrait(name, { init, update, render })`로 등록한 커스텀 트레이트 이름 배열. |

---

## 3. 매니페스트 등록 (`worlds/manifest.js`) — O(1) 지연 로딩

신규 도시는 `index.html`에 `<script>`를 직접 추가하지 않고 `worlds/manifest.js`에만 메타데이터와 스크립트 경로를 등록한다. HUD 도시 선택기(`#hud-city-select`)에 즉시 표시되며, 사용자가 해당 도시를 선택하거나 `?city=<city_slug>`로 진입할 때만 온디맨드로 로드된다.

```js
PixelCity.registerManifest([
  // 기존 도시...
  {
    id: '<city_slug>',
    name: '<City Display Name>',
    country: '<Country>',
    title: '<City Panorama Title>',
    scripts: [
      'worlds/<city_slug>/map-config.js',
      'worlds/<city_slug>/sprites.js',
      'worlds/<city_slug>/backdrop.js',
      'worlds/<city_slug>/effects.js'
    ]
  }
]);
```

---

## 4. `SceneComposer.defineBackdrop` 3-Pass 작성 예시 (`backdrop.js`)

`SceneComposer.defineBackdrop`을 사용하면 `?city=<id>&dev=1&maxPass=1|2|3` 및 키보드 `1`/`2`/`3`/`0`으로 패스별 누적 결과를 즉시 검수할 수 있다.

```js
(function (global) {
  'use strict';

  const PixelCity = global.PixelCity;

  PixelCity.SceneComposer.defineBackdrop('<city_slug>', function (composer, cfg, kits) {
    const p = cfg.palette;

    // Pass 1: 하늘·수평선·수계·지형 매스·도로/광장·RegionMask 등록
    composer.pass(1, 'layout-and-masks', function (ctx, mask) {
      kits.SkyWaterKit.drawSkyBands(ctx, cfg.width, cfg.skyBands, cfg.skyDitherSeams);
      kits.SkyWaterKit.drawClouds(ctx, cfg.clouds, p);
      kits.TerrainKit.drawMountainLayers(ctx, cfg.mountainLayers);
      kits.SkyWaterKit.drawWaterBody(ctx, cfg.waterBands, cfg.waterRipples);
      kits.TerrainKit.drawRoadPath(ctx, cfg.mainRoad, { outline: p.outline, centerDashCol: '#e0c68b' });
      // cfg.regions 외에도 필요 시 동적 마스크 추가 가능
      // mask.addPoly('plaza', cfg.plazaPoly);
    });

    // Pass 2: 랜드마크·지구 건축군·교량/계단/옹벽·RegionMask 기반 식생
    composer.pass(2, 'structures-and-foliage', function (ctx, mask) {
      kits.ArchKit.drawDistantSkyline(ctx, { x0: 0, x1: 800, baseY: 225 });
      kits.ArchKit.drawBridge(ctx, { x1: 180, y1: 240, x2: 140, y2: 350, style: 'arch' });
      kits.FoliageKit.scatterCluster(ctx, 400, 320, 260, 120, 32, {
        speciesMix: ['conifer', 'broadleaf', 'pine'],
        palette: p
      }, mask);
    });

    // Pass 3: 광장 타일·간판(PixelFont)·어닝·가로등/벤치·접지 디테일
    composer.pass(3, 'micro-details-and-fixtures', function (ctx, mask) {
      kits.TerrainKit.drawPavedPlaza(ctx, cfg.plazaPoly, {
        baseCol: p.plazaTileA,
        tileB: p.plazaTileB,
        gridCol: p.plazaGrid,
        style: 'isometric'
      });
      kits.TerrainKit.scatterGroundDetails(ctx, { x: 200, y: 440, w: 480, h: 240 }, 100, {
        outline: p.outline
      }, mask);
      kits.PixelFont.drawText(ctx, 'WELCOME', 640, 280, {
        scale: 2, color: '#ffe680', outlineColor: p.outline, align: 'center'
      });
    });
  });
})(window);
```

*(세밀한 깊이 제어가 필요하면 `composer.layer('L0_SKY', 1, 'sky', fn)` 형태로 `L0_SKY`~`L7_MICRO_DETAIL` 레이어를 함께 지정할 수 있다.)*

---

## 5. 신규 도시 추가 체크리스트

1. **매니페스트 & 무엔진 수정**: `worlds/manifest.js`에 등록하고 `engine/` 코드를 수정하지 않고도 `?city=<city_slug>` 및 HUD 도시 전환이 정상 동작하는지 확인한다.
2. **보행·충돌·상호작용 정합성**: `?city=<city_slug>&dev=1`에서 `D` 키를 눌러 `spawn`이 `walkableZones` 내부에 있고, 모든 구역 간 이동과 `landmarks` 상호작용 반경이 연결되는지 확인한다.
3. **최소 3-Pass 단계 검수**: `maxPass=1` → `2` → `3` 및 `&ref=<imgUrl>` 대조를 통해 구도 비율, 수계/도로 식생 침범 0건(`RegionMask`), 3/4 입체감, Dead Zone 부재를 모두 검증한다.
4. **Strict Zero-GC 및 수명주기 준수**:
   - `effects.js` 렌더 함수 내 동적 `rgba`/`hsla` 문자열 결합, 인라인 배열·객체·클로저 생성이 **0건**인지 확인한다.
   - `effects.js`에 개별 `window.addEventListener('load', ...)` 부팅 코드를 넣지 않는다.
   - 도시 전환 시 `SpriteAtlas.props` / `worldSprites` / `extraSheet`가 누수 없이 해제되고 재진입 시 깨끗이 복원되는지 확인한다.
5. **공통화 승격**: 2개 이상 도시에서 재사용 가능한 픽셀 드로잉·이펙트 패턴이 생기면 복제하지 않고 `engine/kits/` 또는 `engine/effects-kit.js`로 승격한다.
