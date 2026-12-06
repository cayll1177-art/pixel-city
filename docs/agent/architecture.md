# 아키텍처 가이드 (Architecture)

## 1. 핵심 구조 원칙

`Pixel City`는 **도시 독립형 공통 엔진(`engine/`)**, **범용 픽셀 생성 키트(`engine/kits/`)**, 그리고 **매니페스트 기반 지연 로딩 도시 월드팩(`worlds/<city>/`)**을 엄격히 분리한다.

```text
pixel-city/
├── index.html                 # 진입점 및 공통 HUD 프레임
├── style.css                  # 16-bit 픽셀 UI 스타일 및 테마 토큰
├── engine/                    # 도시 독립형 공통 엔진 (특정 도시명/로직 금지)
│   ├── core.js                # PixelCity 네임스페이스, Manifest 레지스트리, MathUtils, ColorUtils, PathUtils, SoundEngine, InputManager
│   ├── draw-utils.js          # DrawUtils 16-bit 기하·디더링·클리핑 프리미티브
│   ├── composer.js            # SceneComposer (레이어 × 패스 파이프라인) & RegionMask (공간 영역 마스킹)
│   ├── kits/                  # 재사용 가능한 범용 픽셀 생성 키트 5종
│   │   ├── pixel-font.js      # PixelFont (5행 비트맵 폰트 렌더러)
│   │   ├── sky-water-kit.js   # SkyWaterKit (하늘 밴드, 천체 글로우, 별, 구름, 수면·반사·제방)
│   │   ├── terrain-kit.js     # TerrainKit (산맥, 암벽, 옹벽, 광장 타일, 계단, 도로, 난간, 성곽, 지면 디테일)
│   │   ├── arch-kit.js        # ArchKit (원경 스카이라인, 상업/주거/아파트, 4종 교량, 노점·벤치·가로등)
│   │   └── foliage-kit.js     # FoliageKit (침엽수, 활엽수/벚나무/단풍, 소나무, 야자수, 가로수 + RegionMask 스캐터)
│   ├── effects-kit.js         # EffectsKit (Strict Zero-GC 선언적 라이브 이펙트 러너)
│   ├── world.js               # CollisionSystem, Camera, DialogueSystem, Packed SpriteAtlas (baseSheet + extraSheet + disposeWorld)
│   ├── entities.js            # EntityFactory (perspective 깊이 스케일 + 플러그인 NPC 트레이트), EntityPool
│   └── renderer.js            # MapBackdrop/Renderer 싱글톤 버퍼, Game 루프, ?dev=1 검증 모드, O(1) 매니페스트 지연 로더
├── worlds/
│   ├── manifest.js            # 경량 도시 카탈로그 메타데이터 (초기 로드 O(1) 유지)
│   └── <city_slug>/           # 도시별 월드팩 (예: worlds/seoul/)
│       ├── map-config.js      # 팔레트, regions, walkableZones, colliders, landmarks, perspective, extraSkins, npcSpawns, effects
│       ├── sprites.js         # 도시 고유 랜드마크/소품 오프스크린 스프라이트 (world.buildSprites)
│       ├── backdrop.js        # SceneComposer 기반 Pass 1~3+ 배경 레이어 드로잉
│       └── effects.js         # 도시 고유 시그니처 실시간 연출 (Zero-GC)
└── docs/
    ├── agent/                 # 에이전트/개발자 공통 가이드 및 도시 생성 플레이북
    └── plan/                  # 일시별 플랜 문서셋
```

---

## 2. 모듈별 책임 경계

