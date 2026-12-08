# AGENTS.md — Pixel City Agent Guide

`Pixel City` is a web-based interactive pixel-city project that recreates major cities around the world—starting with Seoul—in 16-bit pixel art for exploration.

All agents and developers working on this project must adhere to the category guides and plan document conventions below.

---

## 1. Shared Guide Documents (`docs/agent/`)

Check the relevant category guide first depending on the nature of your task.

| Category | Document | Key Topics |
| --- | --- | --- |
| Architecture | [architecture.md](./docs/agent/architecture.md) | `engine/` vs `worlds/<city>/`, per-city `assets/<city>/` & `docs/<city>/` layout, `SceneComposer`/`RegionMask`, manifest lazy loading |
| Coding Standards | [coding-standards.md](./docs/agent/coding-standards.md) | Vanilla JS IIFE, Strict Zero-GC (no string/array/closure allocations), reusability, naming conventions |
| UI / UX | [ui-ux-guidelines.md](./docs/agent/ui-ux-guidelines.md) | 16-bit pixel UI, user-centered HUD principles (no developer buttons), theme tokens |
| Documentation & Git | [documentation-and-git.md](./docs/agent/documentation-and-git.md) | `docs/plan/` conventions, per-city `assets/<city>/` & `docs/<city>/` organization, English commit & documentation policy |
| World Pack Guide | [world-pack-guide.md](./docs/agent/world-pack-guide.md) | New city file structure, per-city media/docs folders, `manifest.js` registration, `SceneComposer` 3-Pass example, pre-ship checklist |
| City Generation Playbook | [city-generation-playbook.md](./docs/agent/city-generation-playbook.md) | Seoul density benchmark, 2D district grid blueprint, 4-Stage iterative SOP, zoomed QA, pixel kits/`EffectsKit` reference |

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
