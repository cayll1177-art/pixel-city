# 코드 작성 규칙 (Coding Standards)

## 1. 기술 스택 및 실행 환경

- **런타임**: Zero-dependency Vanilla HTML5 Canvas 2D + ES6+ 브라우저 자바스크립트
- **모듈 패턴**: IIFE (`(function (global) { 'use strict'; ... })(window);`) 기반 네임스페이스 등록
- **전역 네임스페이스**: `window.PixelCity` 단일 네임스페이스만 사용한다.

---

## 2. 재사용성 및 중복 제거 원칙

1. **재사용성 극대화**: 엔진(`engine/`) 및 픽셀 키트(`engine/kits/`)의 함수·모듈은 특정 도시나 단일 화면에 종속되지 않도록 순수 파라미터와 중립 기본값으로 설계한다.
2. **중복 제거**: 2곳 이상 반복되는 기하 연산, 색상/테마 적용, 픽셀 드로잉 패턴은 `DrawUtils`, `ColorUtils`, `PathUtils` 또는 `engine/kits/*`로 추상화한다.
3. **단일 책임**: 데이터 정의(`map-config.js`), 정적 스프라이트 캐싱(`sprites.js`), 다단계 정적 배경(`backdrop.js`), 실시간 애니메이션(`effects.js`)의 역할을 분리한다.

---

## 3. Strict Zero-GC 및 런타임 메모리 규약

60fps 메인 루프(`Game.loop`, `EntityPool.updateAll`, `Renderer.render`, `EffectsKit.render*`, `world.renderBehindEntities` / `renderAboveEntities`)에서는 **프레임당 힙 할당 0건(Strict Zero-GC)**을 원칙으로 한다.

### 3.1 동적 색상 문자열 결합 금지
- **금지**: 렌더 루프 내부에서 `'rgba(255, 224, 143, ' + alpha.toFixed(2) + ')'` 또는 `'hsla(' + hue + ', 82%, 72%, 0.42)'` 같은 동적 문자열 결합 및 `.toFixed()` 호출 금지.
- **표준 패턴**:
  1. **투명도 변화**: 고정 Hex 컬러 + `ctx.globalAlpha`를 사용하고 블록 종료 시 반드시 `ctx.globalAlpha = 1`로 복원하거나, `ColorUtils.fillRectAlpha(ctx, x, y, w, h, hex, alpha)`를 사용한다.
  2. **색상 순환(무지개/미디어 파사드)**: `ColorUtils.HUE_LUT_64`, `ColorUtils.HUE_LUT_BRIGHT_64` 또는 초기화 시 `ColorUtils.buildHueLUT(steps, sat, light)`로 생성한 테이블을 정수 인덱싱(`lut[idx & 63]`)한다.

### 3.2 렌더 루프 내 객체·배열·클로저 할당 금지
- **금지**: `render*` / `update*` 함수 내부에서 인라인 배열 리터럴(`[...]`), 객체 리터럴(`{...}`), 클로저/화살표 함수(`const draw = () => ...`), `new Array` 등 생성 금지.
- **표준 패턴**:
  - 상수 팔레트, 사전 계산 삼각함수 테이블(`Float32Array`), 헬퍼 함수는 **모듈 스코프로 호이스팅**한다.
  - 스크래치 벡터(`MathUtils._vecA`, `_vecB`, `_vecC` 또는 모듈 스코프 `_pt`)를 재사용한다.
  - 폴리라인 경로는 월드 부팅 시 `PathUtils.compile(pts)` 또는 `EffectsKit.prepare(cfg.effects)`로 1회 사전 컴파일하고 런타임에는 `PathUtils.sample(compiled, t, outVec)`만 호출한다.
  - 오디오 연속 음 재생은 `setTimeout` 클로저 대신 `SoundEngine.playToneAt(freq, dur, type, vol, delaySec)` 타임라인 스케줄링을 사용한다.

### 3.3 오프스크린 캔버스 재사용 및 명시적 해제
- **싱글톤 버퍼 재사용**: `MapBackdrop.canvas`와 `Renderer.bufferCanvas`는 최초 1회 생성 후 재사용하며, 해상도가 달라질 때만 `width`/`height`를 갱신한다.
- **월드 전환 메모리 반환**: 월드 전용 오프스크린 캔버스(`SpriteAtlas.props`, `SpriteAtlas.worldSprites`, `SpriteAtlas.extraSheet`)는 월드 전환 직전 `SpriteAtlas.disposeWorld()`로 `canvas.width = 0; canvas.height = 0;`을 호출해 브라우저 래스터 메모리를 즉시 해제한다.
- **픽셀 선명도 유지**: 모든 캔버스 컨텍스트는 `imageSmoothingEnabled = false`를 유지하고, 드로잉 좌표는 `Math.round()` / `Math.floor()` 정수 연산을 사용한다. `createLinearGradient`와 `shadowBlur`는 사용하지 않는다.

---

## 4. 네이밍 및 주석 규칙

- **네임스페이스 / 파일**: 프로젝트명 `Pixel City`, 전역 객체 `PixelCity`, 월드팩 폴더는 소문자 영문 도시 슬러그(`seoul`, `tokyo`, `paris`).
- **주석**: 자명한 코드 설명은 피하고, 좌표계·레이어 순서·제약 조건 등 의도가 필요한 부분만 간결하게 작성한다.
- **사용자 노출 메시지**: 사용자에게 보여지는 안내/설명/에러 설명 문서는 한국어 기준(인게임 영문 레트로 UI 라벨은 브랜드 톤에 맞게 일관 유지)으로 명확히 관리한다.
