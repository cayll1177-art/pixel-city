# Documentation & Git Guidelines

## 1. Plan Document Conventions (`docs/plan/`)

When planning major architectural changes, rebranding, new features, or multi-city expansions, always create a plan document set following these rules:

- **Path Convention**: `docs/plan/yyyymmdd-hh24mmss-title/`
  - Timezone: `Asia/Seoul` (KST), 24-hour clock (`yyyymmdd-hh24mmss`)
  - `title`: lowercase English `kebab-case`
  - Example: `docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/`
- **File Structure**:
  - Must consist of an **index document (`00-index.md`)** and **detailed topic documents prefixed with 2-digit numbers (`01-*.md`, `02-*.md`, ...)**.
  - The index document must include the creation date (`YYYY-MM-DD`), objective, table of links to detailed documents, executive summary, and task checklist.
- **`AGENTS.md` Integration**:
  - Whenever a new major plan is created, add its link to the active plans list in the root `AGENTS.md`.

## 2. Agent Guide Document Conventions (`docs/agent/`)

- Persistent rules—such as coding standards, architecture, UI/UX, and world-pack authoring—must be organized into category-specific Markdown files under `docs/agent/`.
- Register a link in the root `AGENTS.md` whenever a new category guide is added.

## 3. Git Commit & Documentation Language Policy

- **Language**: All Git commit messages, source code comments, and repository documentation must be written in **English**.
- **Commit Format**: Conventional Commits prefix + concise English summary
  - Example: `feat: reorganize main top HUD with user-focused buttons`
  - Example: `docs: add Pixel City rebranding and multi-city generalization plan`
  - Example: `refactor: rename PixelRPG namespace to PixelCity across codebase`
- **Date Format**: Always use absolute `YYYY-MM-DD` dates instead of relative dates.
