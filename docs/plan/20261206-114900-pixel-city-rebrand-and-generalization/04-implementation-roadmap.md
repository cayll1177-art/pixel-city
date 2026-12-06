# 04. 단계별 실행 로드맵 및 체크포인트

## 1. 실행 단계 (Task Plan)

### Phase 1. 문서화 및 사용자 중심 HUD 정리 (우선순위: 높음 — 선행 완료)
- `docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/` 플랜 문서셋 작성
- `docs/agent/` 공통 코드 가이드 및 규칙 문서 작성, `AGENTS.md` 연결
- 메인 프레임 상단 HUD에서 개발자 버튼(`MAP IMG`, `RESET`, `Z:1x`, `DBG`) 및 디버그 배지 제거, 도시 표시 + 구역명 + `GUIDE` / `SOUND` / `HIDE` 중심으로 재구성
- **완료 기준**: 문서 링크 정상, 브라우저 실행 시 콘솔 에러 없이 정돈된 상단 HUD 표시 및 버튼 정상 동작

### Phase 2. `Pixel RPG` → `Pixel City` 전역 리네이밍 (우선순위: 높음)
- `window.PixelRPG` → `window.PixelCity` 일괄 전환 (`engine/*.js`, `worlds/seoul/*.js`)
- `index.html`, `style.css`, `README.md` 내 `Pixel RPG` 및 구 해상도/남산 하드코딩 문구 정리
- **완료 기준**: 코드베이스 내 `PixelRPG` / `Pixel RPG` 잔재 0건, 기존 서울 월드 100% 동일 동작

### Phase 3. 다중 도시 엔진 공통화 및 런타임 전환 (우선순위: 높음)
- `engine/world.js`: `getZoneName` 기본값 일반화, `SpriteAtlas.worldSprites` 도입
- `engine/entities.js`: `cableCars`/`ferries`/`birds` 선택적 배열 처리 및 `worldPack.createEntities` 훅 도입
- `engine/renderer.js`: `Game.init()`을 1회 이벤트 바인딩과 `loadWorld(worldId)`로 분리, `PixelCity.switchWorld(worldId)` 구현
- `worlds/seoul/effects.js`: 개별 `window.addEventListener('load', ...)` 부팅 코드 제거 후 중앙 부트스트랩으로 이관
- 도시별 `theme` CSS 변수 적용 로직 추가
- **완료 기준**: 빈 최소 월드팩(케이블카/페리 없음) 등록 시 에러 없이 부팅 및 서울 ↔ 신규 도시 런타임 전환 성공

### Phase 4. 공통 드로잉 유틸 분리 및 두 번째 도시 확장 (우선순위: 중간)
- `worlds/seoul/backdrop.js`의 범용 픽셀 도형 헬퍼를 `engine/draw-utils.js`로 추출
- 두 번째 도시 프로토타입(예: `worlds/tokyo/`) 추가로 다중 도시 아키텍처 실전 검증
- **완료 기준**: 두 도시 간 코드 중복 없이 `index.html` 상단 도시 선택기에서 즉시 전환 가능

---

## 2. 검증 체크포인트 (Checkpoints)

| 체크포인트 | 검증 방법 |
| --- | --- |
| CP1. HUD 정리 검증 | 브라우저에서 상단 바에 개발자 버튼/배지가 없고 `GUIDE`/`SOUND`/`HIDE` 및 도시·구역 표시가 정상 동작하는지 확인 |
| CP2. 리네이밍 검증 | `Select-String`으로 `PixelRPG`, `Pixel RPG` 검색 결과 0건 확인 및 콘솔 에러 무발생 확인 |
| CP3. 엔진 독립성 검증 | `engine/` 폴더 내 `seoul`, `namsan`, `seoulDal` 검색 결과 0건 확인 |
| CP4. 다중 도시 전환 검증 | 2개 이상의 월드팩 등록 후 런타임 전환 시 메모리/이벤트 중복 없이 배경·엔티티·구역명·테마가 정상 교체되는지 확인 |
