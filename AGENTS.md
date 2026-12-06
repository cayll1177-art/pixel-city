# AGENTS.md — Pixel City 에이전트 가이드

`Pixel City`는 서울을 시작으로 세계 각국의 주요 도시를 16-bit 픽셀아트로 구현하고 탐험할 수 있는 웹 기반 인터랙티브 픽셀 시티 프로젝트입니다.

이 프로젝트에서 작업하는 모든 에이전트와 개발자는 아래 카테고리별 가이드와 플랜 문서 규칙을 준수합니다.

---

## 1. 공통 가이드 문서 (`docs/agent/`)

작업 성격에 따라 해당 카테고리 문서를 먼저 확인하세요.

| 카테고리 | 문서 | 주요 내용 |
| --- | --- | --- |
| 아키텍처 | [architecture.md](./docs/agent/architecture.md) | `engine/` vs `worlds/<city>/` 분리 원칙, `SceneComposer`/`RegionMask`, 매니페스트 지연 로딩, 메모리 수명주기 |
| 코드 규칙 | [coding-standards.md](./docs/agent/coding-standards.md) | Vanilla JS IIFE, Strict Zero-GC(문자열·배열·클로저 할당 금지), 재사용성, 네이밍 규칙 |
| UI / UX | [ui-ux-guidelines.md](./docs/agent/ui-ux-guidelines.md) | 16-bit 픽셀 UI, 사용자 중심 HUD 원칙(개발자 버튼 금지), 테마 토큰 |
| 문서 & Git | [documentation-and-git.md](./docs/agent/documentation-and-git.md) | `docs/plan/` 문서셋 규칙, 한국어 커밋/설명 정책 |
| 월드팩 제작 | [world-pack-guide.md](./docs/agent/world-pack-guide.md) | 신규 도시 파일 구조, `manifest.js` 등록, `SceneComposer` 3-Pass 예시, 체크리스트 |
| 도시 생성 플레이북 | [city-generation-playbook.md](./docs/agent/city-generation-playbook.md) | 레퍼런스 이미지 7-Point 해부, 3-Pass+(4-Stage) 반복 드로잉 SOP, `?dev=1` 검수, 픽셀 키트/`EffectsKit` 빠른 참조 |

---

## 2. 플랜 문서 작성 규칙 (`docs/plan/`)

복합 작업, 구조 변경, 리브랜딩, 신규 도시 확장 계획을 수립할 때는 반드시 아래 규칙을 따릅니다.

1. **폴더 경로**: `docs/plan/yyyymmdd-hh24mmss-title/`
   - 시간대는 `Asia/Seoul` (KST), 24시간제 사용
   - `title`은 영문 소문자 `kebab-case`
2. **문서 구성**:
   - `00-index.md`: 전체 개요, 상세 문서 목록, 핵심 요약, 진행 체크리스트
   - `01-*.md`, `02-*.md`, ...: 주제별 상세 문서를 2자리 넘버링으로 분리 작성
3. **연동**: 새 플랜을 작성하면 아래 **활성 플랜 목록**에 인덱스 링크를 추가합니다.

---

## 3. 활성 플랜 목록 (`docs/plan/`)

- **2026-12-06**: [레퍼런스 이미지 기반 범용 도시 생성 프레임워크 고도화 플랜](./docs/plan/20261206-120400-universal-city-generation-framework/00-index.md)
  - 현행 프레임워크 메모리 효율성·Zero-GC·모듈화·범용성 정밀 감사
  - 단일 스프라이트 시트 패킹, 매니페스트 지연 로딩, `SceneComposer` & `RegionMask` 및 범용 픽셀 생성 키트 설계
  - 레퍼런스 이미지 첨부 시 최소 3단계+(4-Stage) 반복 드로잉·디테일링 파이프라인 및 에이전트 플레이북 수립
- **2026-12-06**: [Pixel City 리브랜딩 및 다중 도시 공통화 플랜](./docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/00-index.md)
  - `Pixel RPG` → `Pixel City` 잔재 정리 (완료)
  - 다중 도시 확장 관점의 1차 공통화 및 런타임 전환 구현 (완료)
  - 메인 프레임 상단 HUD 버튼의 사용자 중심 재구성 (완료)
