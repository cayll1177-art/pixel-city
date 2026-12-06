# Reference-Image-Based Universal City Generation Framework Enhancement Plan (Index)

- **Date**: 2026-12-06
- **Objective**: Comprehensively upgrade the framework's **memory efficiency, modularity, reusability, and production workflow** so that whenever a user attaches a reference image of any city, an agent can consistently generate a high-density 16-bit interactive city aligned with the `Pixel City` concept through a documented standard pipeline, universal pixel modules, and **at least 3 iterative drawing/detailing passes (Iterative Detailing)**.

---

## Document Structure

| No. | Document | Core Content |
| --- | --- | --- |
| 00 | [00-index.md](./00-index.md) | Overall background, objectives, current framework audit summary, and progress checklist |
| 01 | [01-framework-deep-audit.md](./01-framework-deep-audit.md) | Deep audit report on memory efficiency, modularity, and reusability of the current engine and Seoul world pack |
| 02 | [02-memory-and-runtime-optimization.md](./02-memory-and-runtime-optimization.md) | Memory optimization design: single packed atlas, Zero-GC effect conventions, and lazy world loading/disposal |
| 03 | [03-universal-modular-architecture.md](./03-universal-modular-architecture.md) | Universal modular architecture: layer composer, terrain masks, and pixel kits for any city terrain and time of day |
| 04 | [04-iterative-multi-pass-drawing-pipeline.md](./04-iterative-multi-pass-drawing-pipeline.md) | Architecture for 3+ stage iterative drawing/detailing and developer-only visual verification tools |
| 05 | [05-agent-city-generation-playbook.md](./05-agent-city-generation-playbook.md) | Standard operating protocol for agents from reference image anatomy through final visual inspection |
| 06 | [06-implementation-roadmap.md](./06-implementation-roadmap.md) | Phased implementation roadmap (Phases 1–5), lossless Seoul world pack migration strategy, and verification checkpoints |

---

## Current Framework Audit & Enhancement Direction Summary

| Evaluation Axis | Current Level | Core Issues | Target Enhancement Direction |
| --- | --- | --- | --- |
| **Memory Efficiency** | Fair (55/100) | Repeated reallocation of `1280×720` buffers and 144 character canvases on world switch; per-frame string (`rgba`/`hsla`), array, and closure allocations in `effects.js`; static loading of all city scripts | Buffer reuse + single packed sprite sheet + explicit `dispose()`; strict Zero-GC via `globalAlpha` and color LUTs; manifest-based lazy loading |
| **Generalization / Modularity** | Upper-Intermediate (65/100) | Terrain, architecture, and foliage tangled inside a single procedural function (`backdrop.js`, 2,307 lines); no terrain intrusion masks; duplicated pixel font, crowd, and path interpolation logic | `SceneComposer` layer pipeline + `RegionMask` (water/road/plaza masks) + domain-specific drawing kits (`SkyWater`, `Arch`, `Foliage`, `Effects`, `PixelFont`) |
| **Universality / Reusability** | Fair (50/100) | Tuned to mountain-overlook + river panorama composition; no perspective depth scaling (`depthScale`); no weather/time-of-day system; hardcoded NPC traits (`isBusker`, etc.) | Support 5 urban spatial archetypes; Y-depth proportional character scaling; pluggable NPC traits; time-of-day, weather, and water reflection presets |
| **Multi-Stage Detailing** | Insufficient (30/100) | No pass concept—all details drawn in one monolithic pass, risking layer collisions on edits; no pass-by-pass visual verification against reference images | Unified code + documentation pipeline: **Pass 1 (Composition/Silhouette) → Pass 2 (Structure/Architecture/Foliage) → Pass 3 (Micro-Details) → Pass 4 (Live Effects/QA)** |

---

## Task Status Checklist

- [x] Deep audit of the current engine (`engine/`) and Seoul world pack (`worlds/seoul/`)
- [x] Plan document set for universal city generation and multi-pass drawing framework enhancement
- [x] Phase 1: Memory optimization core (`ColorUtils`, `PathUtils`, single `PackedSpriteSheet`, `worlds/manifest.js` lazy loader & `disposeWorld`)
- [x] Phase 2: `SceneComposer` layer/pass executor and `RegionMask` terrain masking system
- [x] Phase 3: Universal pixel generation kits (`PixelFont`, `SkyWaterKit`, `TerrainKit`, `ArchKit`, `FoliageKit`) and Strict Zero-GC `EffectsKit`
- [x] Phase 4: Perspective scaling (`depthScale`), pluggable NPC traits, and `?dev=1` pass/reference inspection tools
- [x] Phase 5: Lossless 3-Pass refactoring of the Seoul world pack, formal publication of `docs/agent/city-generation-playbook.md`, and browser visual QA verification
