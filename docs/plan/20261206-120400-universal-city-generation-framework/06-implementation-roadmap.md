# 06. 단계별 구현 로드맵 및 검증 체크포인트

기존 서울(`seoul`) 월드팩의 풍부한 시각 디테일과 동작을 **1픽셀의 품질 저하 없이 보존**하면서, 새로운 범용 아키텍처로 안전하게 이관·확장하기 위한 단계별 로드맵이다.

---

## 1. 📋 Task Plan (단계별 실행 계획)

### Phase 1. 메모리 효율화 코어 & 매니페스트 지연 로더 (우선순위: 높음)
- **내용**:
  - `engine/core.js`: `ColorUtils`(사전 계산 팔레트/HUE LUT 및 무할당 알파 헬퍼), `PathUtils`(사전 컴파일 폴리라인 샘플러), `SoundEngine` 무할당 스케줄링 추가
  - `engine/world.js`: 캐릭터 스프라이트 144개 개별 캔버스를 단일 `PackedSpriteSheet` 1장으로 통합, 월드 전용 캔버스 명시적 해제(`disposeWorld`) 구현
  - `engine/renderer.js` & `worlds/manifest.js`: `MapBackdrop`/`Renderer` 오프스크린 버퍼 재사용, 매니페스트 기반 동적 스크립트 로더(`loadWorldPack`) 구현
- **완료 기준**: 월드 반복 전환 시 `<canvas>` 누적 증가 0건, 콘솔 에러 0건, 초기 로드 시 활성 도시 스크립트만 네트워크/메모리에 적재

### Phase 2. `SceneComposer`, `RegionMask` 및 다단계 패스 엔진 구축 (우선순위: 높음)
- **내용**:
  - `engine/composer.js`: 표준 깊이 레이어(`L0`~`L7`) × 패스(`Pass 1`~`Pass 3+`) 파이프라인 및 다각형/사각형 기반 `RegionMask`(수계·도로·광장·건물 충돌 회피 마스크) 구현
  - `engine/draw-utils.js`: `fillPixelEllipse`, Bayer 디더링 밴드, 다각형 클리핑 그리드 헬퍼 확장
  - `engine/renderer.js`: `?dev=1` 전용 `maxPass`, `ref` 오버레이 투명도 조절, `RegionMask` 시각화 디버그 기능 추가 (일반 사용자 HUD 비노출 유지)
- **완료 기준**: `maxPass=1,2,3` 파라미터에 따라 패스별 누적 렌더링이 정확히 동작하고 `RegionMask` 금지 영역 내 스캐터 배치가 100% 차단됨을 확인

### Phase 3. 범용 픽셀 생성 키트(`engine/kits/*`) & Zero-GC `EffectsKit` 구축 (우선순위: 높음)
- **내용**:
  - `pixel-font.js` (통합 비트맵 글리프), `sky-water-kit.js`, `terrain-kit.js`, `arch-kit.js`, `foliage-kit.js` 모듈 구현
  - `engine/effects-kit.js`: 무할당 경로 교통(`trafficRoutes`), 보행 인파(`crowdStreams`), 수상 선박(`watercraftRoutes`), 조명/파사드(`lights`), 하늘/날씨(`skyShows`, `weather`) 러너 구현
  - `engine/entities.js`: `config.perspective` 기반 원근 깊이 스케일링(`depthScale`) 및 `EntityFactory.registerTrait` 플러그인 구조 도입
- **완료 기준**: 각 키트가 도시 하드코딩 색상/좌표 없이 파라미터만으로 독립 호출 가능하며 `render*` 루프 내 동적 문자열·배열·클로저 할당 0건 달성

### Phase 4. 서울 월드팩(`worlds/seoul/`) 무손실 모듈화 및 Zero-GC 전환 (우선순위: 중간)
- **내용**:
  - `worlds/seoul/effects.js`의 모든 프레임당 문자열(`rgba`/`hsla`)·배열·클로저 할당을 제거하고 공통 부분은 `EffectsKit` 및 `PixelFont`로 치환
  - `worlds/seoul/backdrop.js`의 범용 도형/식생/건축 헬퍼를 엔진 키트로 위임하고 `SceneComposer`의 Pass 1 / Pass 2 / Pass 3 구조로 재조직하여 향후 신규 도시 제작 시 **모범 레퍼런스 템플릿(Reference Implementation)**이 되도록 정비
- **완료 기준**: 리팩터링 전후 서울 월드 렌더링 결과 및 모든 랜드마크·NPC·이펙트 동작 동일, 프레임당 GC 할당 0건 확인

### Phase 5. 에이전트 가이드(`docs/agent/`) 정식 반영 및 프레임워크 검증 (우선순위: 중간)
- **내용**:
  - `docs/agent/city-generation-playbook.md` 신설(레퍼런스 이미지 해부 → 3-Pass+ 반복 드로잉 → 시각 검수 SOP)
  - `docs/agent/architecture.md`, `docs/agent/world-pack-guide.md`, `docs/agent/coding-standards.md`, `AGENTS.md`를 신규 키트·패스·Zero-GC 규약에 맞춰 업데이트
- **완료 기준**: 문서만 참조하여 임의의 도시 레퍼런스 이미지로부터 새 월드팩을 3-Pass+ 절차로 즉시 생성 가능한 상태 완비

---

## 2. Checkpoints (핵심 마일스톤 검증 방법)

1. **CP1 — 메모리 & Zero-GC 검증**: `worlds/*/effects.js` 및 `engine/*.js`의 렌더 루프 내 동적 `rgba(`/`hsla(` 문자열 결합 및 인라인 배열/클로저 할당 검색 결과 0건, 도시 재전환 10회 수행 시 추가 `<canvas>` 생성 0건 확인.
2. **CP2 — 다단계 패스 & 마스크 검증**: `?city=seoul&dev=1&maxPass=1`, `maxPass=2`, `maxPass=3` 전환 시 구도 → 구조 → 마이크로 디테일이 계층적으로 누적 렌더링되고, `RegionMask`로 수계/도로 침범 방지가 동작하는지 확인.
3. **CP3 — 범용 키트 재사용성 검증**: `engine/kits/*` 및 `engine/effects-kit.js` 내 특정 도시 고유명사/고정 좌표 의존성 0건 확인 및 전 파일 `node --check` 통과.
4. **CP4 — 플레이북 완결성 검증**: `AGENTS.md` → `docs/agent/city-generation-playbook.md` → `engine/kits/*` API 명세가 1:1로 일치하여 레퍼런스 이미지 입력 시 에이전트가 추가 질문 없이 3-Pass+ 제작 루프를 수행할 수 있는지 확인.
