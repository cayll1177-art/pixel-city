#!/usr/bin/env python3
"""Pixel City Automated QA & Visual Inspection Generator.

Usage:
    python tools/qa-city.py <city_slug> [--out <dir>] [--skip-switch]

Performs:
  1. JS syntax checks (`node --check`) on manifest and world pack scripts.
  2. Static Zero-GC & lifecycle hygiene audit on `effects.js` and `sprites.js`.
  3. Live engine contract, spawn/landmark walkability, and NPC collider checks.
  4. Native 1280x720 full render + 4x 2x-zoomed quadrant crops (NW/NE/SW/SE)
     + 3 multi-frame motion snapshots (t=0s, t=3s, t=6s) with live-motion delta check.
  5. Multi-city repeated & rapid switch regression test (0 console/page errors).
"""

from __future__ import annotations

import argparse
import io
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

from _city_runner import (
    REPO_ROOT,
    LocalStaticServer,
    ensure_clean_dir,
    install_deterministic_stepper,
    launch_browser,
    open_city_page,
    step_and_capture_png,
    validate_city_slug,
)


def run_syntax_checks(city_slug: str) -> list[str]:
    issues: list[str] = []
    world_dir = REPO_ROOT / "worlds" / city_slug
    targets = [REPO_ROOT / "worlds" / "manifest.js"] + sorted(world_dir.glob("*.js"))
    for js_file in targets:
        res = subprocess.run(["node", "--check", str(js_file)], capture_output=True, text=True)
        if res.returncode != 0:
            issues.append(f"SYNTAX ERROR in {js_file.relative_to(REPO_ROOT)}: {res.stderr.strip()}")
    return issues


def run_static_hygiene_audit(city_slug: str) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []
    world_dir = REPO_ROOT / "worlds" / city_slug

    effects_path = world_dir / "effects.js"
    if effects_path.exists():
        text = effects_path.read_text(encoding="utf-8", errors="replace")
        if re.search(r"['\"]rgba\([^'\"]*['\"]\s*\+|`rgba\([^`]*\$\{", text):
            errors.append("Zero-GC violation in effects.js: dynamic rgba() string allocation detected.")
        if re.search(r"['\"]hsla\([^'\"]*['\"]\s*\+|`hsla\([^`]*\$\{", text):
            errors.append("Zero-GC violation in effects.js: dynamic hsla() string allocation detected.")
        if re.search(r"window\.addEventListener\(\s*['\"]load['\"]", text):
            errors.append("Lifecycle violation in effects.js: standalone window 'load' listener found.")
        if re.search(r"addEventListener\(\s*['\"]key", text) and "activeWorld" not in text:
            warnings.append(
                "Lifecycle warning in effects.js: keyboard listener detected without `PixelCity.activeWorld` guard."
            )

    backdrop_path = world_dir / "backdrop.js"
    if backdrop_path.exists():
        btext = backdrop_path.read_text(encoding="utf-8", errors="replace")
        if "createLinearGradient" in btext or "createRadialGradient" in btext:
            warnings.append("Art direction warning in backdrop.js: canvas gradient detected (prefer stepped bands + Bayer dithering).")
        if "shadowBlur" in btext:
            warnings.append("Art direction warning in backdrop.js: shadowBlur detected (prefer crisp 16-bit pixel shadows).")

    return errors, warnings


def save_quadrant_crops(full_png: bytes, out_dir: Path) -> None:
    img = Image.open(io.BytesIO(full_png))
    w, h = img.size
    hw, hh = w // 2, h // 2
    quads = {
        "quad_nw.png": (0, 0, hw, hh),
        "quad_ne.png": (hw, 0, w, hh),
        "quad_sw.png": (0, hh, hw, h),
        "quad_se.png": (hw, hh, w, h),
    }
    for name, box in quads.items():
        crop = img.crop(box).resize((w, h), Image.Resampling.NEAREST)
        crop.save(out_dir / name)


def compute_mean_diff(png_a: bytes, png_b: bytes) -> float:
    im_a = Image.open(io.BytesIO(png_a)).convert("RGB")
    im_b = Image.open(io.BytesIO(png_b)).convert("RGB")
    diff = ImageChops.difference(im_a, im_b)
    hist = diff.histogram()
    # Histogram has 3*256 bins (R, G, B); compute mean absolute channel delta
    total_pixels = im_a.size[0] * im_a.size[1] * 3
    weighted_sum = sum((i % 256) * count for i, count in enumerate(hist))
    return weighted_sum / max(1, total_pixels)


