# AGENTS.md — Pixel City Agent Guide

`Pixel City` is a web-based interactive pixel-city project that recreates major cities around the world—starting with Seoul—in 16-bit pixel art for exploration.

All agents and developers working on this project must adhere to the category guides and plan document conventions below.

---

## 1. Shared Guide Documents (`docs/agent/`)

Check the relevant category guide first depending on the nature of your task.

| Category | Document | Key Topics |
| --- | --- | --- |
| Architecture | [architecture.md](./docs/agent/architecture.md) | `engine/` vs `worlds/<city>/`, per-city `assets/<city>/` & `docs/<city>/`, `tools/` QA/media scripts, manifest lazy loading |
| Coding Standards | [coding-standards.md](./docs/agent/coding-standards.md) | Vanilla JS IIFE, Strict Zero-GC, `disposeWorld()` re-entry safety, active-world listener guard, reusability |
| UI / UX | [ui-ux-guidelines.md](./docs/agent/ui-ux-guidelines.md) | Fixed 720p frame, 3-column top HUD (`CITY, COUNTRY` selector + 36px pixel logo + `GUIDE`/`HIDE`), 16-bit theme tokens |
| Documentation & Git | [documentation-and-git.md](./docs/agent/documentation-and-git.md) | `docs/plan/` conventions, per-city `assets/<city>/` & `docs/<city>/` organization, English commit & documentation policy |
| World Pack Guide | [world-pack-guide.md](./docs/agent/world-pack-guide.md) | New city file structure, `MAP_CONFIG` schema, world-switch lifecycle contract, `manifest.js`, `tools/qa-city.py` & `capture-media.py` checklist |
| City Generation Playbook | [city-generation-playbook.md](./docs/agent/city-generation-playbook.md) | Quality benchmark, 2D district grid, 3-round autonomous visual iteration loop + 6-axis scorecard, `createEntities` pattern, AI agent prompt template |
| Reference-Image Pipeline | [reference-image-pipeline.md](./docs/agent/reference-image-pipeline.md) | 80px grid preprocessing (`tools/qa-city.py --ref`), Phase A quantitative heatmap QA, Phase B 3D/occlusion/pixel-readability audit, optional multi-agent role division |

---

## 2. Plan Document Conventions (`docs/plan/`)

When planning complex tasks, architectural changes, rebranding, or new city expansions, always follow the rules below.

1. **Folder Path**: `docs/plan/yyyymmdd-hh24mmss-title/`
   - Use `Asia/Seoul` (KST) timezone and 24-hour clock format
   - `title` must be lowercase English `kebab-case`
2. **Document Structure**:
   - `00-index.md`: Overall overview, detailed document list, executive summary, progress checklist
   - `01-*.md`, `02-*.md`, ...: Detailed topic documents separated with 2-digit numeric prefixes
3. **Linking**: Whenever a new plan is created, add its index link to the **Active Plans** list below.

---

## 3. Active Plans (`docs/plan/`)

- **2026-12-06**: [Universal City Generation Framework Enhancement Plan (Reference-Image Driven)](./docs/plan/20261206-120400-universal-city-generation-framework/00-index.md)
  - Comprehensive audit of current framework memory efficiency, Zero-GC compliance, modularity, and generality
  - Design of single sprite-sheet packing, manifest lazy loading, `SceneComposer` & `RegionMask`, and universal pixel generation kits
  - Establishment of a minimum 3-Pass+ (4-Stage) iterative drawing/detailing pipeline and agent playbook for reference-image-driven city creation
- **2026-12-06**: [Pixel City Rebranding & Multi-City Generalization Plan](./docs/plan/20261206-114900-pixel-city-rebrand-and-generalization/00-index.md)
  - Cleanup of `Pixel RPG` → `Pixel City` legacy references (Completed)
  - Phase 1 generalization for multi-city expansion and runtime city switching (Completed)
  - User-centered redesign of main frame top HUD buttons (Completed)
