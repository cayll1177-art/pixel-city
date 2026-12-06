# 02. 메모리 효율성 및 Zero-GC 런타임 최적화 설계

다수의 고밀도 도시 월드팩을 추가하더라도 초기 로딩 속도와 런타임 메모리, 60fps 프레임 안정성을 일정하게 유지하기 위한 엔진 최적화 설계다.

---

## 1. 오프스크린 캔버스 통합 및 수명주기 관리

### 1.1 단일 패킹 아틀라스 (`PackedSpriteSheet`) 도입
- **현행 문제**: 캐릭터 스킨 9종 × 4방향 × 4프레임 = 144개의 개별 `<canvas>` 생성.
- **개선 설계**:
  - 공용 캐릭터·그림자·말풍선은 엔진 최초 부팅 시 **단 1장의 공용 아틀라스 캔버스**(예: `256×240`, 약 245KB)에 그리드 패킹하여 영구 재사용한다.
  - 도시가 `extraSkins`를 정의한 경우에만 별도의 보조 시트 1장에 추가 스킨을 패킹하고, 도시 전환 시 보조 시트만 해제한다.
  - 렌더링 시 `ctx.drawImage(sheet, frame.sx, frame.sy, 16, 24, rx - 8, ry - 22, drawW, drawH)`를 사용하여 DOM 노드 수를 95% 이상 줄이고 원근 스케일링(`drawW`, `drawH`)까지 동시에 지원한다.

### 1.2 프레임 버퍼 싱글톤 재사용 및 명시적 해제 (`CanvasLifecycle`)
- `MapBackdrop.canvas`와 `Renderer.bufferCanvas`는 최초 1회만 생성하고, 월드 전환 시 해상도가 같으면 `clearRect`만 수행하며 해상도가 다를 때만 `width` / `height`를 갱신한다.
- 월드 전용 오프스크린 캔버스(`SpriteAtlas.props`, `SpriteAtlas.worldSprites`)는 `SpriteAtlas.disposeWorld()`를 통해 전환 직전 반드시 `canvas.width = 0; canvas.height = 0;`을 호출해 브라우저 래스터 메모리를 즉시 반환한다.

---

## 2. 완전 Zero-GC 실시간 이펙트 규약

### 2.1 문자열 결합 없는 투명도·색상 처리 (`ColorUtils`)
- **금지 패턴**: `render*` 루프 내부에서 `'rgba(...,' + alpha.toFixed(2) + ')'` 또는 `'hsla(' + hue + ...)'` 문자열 동적 생성 금지.
- **표준 패턴**:
  1. **알파 변화**: 고정 Hex 컬러(`ctx.fillStyle = '#ffe08f'`) + `ctx.globalAlpha = flicker` 사용 후 루프 종료 시 `ctx.globalAlpha = 1` 복원.
  2. **색상 순환(무지개/미디어 파사드)**: 초기화 시점에 32~64단계 Hex 색상 배열(`HUE_LUT`)을 1회 생성해 두고 런타임에는 `HUE_LUT[(Math.floor(elapsed * speed) + i) & 63]` 정수 인덱싱만 수행.

### 2.2 정적 설정 분리 및 사전 컴파일된 경로 (`CompiledPath`)
- 폴리라인 경로(`[[x0,y0], [x1,y1], ...]`)는 월드 로드 시 `PathUtils.compile(points)`로 각 구간의 누적 거리와 전체 길이를 1회 사전 계산한다.
- 런타임(`update` / `render`)에는 클로저나 배열 생성 없이 `PathUtils.sample(compiledPath, t, outVec)`로 일정 속도 보간 좌표만 스크래치 벡터(`outVec`)에 기록한다.
- 불꽃놀이(`bursts`), 군중 밴드(`crowdBands`), 코트 색상 팔레트 등 모든 상수 테이블은 함수 외부 또는 `MAP_CONFIG` 초기화 데이터로 고정한다.

### 2.3 오디오 스케줄링 무할당화
- `SoundEngine.interact()`의 `setTimeout(() => ...)` 클로저를 제거하고 Web Audio API의 `osc.start(now + 0.055)` 타임라인 스케줄링으로 대체한다.

---

## 3. 매니페스트 기반 지연 로딩 (`Lazy World Loader`)

도시가 10개 이상으로 늘어나도 초기 페이지 로드 비용이 **O(1)**(현재 선택된 1개 도시 분량)로 유지되도록 구성한다.

### 3.1 `worlds/manifest.js` 경량 카탈로그
- 초기 로드 시에는 각 도시의 메타데이터(`id`, `name`, `country`, `title`, `scripts` 경로 목록, `theme`)만 담긴 수 KB 크기의 `worlds/manifest.js`만 읽는다.
- 상단 HUD의 도시 선택기(`#hud-city-select`)는 등록된 전체 매니페스트 목록을 즉시 표시한다.

### 3.2 온디맨드 로드 및 선택적 캐시 정책
- 사용자가 새 도시를 선택(`PixelCity.switchWorld('paris')`)하면, 아직 로드되지 않은 월드팩 스크립트만 동적 `<script>` 주입(Promise 순차 로드)으로 가져온 뒤 부팅한다.
- 전환 완료 시 이전 도시의 오프스크린 캔버스와 엔티티 풀(`EntityPool` 배열)은 즉시 비워 런타임 힙 점유량을 단일 도시 수준으로 유지한다.

---

## 4. 메모리·성능 목표 지표

| 항목 | 개선 전 | 개선 후 목표 |
| --- | --- | --- |
| 상주 `<canvas>` 인스턴스 수 | 약 165개 (전환 시 누적/지연 수거) | 공용 3개 + 활성 도시 소품 시트/캔버스만 유지 (비활성 도시 즉시 `0×0` 해제) |
| 60fps 루프 내 프레임당 문자열/배열/클로저 할당 | 프레임당 35~50건 | **0건 (Strict Zero-GC)** |
| 초기 스크립트 로드 범위 (N개 도시 보유 시) | N개 도시 전체 로드 — `O(N)` | 엔진 + 매니페스트 + 초기 1개 도시만 로드 — `O(1)` |
