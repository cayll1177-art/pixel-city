# 03. 메인 프레임 상단 HUD 버튼 재구성 계획

## 1. 배경 및 문제점

현재 메인 프레임 상단(`#top-hud-bar`)에는 개발·디버깅·캘리브레이션 목적의 UI 요소가 그대로 노출되어 있다.

- **제거 대상 (프로그래밍/개발자 성격)**:
  - `MAP IMG` (`#btn-upload-map`): 로컬 참조 이미지 교체용 개발 도구
  - `RESET` (`#btn-reset-map`): `MAP IMG` 복구용 버튼
  - `Z:1x` (`#btn-zoom`) 및 `ZOOM 1x` (`#hud-zoom-badge`): 개발자식 축약 표기 및 중복 상태 배지
  - `DBG` (`#btn-debug`), `DEBUG ON` (`#hud-debug-badge`), `X:0000 Y:000` (`#hud-coords-badge`): 충돌 영역·좌표 디버깅 UI
  - 캔버스 드래그 앤 드롭 맵 교체 오버레이(`#drop-overlay`)의 일반 사용자 노출

---

## 2. 재구성 원칙

1. **순수 사용자 관점**: 관람객/탐험가가 실제로 사용하는 기능만 노출한다.
2. **다중 도시 공통화 대응**: 좌측 영역에 **도시 표시/선택기(City Selector)**와 **현재 구역명(Zone Name)**을 분리 배치하여, 향후 서울 외 도시가 추가되어도 HUD 구조 변경 없이 그대로 동작하게 한다.
3. **시각적 정돈**:
   - 16-bit 레트로 픽셀 미학(직각 0px, 선명한 1~2px 보더, 따뜻한 팔레트)은 유지하되, 불필요한 배지 나열을 제거해 **좌측(위치 맥락) / 우측(사용자 액션)** 2그룹으로 간결하게 정렬한다.
   - 버튼 간격, 높이(28px 통일), 활성 상태 대비, 모바일 반응형 배치를 깔끔하게 다듬는다.

---

## 3. 변경 전 / 변경 후 비교

| 영역 | 변경 전 | 변경 후 |
| --- | --- | --- |
| 상단 좌측 | `[● NAMSAN PLAZA]` `[ZOOM 1x]` `[DEBUG ON]` `[X:0000 Y:000]` | `[SEOUL]` (도시 배지/셀렉터) + `[● NAMSAN PLAZA]` (현재 구역) |
| 상단 우측 | `[MAP IMG]` `[RESET]` `[Z:1x]` `[DBG]` `[SFX]` `[HIDE]` | `[GUIDE]` (조작 안내 토글) `[SOUND]` (사운드 토글) `[HIDE]` (UI 숨김) |
| 하단 키 힌트 | 숨김 고정 + `Z Zoom`, `D Debug` 포함 | `GUIDE` 버튼으로 토글 가능 + 사용자 조작 키(`WASD/ARROWS`, `SHIFT`, `SPACE/E`, `M`, `H`)만 표시 |

---

## 4. 구현 세부 사항

### 4.1 `index.html`
- `#hud-zoom-badge`, `#hud-debug-badge`, `#hud-coords-badge` 제거.
- `#btn-upload-map`, `#btn-reset-map`, `#btn-zoom`, `#btn-debug`, `#map-file-input`, `#drop-overlay` 제거.
- 좌측에 `#hud-city-select` (또는 단일 도시 시 깔끔한 도시 표시를 겸하는 셀렉트/배지) + `#hud-zone-name` 배치.
- 우측에 `#btn-guide`, `#btn-mute`, `#btn-hide-ui` 3개 버튼만 배치.

### 4.2 `style.css`
- `.top-hud-bar` 높이와 패딩, `.hud-city-badge` / `.hud-city-select`, `.zone-panel`, `.pixel-btn`의 시각적 계층과 hover/active 피드백을 일관되게 정비.
- `.hud-tag-debug`, `.hud-tag-coords`, `.drop-overlay`, `.drop-box` 등 미사용 개발자 UI 스타일 제거.

### 4.3 `engine/renderer.js`
- 제거된 DOM 요소 참조를 안전하게 정리하여 null 참조 에러 방지.
- 등록된 월드팩 목록(`Worlds`)을 읽어 `#hud-city-select`를 자동 채우고, 향후 다중 도시 등록 시 전환 훅과 연결될 수 있도록 구조화.
- `#btn-guide` 클릭 시 `.hud-bottom-left` 조작 안내 패널 토글 기능 연결.
- 개발자용 디버그 오버레이/좌표 출력은 일반 사용자 HUD에서 분리(필요 시 `?dev=1` 쿼리 파라미터로만 활성화 가능하도록 확장 여지 유지).
