# 레퍼런스 이미지 기반 범용 도시 생성 프레임워크 고도화 플랜 (Index)

- **작성일**: 2026-12-06
- **목적**: 사용자가 어떠한 도시의 레퍼런스 이미지를 첨부하더라도, 문서화된 표준 파이프라인과 범용 픽셀 모듈을 통해 **최소 3회 이상의 반복 드로잉(Iterative Detailing)**을 거쳐 `Pixel City` 컨셉에 부합하는 고밀도 16-bit 인터랙티브 도시를 일관되게 생성할 수 있도록 프레임워크의 **메모리 효율성·모듈화·재사용성·제작 워크플로우**를 전면 고도화한다.

---

## 문서 구성

| 번호 | 문서 | 핵심 내용 |
| --- | --- | --- |
| 00 | [00-index.md](./00-index.md) | 전체 배경, 목표, 현행 프레임워크 감사 요약 및 진행 체크리스트 |
| 01 | [01-framework-deep-audit.md](./01-framework-deep-audit.md) | 현행 엔진·서울 월드팩의 메모리 효율성, 모듈화, 재사용성 정밀 감사 보고서 |
| 02 | [02-memory-and-runtime-optimization.md](./02-memory-and-runtime-optimization.md) | 단일 아틀라스 패킹, Zero-GC 이펙트 규약, 월드 지연 로딩/해제 등 메모리 최적화 설계 |
| 03 | [03-universal-modular-architecture.md](./03-universal-modular-architecture.md) | 모든 도시 지형·시간대에 대응하는 레이어 컴포저, 지형 마스크, 범용 픽셀 키트 설계 |
| 04 | [04-iterative-multi-pass-drawing-pipeline.md](./04-iterative-multi-pass-drawing-pipeline.md) | 최소 3단계 이상의 반복 드로잉·디테일링 아키텍처 및 개발자 전용 시각 검증 도구 설계 |
| 05 | [05-agent-city-generation-playbook.md](./05-agent-city-generation-playbook.md) | 레퍼런스 이미지 해부부터 최종 시각 검수까지 에이전트가 수행할 도시 생성 표준 프로토콜 |
| 06 | [06-implementation-roadmap.md](./06-implementation-roadmap.md) | 단계별 구현 로드맵(Phase 1~5), 서울 월드팩 무손실 이관 전략 및 검증 체크포인트 |

---

## 현행 프레임워크 감사 및 고도화 방향 요약

| 평가 축 | 현재 수준 진단 | 핵심 문제점 | 목표 고도화 방향 |
| --- | --- | --- | --- |
| **메모리 효율성** | 보통 (55/100) | 월드 전환 시 1280×720 버퍼 및 캐릭터 캔버스 144개 반복 재할당, `effects.js` 내 매 프레임 문자열(`rgba`/`hsla`)·배열·클로저 할당, 모든 도시 스크립트 정적 로드 | 버퍼 재사용 + 단일 스프라이트 시트 패킹 + 명시적 `dispose()`, `globalAlpha`/컬러 LUT 기반 완전 Zero-GC, 매니페스트 기반 지연 로딩 |
| **공통화 / 모듈화** | 중상 (65/100) | `backdrop.js`(2,307줄) 단일 절차 함수에 지형·건축·식생이 혼재, 지형 침범 방지 마스크 부재, 픽셀 폰트·군중·경로 보간 로직 중복 | `SceneComposer` 레이어 파이프라인 + `RegionMask`(수계/도로/광장 마스크) + 도메인별 드로잉 키트(`SkyWater`, `Arch`, `Foliage`, `Effects`, `PixelFont`) 분리 |
| **범용성 / 재사용성** | 보통 (50/100) | 산악 전망대+강변 파노라마 구도에 최적화, 원근 깊이 스케일(`depthScale`) 미지원, 날씨/시간대 시스템 부재, NPC 특성(`isBusker` 등) 하드코딩 | 5대 도시 공간 아키타입 지원, Y-깊이 비례 캐릭터 스케일링, 플러그인형 NPC 트레이트, 시간대·날씨·수면 반사 프리셋 제공 |
| **다단계 디테일링** | 미비 (30/100) | 패스 개념 없이 단일 함수에서 모든 디테일을 한 번에 그림 → 수정 시 레이어 충돌 위험, 레퍼런스 대비 단계별 검증 수단 부재 | **Pass 1(구도/실루엣) → Pass 2(구조/건축/식생) → Pass 3(마이크로 디테일) → Pass 4(라이브 이펙트/검수)** 코드·문서 일체형 파이프라인 구축 |

---

## 작업 상태 체크리스트

- [x] 현행 엔진(`engine/`) 및 서울 월드팩(`worlds/seoul/`) 정밀 감사
- [x] 범용 도시 생성 및 다단계 드로잉 프레임워크 고도화 플랜 문서셋 작성
- [x] Phase 1: 메모리 최적화 코어 (`ColorUtils`, `PathUtils`, 단일 `PackedSpriteSheet`, `worlds/manifest.js` 지연 로더 & `disposeWorld`) 구현
- [x] Phase 2: `SceneComposer` 레이어/패스 실행기 및 `RegionMask` 지형 마스킹 시스템 구현
- [x] Phase 3: 범용 픽셀 생성 키트(`PixelFont`, `SkyWaterKit`, `TerrainKit`, `ArchKit`, `FoliageKit`) 및 Strict Zero-GC `EffectsKit` 구축
- [x] Phase 4: 원근 스케일링(`depthScale`), 플러그인형 NPC 트레이트, `?dev=1` 패스/레퍼런스 검수 도구 구현
- [x] Phase 5: 서울 월드팩 3-Pass 무손실 리팩터링, `docs/agent/city-generation-playbook.md` 정식 반영 및 브라우저 시각 QA 검수 완료