def run_browser_qa(city_slug: str, out_dir: Path, run_switch_test: bool) -> tuple[list[str], list[str], dict]:
    errors: list[str] = []
    warnings: list[str] = []
    report: dict = {}

    with LocalStaticServer(REPO_ROOT) as server:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                # 1. Inspect target city + geometry/contract checks + visual captures
                page, page_errors, failed_reqs = open_city_page(browser, server.base_url, city_slug)

                geo = page.evaluate(
                    """(slug) => {
                        const PC = window.PixelCity;
                        const world = PC.activeWorld;
                        const cfg = world && world.config;
                        const col = PC.CollisionSystem;
                        const mu = PC.MathUtils;
                        const manifestIds = (PC.Manifest || []).map(m => m.id);
                        const res = {
                            registeredInManifest: manifestIds.includes(slug),
                            manifestIds,
                            width: cfg ? cfg.width : 0,
                            height: cfg ? cfg.height : 0,
                            walkableZoneCount: (cfg && cfg.walkableZones ? cfg.walkableZones.length : 0),
                            colliderCount: (cfg && cfg.colliders ? cfg.colliders.length : 0),
                            landmarkCount: (cfg && cfg.landmarks ? cfg.landmarks.length : 0),
                            npcCount: (cfg && cfg.npcSpawns ? cfg.npcSpawns.length : 0),
                            spawnWalkable: false,
                            unreachableLandmarks: [],
                            npcsInColliders: []
                        };
                        if (cfg && cfg.spawn) {
                            res.spawnWalkable = col.isPointWalkable(cfg.spawn.x, cfg.spawn.y);
                        }
                        const landmarks = (cfg && cfg.landmarks) || [];
                        for (let i = 0; i < landmarks.length; i++) {
                            const lm = landmarks[i];
                            let reachable = col.isPointWalkable(lm.x, lm.y);
                            if (!reachable && lm.radius > 0) {
                                // Check perimeter samples within interact radius
                                const r = Math.max(4, lm.radius - 4);
                                for (let a = 0; a < 16 && !reachable; a++) {
                                    const ang = (a / 16) * Math.PI * 2;
                                    if (col.isPointWalkable(lm.x + Math.cos(ang) * r, lm.y + Math.sin(ang) * r)) {
                                        reachable = true;
                                    }
                                }
                            }
                            if (!reachable) {
                                res.unreachableLandmarks.push(`${lm.id || lm.name} (${lm.x},${lm.y})`);
                            }
                        }
                        const npcs = (cfg && cfg.npcSpawns) || [];
                        const cols = (cfg && cfg.colliders) || [];
                        for (let i = 0; i < npcs.length; i++) {
                            const n = npcs[i];
                            if (typeof n.x !== 'number' || typeof n.y !== 'number') continue;
                            for (let j = 0; j < cols.length; j++) {
                                const c = cols[j];
                                if (mu.aabbOverlap(n.x - 4, n.y - 3, 8, 6, c.x, c.y, c.w, c.h)) {
                                    res.npcsInColliders.push(`npc#${i} (${n.x},${n.y})`);
                                    break;
                                }
                            }
                        }
                        return res;
                    }""",
                    city_slug,
                )
                report["geometry"] = geo

                if not geo["registeredInManifest"]:
                    errors.append(f"City '{city_slug}' is not registered in worlds/manifest.js.")
                if geo["width"] != 1280 or geo["height"] != 720:
                    errors.append(f"Canvas dimensions must be 1280x720 (got {geo['width']}x{geo['height']}).")
                if not geo["spawnWalkable"]:
                    errors.append("Player spawn is outside walkableZones or overlaps a collider.")
                if geo["unreachableLandmarks"]:
                    errors.append(f"Unreachable landmarks ({len(geo['unreachableLandmarks'])}): {', '.join(geo['unreachableLandmarks'][:5])}")
                if geo["npcsInColliders"]:
                    warnings.append(f"NPC spawns overlapping colliders ({len(geo['npcsInColliders'])}): {', '.join(geo['npcsInColliders'][:5])}")

                # Deterministic warmup + multi-frame visual capture
                install_deterministic_stepper(page, fps=30, warmup_frames=60)
                png_t0 = step_and_capture_png(page, steps=1, fps=30)
                png_t3 = step_and_capture_png(page, steps=90, fps=30)
                png_t6 = step_and_capture_png(page, steps=90, fps=30)

                (out_dir / "full.png").write_bytes(png_t0)
                (out_dir / "motion_t0.png").write_bytes(png_t0)
                (out_dir / "motion_t3.png").write_bytes(png_t3)
                (out_dir / "motion_t6.png").write_bytes(png_t6)
                save_quadrant_crops(png_t0, out_dir)

                delta_0_3 = compute_mean_diff(png_t0, png_t3)
                delta_3_6 = compute_mean_diff(png_t3, png_t6)
                report["motion_delta"] = {"t0_to_t3": round(delta_0_3, 4), "t3_to_t6": round(delta_3_6, 4)}
                if delta_0_3 < 0.02 and delta_3_6 < 0.02:
                    warnings.append(
                        f"Scene appears static between t=0s, t=3s, t=6s (mean diff {delta_0_3:.4f}, {delta_3_6:.4f})."
                    )

                errors.extend(page_errors)
                errors.extend(failed_reqs)
                page.close()

                # 2. Multi-city switch regression test (verifies disposeWorld / rebuild lifecycle)
                manifest_ids = geo.get("manifestIds", [])
                other_ids = [cid for cid in manifest_ids if cid != city_slug]
                if run_switch_test and other_ids:
                    sw_page, sw_errors, sw_failed = open_city_page(browser, server.base_url, other_ids[0])
                    sequence = [city_slug, other_ids[0], city_slug, other_ids[0], city_slug]
                    for target in sequence:
                        sw_page.select_option("#hud-city-select", target)
                        sw_page.wait_for_function(
                            f"() => window.PixelCity.activeWorld && window.PixelCity.activeWorld.id === '{target}'",
                            timeout=15000,
                        )
                        time.sleep(0.35)
                    # Rapid toggle stress test
                    for target in [other_ids[0], city_slug, other_ids[0], city_slug]:
                        sw_page.select_option("#hud-city-select", target)
                        time.sleep(0.08)
                    time.sleep(1.0)
                    errors.extend(sw_errors)
                    errors.extend(sw_failed)
                    report["switch_regression"] = f"Tested {len(sequence) + 4} switches with {other_ids[0]}"
                    sw_page.close()
            finally:
                browser.close()

    return errors, warnings, report