| 계층 / 모듈 | 허용되는 책임 | 금지 사항 |
| --- | --- | --- |
| `engine/core.js`, `draw-utils.js` | 네임스페이스, 매니페스트 레지스트리, Zero-GC 수학/색상 LUT/경로 보간, 타임라인 오디오, 입력, 픽셀 기하 프리미티브 | 특정 도시 좌표·색상·명칭 하드코딩 |
| `engine/composer.js` | `RegionMask`(수계/도로/광장/건물 영역 마스킹), `SceneComposer`(`L0_SKY`~`L7_MICRO_DETAIL` × `Pass 1..N` 정렬 실행 및 `maxPass` 지원) | 특정 도시 전용 레이어 로직 |
| `engine/kits/*`, `engine/effects-kit.js` | 파라미터 기반 16-bit 픽셀 생성 키트 및 선언적 Zero-GC 실시간 이펙트(교통, 경로 차량, 군중, 선박, 조명, 날씨, 불꽃) | 도시 고유 명칭·좌표 하드코딩, 렌더 루프 내 GC 유발 할당 |
| `engine/world.js`, `entities.js`, `renderer.js` | 충돌 판정, 카메라, 대화창, 단일 패킹 `SpriteAtlas`(`baseSheet` `256×240` + 선택적 `extraSheet`), `perspective` 원근 스케일, 플러그인 NPC 트레이트(`EntityFactory.registerTrait`), 싱글톤 버퍼 재사용, `disposeWorld()`, O(1) 지연 로딩(`loadWorld` / `switchWorld`), `?dev=1` 격리 검수 | 일반 사용자 HUD에 개발자 UI 노출, 비활성 도시 캔버스 메모리 누수 |
| `worlds/manifest.js` | 전체 도시의 경량 메타데이터(`id`, `name`, `country`, `title`, `scripts`) 등록 | 무거운 좌표/스프라이트 데이터 포함 |
| `worlds/<city>/` | 도시별 팔레트·지형·`regions`·`walkableZones`·랜드마크·NPC·`effects` 데이터, 도시 고유 스프라이트·배경 패스·시그니처 이펙트 | 전역 DOM 직접 조작, 개별 `window.addEventListener('load', ...)` 부팅 강제 |

---

## 3. 메모리 관리 및 확장 아키텍처

1. **O(1) 매니페스트 지연 로딩 (`Lazy World Loader`)**:
   - 초기 로드 시 `worlds/manifest.js`만 읽어 HUD 도시 선택기(`#hud-city-select`)에 전체 도시 목록을 채우고, 실제 부팅 또는 전환 시(`PixelCity.loadWorld(id)` / `PixelCity.switchWorld(id)`) 필요한 도시 스크립트만 동적 `<script>`로 순차 로드한다.
2. **단일 패킹 아틀라스 및 명시적 해제 (`PackedSpriteSheet` & `disposeWorld`)**:
   - 공용 캐릭터 9종 × 4방향 × 4프레임과 그림자·말풍선은 부팅 시 단 1장의 `SpriteAtlas.baseSheet`(`256×240`)에 패킹해 영구 재사용한다.
   - 도시에 `cfg.extraSkins`가 있으면 보조 시트 `extraSheet` 1장만 추가 생성한다.
   - 월드 전환 시 `SpriteAtlas.disposeWorld()`가 `props`, `worldSprites`, `extraSheet`의 모든 캔버스에 `width = 0; height = 0;`을 적용해 래스터 메모리를 즉시 반환하고 `EntityPool.dispose()`로 엔티티 풀을 비운다.
   - `MapBackdrop.canvas`와 `Renderer.bufferCanvas`는 싱글톤으로 재사용하며, 해상도가 달라질 때만 리사이즈한다.
3. **원근 깊이 스케일(`perspective`) 및 플러그인 NPC 트레이트(`registerTrait`)**:
   - `cfg.perspective = { minY, maxY, minScale, maxScale }` 설정 시 `EntityFactory.getPerspectiveScale(y)`가 캐릭터 크기와 이동 속도를 `y` 깊이에 비례해 보정한다(미지정 시 `1.0` 고정, 완전 하위 호환).
   - 내장 트레이트(`photographer`, `busker`, `umbrella`) 외에 월드팩이 `EntityFactory.registerTrait(name, { init, update, render })`로 도시 특화 NPC 행동을 주입할 수 있다.
4. **공통화 승격 원칙**:
   - 2개 이상의 도시에서 재사용 가능한 픽셀 드로잉·이펙트 로직은 월드팩에 복제하지 않고 `engine/kits/` 또는 `engine/effects-kit.js`로 승격한다.
