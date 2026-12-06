# Pixel City 리브랜딩 및 다중 도시 공통화 플랜 (Index)

- **작성일**: 2026-12-06
- **목적**: 기존 `Pixel RPG` 기반 단일 도시(서울/남산) 데모를 세계 각국의 주요 도시를 픽셀화해 확장할 수 있는 **`Pixel City`** 플랫폼으로 전환하기 위한 분석 및 실행 계획 수립

---

## 문서 구성

| 번호 | 문서 | 설명 |
| --- | --- | --- |
| 00 | [00-index.md](./00-index.md) | 전체 개요, 문서 인덱스, 목표 및 핵심 요약 |
| 01 | [01-rebrand-pixel-rpg-to-pixel-city.md](./01-rebrand-pixel-rpg-to-pixel-city.md) | `Pixel RPG` / `Namsan` 잔재 전수 조사 및 `Pixel City` 리네이밍 계획 |
| 02 | [02-multi-city-generalization-audit.md](./02-multi-city-generalization-audit.md) | 다중 도시 확장 관점의 공통화 수준 진단 및 구조 개선안 |
| 03 | [03-hud-toolbar-redesign.md](./03-hud-toolbar-redesign.md) | 메인 프레임 상단 HUD 버튼 재구성 및 사용자 중심 UI 정리 |
| 04 | [04-implementation-roadmap.md](./04-implementation-roadmap.md) | 단계별 실행 로드맵, 체크포인트 및 신규 도시 추가 기준 |

---

## 핵심 요약

1. **브랜드 및 네이밍 통일 (`Pixel RPG` → `Pixel City`)**
   - 전역 네임스페이스 `window.PixelRPG`를 `window.PixelCity`로 일괄 전환합니다.
   - `index.html`, `style.css`, `README.md`, `engine/*.js`, `worlds/seoul/*.js`에 남아 있는 `PixelRPG`, `Pixel RPG`, `Namsan` 하드코딩 문구와 에러 메시지를 정리합니다.
2. **다중 도시 공통화 진단**
   - `engine/`과 `worlds/<city>/` 분리 및 `registerWorld` / `boot` 플러그인 구조는 이미 좋은 출발점입니다.
   - 다만 **엔진 내부의 서울 종속 잔재**(기본 존 이름 `'Namsan Mountain'`, `SpriteAtlas.cableCar`/`seoulDal`, `EntityPool`의 필수 `cableCars`/`ferries` 가정), **런타임 도시 전환 불가**, **전역 CSS 테마 하드코딩**, **공통 픽셀 드로잉 유틸의 `worlds/seoul/backdrop.js` 내 고립** 등 5가지 핵심 과제를 해결해야 합니다.
3. **사용자 중심 상단 HUD 재구성**
   - 개발자·프로그래밍 성격의 버튼 및 배지(`MAP IMG`, `RESET`, `Z:1x`, `DBG`, `ZOOM 1x`, `DEBUG ON`, `X:0000 Y:000`)를 메인 프레임 상단에서 제거합니다.
   - 좌측에는 **도시 선택/표시(다중 도시 대응) + 현재 구역명**, 우측에는 **조작 안내(`GUIDE`) / 사운드(`SFX`) / UI 숨김(`HIDE`)** 등 순수 사용자 관점의 심플한 컨트롤만 남기고 디자인을 정돈합니다.

---

## 작업 상태

- [x] 코드베이스 전수 조사 및 공통화 수준 진단
- [x] 플랜 문서셋 및 `docs/agent/` 가이드 문서 작성
- [x] 메인 프레임 상단 HUD 버튼 재구성 및 디자인 정리 (선행 반영)
- [x] `PixelRPG` → `PixelCity` 전역 리네이밍 적용
- [x] 엔진 서울 종속성 제거 및 런타임 도시 전환(`switchWorld`) 구현
- [x] 공통 드로잉 유틸(`engine/draw-utils.js`) 분리 및 서울 월드팩 연동
- [ ] 두 번째 도시 시범 추가 검증 (추후 신규 도시 추가 시 진행)
