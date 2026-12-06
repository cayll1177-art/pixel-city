# 02. 다중 도시 확장 관점의 공통화 분석

## 1. 평가 요약

서울을 시작으로 도쿄, 파리, 뉴욕 등 세계 각국 주요 도시를 추가한다는 관점에서 현재 아키텍처의 공통화 성숙도는 **중상(약 65/100)** 수준이다.

- **잘 되어 있는 부분**: `engine/`과 `worlds/<city>/`의 물리적 분리, `registerWorld` 기반 플러그인 훅, 데이터 중심의 `MAP_CONFIG` 스키마.
- **보완이 필요한 부분**: 엔진 내부에 남아 있는 서울 전용 엔티티/스프라이트 가정, 런타임 도시 전환(`switchWorld`) 부재, 도시별 UI 테마/메타데이터 미분리, 공통 픽셀 드로잉 헬퍼의 `worlds/seoul/backdrop.js` 내 고립.

---

## 2. 영역별 상세 진단

### 2.1 이미 잘 공통화된 영역 (유지 및 강화)

| 영역 | 현재 구현 | 평가 |
| --- | --- | --- |
| 디렉터리 분리 | `engine/` (4파일) vs `worlds/seoul/` (4파일) | 우수 — 도시 추가 시 `worlds/<city>/` 폴더만 신설하면 됨 |
| 월드 등록 훅 | `registerWorld(id, { config, buildSprites, renderBackdrop, renderBehindEntities, renderAboveEntities })` | 우수 — 렌더링 파이프라인의 3단계 확장 포인트 제공 |
| 동적 설정 참조 | `const getConfig = () => activeWorld.config;` | 우수 — 엔진 모듈이 설정을 정적으로 캐싱하지 않음 |
| 충돌/카메라/대화 | 다각형 walkableZones, AABB colliders, 반경 기반 landmarks | 우수 — 도시 지형에 무관하게 동작 |

### 2.2 공통화가 미흡한 영역 (개선 과제)

#### 과제 A. 엔진 내부의 서울 전용 엔티티·스프라이트 결합 (우선순위: 높음)
- **현상**:
  - `engine/world.js`: `SpriteAtlas`에 `cableCar`, `seoulDal` 프로퍼티가 직접 선언되어 있고, `CollisionSystem.getZoneName()` 폴백이 `'Namsan Mountain'`으로 하드코딩됨.
  - `engine/entities.js`: `EntityPool.init()`이 `getConfig().cableCars.map(...)`, `getConfig().ferries.map(...)`, `getConfig().birds.map(...)`을 무조건 호출함. 케이블카나 페리가 없는 도시(예: 파리, 교토)를 추가하면 즉시 `TypeError` 발생.
  - `EntityFactory.createFerry`는 한강 유람선 색상/크기가 하드코딩되어 있고, `createCableCar`는 `SpriteAtlas.cableCar`를 직접 참조함.
- **개선안**:
  - 모든 선택적 배열을 안전하게 폴백 처리(`(cfg.birds || []).map(...)`).
  - `SpriteAtlas.worldSprites` 맵으로 도시 고유 스프라이트를 격리.
  - 케이블카·페리처럼 도시 특화 움직이는 요소는 `worldPack.createEntities(factory, config)` 또는 `renderBehindEntities` / `ySortList` 주입 훅으로 이관.

#### 과제 B. 런타임 다중 도시 전환(Hot-Swap) 부재 (우선순위: 높음)
- **현상**:
  - `worlds/seoul/effects.js` 말미에 `window.addEventListener('load', () => PixelRPG.boot('seoul'))`가 하드코딩되어 있어, 2개 이상의 도시 스크립트를 로드하면 부팅 충돌이 발생함.
  - `Game.init()`이 1회 실행을 전제로 작성되어 있어, 재호출 시 `InputManager`, `Renderer`, `DialogueSystem`, HUD 버튼의 이벤트 리스너가 중복 바인딩됨.
  - 도시 전환 시 `SpriteAtlas.props` 초기화, `DialogueSystem.close()`, `Camera.snapTo(newSpawn)` 등의 정리(teardown) 절차가 없음.
- **개선안**:
  - 부팅 책임을 개별 월드팩에서 제거하고 `worlds/registry.js` + `PixelCity.init()` / `PixelCity.switchWorld(worldId)`로 일원화.
  - `Game.init()`을 **1회 초기화(`bindEvents`)**와 **월드 로드(`loadWorld(worldId)`)**로 분리.
  - 도시 메타데이터(`id`, `name`, `country`, `subtitle`, `defaultZoneName`, `theme`)를 표준화하여 상단 도시 선택 UI와 자동 연동.

#### 과제 C. 공통 픽셀 드로잉 유틸리티의 중복 위험 (우선순위: 중간)
- **현상**:
  - `worlds/seoul/backdrop.js` 하단(2037~2329행)에 `_fillPoly`, `_drawStrokePath`, `_drawLineThick`, `_fillPixelDisc`, `_drawMountainRidge` 같은 범용 2D 픽셀 도형 헬퍼가 `SeoulBackdropRenderer` 내부 프라이빗 메서드로 묶여 있음.
  - 도쿄·파리 등 신규 도시 추가 시 동일 헬퍼가 그대로 복사·붙여넣기될 가능성이 높음.
- **개선안**:
  - 범용 기하/픽셀 헬퍼를 `engine/draw-utils.js` (또는 `PixelCity.DrawUtils`)로 승격하여 모든 월드팩이 공유.

#### 과제 D. 도시별 UI 테마 토큰 미분리 (우선순위: 중간)
- **현상**:
  - `style.css`의 `:root` 변수가 남산 석양 톤(`#14100d`, `#df9a57` 등)으로 고정되어 있음.
  - 야경 도시(도쿄 신주쿠), 설경 도시(삿포로/레이캬비크), 청량한 낮 도시(산토리니) 추가 시 UI와 캔버스 색감이 괴리될 수 있음.
- **개선안**:
  - `worldPack.theme`에 선택적 CSS 변수 오버라이드 객체를 두고, `switchWorld()` 시 `document.documentElement.style.setProperty(...)`로 적용.

#### 과제 E. 캐릭터 스킨 및 NPC 특성의 확장성 (우선순위: 낮음)
- **현상**:
  - `SpriteAtlas.SKINS`(9종)가 `engine/world.js`에 고정되어 있으며 `isBusker` 기타 렌더링이 `EntityFactory.renderCharacter`에 하드코딩됨.
- **개선안**:
  - 기본 공용 스킨셋은 엔진에 유지하되, 월드팩이 `config.extraSkins`로 도시별 의상(예: 기모노, 트렌치코트, 한복 등)을 추가할 수 있게 확장.

---

## 3. 목표 아키텍처 (Target WorldPack Contract)

```js
PixelCity.registerWorld('tokyo', {
  id: 'tokyo',
  name: 'Tokyo',
  country: 'Japan',
  title: 'Shibuya & Tokyo Tower',
  defaultZoneName: 'Shibuya Crossing',
  theme: {
    '--ui-accent': '#ff6b9d',
    '--ui-bg': '#151421'
  },
  config: MAP_CONFIG,
  buildSprites(atlas, config) {},
  renderBackdrop(ctx, config, utils) {},
  createEntities(factory, config) { return []; }, // 선택적 Y-sort 엔티티
  renderBehindEntities(ctx, elapsed, config, utils, atlas) {},
  renderAboveEntities(ctx, elapsed, config, utils) {}
});
```
