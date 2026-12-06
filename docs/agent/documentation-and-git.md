# 문서화 및 Git 규칙 (Documentation & Git)

## 1. 플랜 문서 작성 규칙 (`docs/plan/`)

중요한 아키텍처 변경, 리브랜딩, 신규 기능/도시 확장 등 복합 작업을 계획할 때는 반드시 아래 규칙으로 플랜 문서셋을 작성한다.

- **경로 규칙**: `docs/plan/yyyymmdd-hh24mmss-title/`
  - 시간 기준: `Asia/Seoul` (KST), 24시간제 (`yyyymmdd-hh24mmss`)
  - `title`: 영문 소문자 케밥 케이스(`kebab-case`)
  - 예시: `docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/`
- **파일 구성 규칙**:
  - 반드시 **인덱스 문서(`00-index.md`)**와 **앞에 2자리 넘버링이 붙은 상세 문서(`01-*.md`, `02-*.md`, ...)**로 구성한다.
  - 인덱스 문서에는 작성일(`YYYY-MM-DD`), 목적, 상세 문서 링크 표, 핵심 요약, 작업 체크리스트를 포함한다.
- **AGENTS.md 연동**:
  - 새로운 주요 플랜이 생성되면 루트 `AGENTS.md`의 활성 플랜 목록에 링크를 추가한다.

## 2. 에이전트 가이드 문서 규칙 (`docs/agent/`)

- 공통 코드 가이드, 아키텍처, UI/UX, 월드팩 제작법 등 지속적으로 참조할 규칙은 `docs/agent/` 아래 카테고리별 마크다운 파일로 분리 작성한다.
- 새 카테고리 문서를 추가할 때마다 루트 `AGENTS.md`에 링크를 등록한다.

## 3. Git 커밋 및 커뮤니케이션 규칙

- **언어**: 모든 Git 커밋 메시지와 사용자 대상 설명·안내 문서는 **한국어**로 작성한다.
- **커밋 형식**: Conventional Commits 접두사 + 명확한 한국어 요약
  - 예: `feat: 메인 상단 HUD 사용자 중심 버튼으로 재구성`
  - 예: `docs: Pixel City 리브랜딩 및 다중 도시 공통화 플랜 추가`
  - 예: `refactor: PixelRPG 네임스페이스를 PixelCity로 일괄 변경`
- **날짜 표기**: 상대 날짜 대신 `YYYY-MM-DD` 절대 날짜를 사용한다.
