# 01. `Pixel RPG` → `Pixel City` 리브랜딩 및 잔재 정리 계획

## 1. 목표

프로젝트의 정체성을 단일 RPG 데모(`Pixel RPG` / `Namsan Demo`)에서 **세계 각국 주요 도시를 픽셀화해 탐험하는 `Pixel City`**로 통일한다. 코드, UI 문구, 주석, 에러 메시지, 문서 전반에 남아 있는 `PixelRPG` 및 `Namsan` 하드코딩 잔재를 누락 없이 정리한다.

---

## 2. 잔재 전수 조사 결과

### 2.1 전역 네임스페이스 (`PixelRPG` → `PixelCity`)

| 파일 | 현재 사용 형태 | 변경 대상 |
| --- | --- | --- |
| `engine/core.js` | `global.PixelRPG`, `PixelRPG.MathUtils` 등 | `global.PixelCity`, `PixelCity.*` |
| `engine/world.js` | `const PixelRPG = global.PixelRPG;` | `const PixelCity = global.PixelCity;` |
| `engine/entities.js` | `const PixelRPG = global.PixelRPG;`, `PixelRPG.Game.elapsed` | `const PixelCity = global.PixelCity;`, `PixelCity.Game.elapsed` |
| `engine/renderer.js` | `PixelRPG.boot`, `PixelRPG.Worlds`, `Unknown PixelRPG world pack` | `PixelCity.boot`, `PixelCity.Worlds`, `Unknown PixelCity world pack` |
| `worlds/seoul/map-config.js` | `PixelRPG.registerWorld('seoul', ...)` | `PixelCity.registerWorld('seoul', ...)` |
| `worlds/seoul/sprites.js` | `PixelRPG.Worlds.seoul` | `PixelCity.Worlds.seoul` |
| `worlds/seoul/backdrop.js` | `PixelRPG.Worlds.seoul`, `PixelRPG.MathUtils` | `PixelCity.Worlds.seoul`, `PixelCity.MathUtils` |
| `worlds/seoul/effects.js` | `PixelRPG.MapBackdrop.isCustom`, `PixelRPG.boot('seoul')` | `PixelCity.MapBackdrop.isCustom`, 부팅 로직은 `engine` 또는 `registry`로 이관 |

### 2.2 HTML / CSS / README 문구 및 주석

| 파일 | 위치 | 현재 내용 | 변경 방향 |
| --- | --- | --- | --- |
| `index.html` | `<title>` | `Namsan 16-Bit Pixel RPG Demo (1280x720 Wide HD)` | `Pixel City` (부팅 시 활성 도시명으로 동적 갱신: `Pixel City — Seoul`) |
| `index.html` | `#game-canvas` `aria-label` | `Namsan 16-bit pixel RPG world` | `Pixel City interactive world` |
| `index.html` | `#hud-zone-name` 초기값 | `Namsan Plaza` | 중립 초기값(`Loading...` 또는 빈 값 후 부팅 시 주입) |
| `index.html` | `#dialogue-speaker` 초기값 | `Namsan Octagonal Pavilion` | 빈 값(대화 열릴 때 동적 주입) |
| `index.html` | HTML 주석 | `Classic 16-Bit RPG Typewriter Dialogue Box`, `City-Agnostic PixelRPG Engine` | `Pixel City Dialogue Box`, `City-Agnostic PixelCity Engine` |
| `style.css` | 파일 헤더 주석 | `Namsan 16-Bit Pixel RPG Demo (HD 960x540)` | `Pixel City — Retro 16-Bit Pixel UI` (구 해상도 표기 `960x540`도 함께 제거) |
| `style.css` | 대화창 섹션 주석 | `Classic 16-Bit RPG Dialogue Box` | `Pixel City Dialogue Box` |
| `README.md` | 전체 | `PixelRPG 2D Engine`, `Pixel RPG engine`, `PixelRPG.boot` | `Pixel City` 프로젝트 소개 및 `PixelCity` API 기준으로 전면 개정 |
| `engine/*.js` | 파일 헤더 주석 | `PixelRPG Engine — core.js` 등 4개 파일 | `PixelCity Engine — core.js` 등으로 통일 |
| `engine/renderer.js` | 110행 주석 | `Blit cached 1280x720 HD Namsan panorama` | `Blit cached city backdrop` |

### 2.3 런타임 코드 내 서울(남산) 하드코딩 잔재

| 파일 | 위치 | 현재 내용 | 변경 방향 |
| --- | --- | --- | --- |
| `engine/world.js` | `CollisionSystem.getZoneName` (69행) | `return 'Namsan Mountain';` | `return getConfig().defaultZoneName \|\| PixelCity.activeWorld.title \|\| 'City';` |
| `engine/world.js` | `SpriteAtlas` (220~221행) | `cableCar: null, seoulDal: null` | `worldSprites: Object.create(null)`로 일반화 |

---

## 3. 네이밍 규칙 (확정안)

- **프로젝트 공식 명칭**: `Pixel City`
- **전역 JS 네임스페이스**: `window.PixelCity`
- **저장소 / 패키지 슬러그**: `pixel-city`
- **월드팩 ID**: 소문자 영문 도시 슬러그 (`seoul`, `tokyo`, `paris`, `new-york`)
- **월드팩 내부 빌더/렌더러 명칭**: `<City>SpriteBuilder`, `<City>BackdropRenderer`, `<City>Effects`

---

## 4. 리네이밍 검증 기준

1. 전체 저장소에서 `PixelRPG`, `Pixel RPG`, `pixel-rpg` 대소문자 무시 검색 시 결과 **0건** (플랜 문서의 히스토리 언급 제외).
2. `engine/`, `index.html`, `style.css`에서 `Namsan`, `Seoul`, `seoulDal` 등 특정 도시 고유명사 검색 시 결과 **0건** (단, `index.html`의 월드팩 스크립트 로더 또는 기본 부팅 ID 설정 제외).
3. 브라우저 로드 후 콘솔 에러 없이 서울 월드가 정상 부팅되고 이동·대화·사운드·UI 숨김이 동작할 것.