def main() -> int:
    parser = argparse.ArgumentParser(description="Run Pixel City QA checks and generate zoomed visual crops.")
    parser.add_argument("city_slug", help="Lowercase city slug (e.g., seoul, napoli, tokyo)")
    parser.add_argument("--out", help="Output directory for QA snapshots (defaults to system temp dir)")
    parser.add_argument("--skip-switch", action="store_true", help="Skip multi-city switch regression test")
    args = parser.parse_args()

    try:
        city_slug = validate_city_slug(args.city_slug)
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    out_dir = Path(args.out) if args.out else Path(tempfile.gettempdir()) / "pixel-city-qa" / city_slug
    ensure_clean_dir(out_dir)

    print(f"=== Pixel City QA: {city_slug} ===")
    all_errors = run_syntax_checks(city_slug)
    hygiene_errors, all_warnings = run_static_hygiene_audit(city_slug)
    all_errors.extend(hygiene_errors)

    if not all_errors:
        b_errors, b_warnings, report = run_browser_qa(city_slug, out_dir, not args.skip_switch)
        all_errors.extend(b_errors)
        all_warnings.extend(b_warnings)
    else:
        report = {}

    if "geometry" in report:
        g = report["geometry"]
        print(
            f"Geometry: {g['width']}x{g['height']} | walkableZones={g['walkableZoneCount']} | "
            f"colliders={g['colliderCount']} | landmarks={g['landmarkCount']} | npcs={g['npcCount']} | "
            f"spawnOK={g['spawnWalkable']}"
        )
    if "motion_delta" in report:
        md = report["motion_delta"]
        print(f"Live Motion Delta: t0->t3={md['t0_to_t3']} | t3->t6={md['t3_to_t6']}")
    if "switch_regression" in report:
        print(f"Switch Regression: {report['switch_regression']}")

    print(f"Visual QA Artifacts: {out_dir}")
    print("  - full.png, quad_nw.png, quad_ne.png, quad_sw.png, quad_se.png")
    print("  - motion_t0.png, motion_t3.png, motion_t6.png")

    if all_warnings:
        print(f"\nWARNINGS ({len(all_warnings)}):")
        for w in all_warnings:
            print(f"  [WARN] {w}")

    if all_errors:
        print(f"\nFAILED ({len(all_errors)} errors):")
        for e in all_errors:
            print(f"  [FAIL] {e}")
        return 1

    print("\nPASSED: All automated syntax, geometry, visual-motion, and switch-lifecycle checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
