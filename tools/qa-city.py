#!/usr/bin/env python3
"""Pixel City Automated QA & Visual Inspection Generator.

Usage:
    python tools/qa-city.py <city_slug> [--out <dir>] [--skip-switch]
    python tools/qa-city.py <city_slug> --ref <image_path> [--prep-only] [--out <dir>]

Performs:
  1. JS syntax checks (`node --check`) on manifest and world pack scripts.
  2. Static Zero-GC & lifecycle hygiene audit on `effects.js` and `sprites.js`.
  3. Live engine contract, spawn/landmark walkability, and NPC collider checks.
  4. Native 1280x720 full render + 4x 2x-zoomed quadrant crops (NW/NE/SW/SE)
     + 3 multi-frame motion snapshots (t=0s, t=3s, t=6s) with live-motion delta check.
  5. Multi-city repeated & rapid switch regression test (0 console/page errors).
  6. Optional reference-image preprocessing (`--ref`, `--prep-only`) and quantitative
     comparison (`ref_1280x720.png`, `ref_grid.png`, `compare_ref_vs_render.png`,
     `diff_heatmap.png`, `quad_ref_*.png`, layout_sim / rgb_corr / pixel_sim / MAE).
"""

from __future__ import annotations

import argparse
import io
import math
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageOps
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
    return compute_image_mae(im_a, im_b)


def compute_image_mae(im_a: Image.Image, im_b: Image.Image) -> float:
    diff = ImageChops.difference(im_a, im_b)
    hist = diff.histogram()
    # Histogram has 3*256 bins (R, G, B); compute mean absolute channel delta
    total_pixels = im_a.size[0] * im_a.size[1] * 3
    weighted_sum = sum((i % 256) * count for i, count in enumerate(hist))
    return weighted_sum / max(1, total_pixels)


def compute_rgb_correlation(im_a: Image.Image, im_b: Image.Image) -> float:
    """Compute Pearson RGB correlation (%) on downsampled 160x90 images."""
    a_bytes = im_a.resize((160, 90), Image.Resampling.BILINEAR).tobytes()
    b_bytes = im_b.resize((160, 90), Image.Resampling.BILINEAR).tobytes()
    n = len(a_bytes)
    if n == 0:
        return 0.0
    mean_a = sum(a_bytes) / n
    mean_b = sum(b_bytes) / n
    cov = 0.0
    var_a = 0.0
    var_b = 0.0
    for xa, xb in zip(a_bytes, b_bytes):
        da = xa - mean_a
        db = xb - mean_b
        cov += da * db
        var_a += da * da
        var_b += db * db
    denom = math.sqrt(var_a * var_b)
    if denom <= 1e-9:
        return 0.0
    return (cov / denom) * 100.0


def build_heatmap_image(ref_img: Image.Image, render_img: Image.Image) -> Image.Image:
    """Build a 1280x720 per-pixel MAE heatmap (black/blue=low, yellow/red=high)."""
    diff_gray = ImageChops.difference(ref_img, render_img).convert("L")
    # Boost sensitivity slightly so subtle tonal errors remain visible
    lut_r: list[int] = []
    lut_g: list[int] = []
    lut_b: list[int] = []
    for i in range(256):
        t = min(1.0, (i / 255.0) * 2.2)
        if t < 0.33:
            u = t / 0.33
            r, g, b = int(12 * u), int(24 * u), int(40 + 160 * u)
        elif t < 0.66:
            u = (t - 0.33) / 0.33
            r, g, b = int(12 + 230 * u), int(24 + 196 * u), int(200 * (1.0 - u))
        else:
            u = (t - 0.66) / 0.34
            r, g, b = 242, int(220 * (1.0 - u * 0.85)), int(20 * u)
        lut_r.append(r)
        lut_g.append(g)
        lut_b.append(b)
    return Image.merge("RGB", (diff_gray.point(lut_r), diff_gray.point(lut_g), diff_gray.point(lut_b)))


def prepare_reference_artifacts(ref_path: Path, out_dir: Path, grid_step: int = 80) -> Image.Image:
    """Center-crop to 16:9, resize to 1280x720, and write ref_1280x720.png + ref_grid.png."""
    if not ref_path.is_file():
        raise FileNotFoundError(f"Reference image not found: {ref_path}")
    src = Image.open(ref_path).convert("RGB")
    ref_img = ImageOps.fit(src, (1280, 720), method=Image.Resampling.LANCZOS)
    ref_img.save(out_dir / "ref_1280x720.png")

    grid_img = ref_img.copy()
    draw = ImageDraw.Draw(grid_img, "RGBA")
    w, h = grid_img.size
    for x in range(0, w + 1, grid_step):
        draw.line([(x, 0), (x, h)], fill=(255, 255, 255, 115), width=1)
        if x < w:
            label = str(x)
            draw.rectangle([x + 2, 2, x + 30, 15], fill=(10, 14, 24, 185))
            draw.text((x + 4, 3), label, fill=(255, 240, 160, 255))
    for y in range(0, h + 1, grid_step):
        draw.line([(0, y), (w, y)], fill=(255, 255, 255, 115), width=1)
        if y > 0 and y < h:
            label = str(y)
            draw.rectangle([2, y + 2, 30, y + 15], fill=(10, 14, 24, 185))
            draw.text((4, y + 3), label, fill=(255, 240, 160, 255))
    grid_img.save(out_dir / "ref_grid.png")
    return ref_img


def generate_reference_comparison(ref_img: Image.Image, render_png: bytes, out_dir: Path) -> dict:
    """Generate stacked/quadrant reference comparisons, diff heatmap, and quantitative metrics."""
    render_img = Image.open(io.BytesIO(render_png)).convert("RGB")
    if render_img.size != ref_img.size:
        render_img = render_img.resize(ref_img.size, Image.Resampling.NEAREST)

    mae = compute_image_mae(ref_img, render_img)
    pixel_sim = (1.0 - mae / 255.0) * 100.0

    ref_small = ref_img.resize((160, 90), Image.Resampling.BILINEAR)
    ren_small = render_img.resize((160, 90), Image.Resampling.BILINEAR)
    layout_mae = compute_image_mae(ref_small, ren_small)
    layout_sim = (1.0 - layout_mae / 255.0) * 100.0
    rgb_corr = compute_rgb_correlation(ref_img, render_img)

    w, h = ref_img.size
    stacked = Image.new("RGB", (w, h * 2))
    stacked.paste(ref_img, (0, 0))
    stacked.paste(render_img, (0, h))
    stacked.save(out_dir / "compare_ref_vs_render.png")

    build_heatmap_image(ref_img, render_img).save(out_dir / "diff_heatmap.png")

    hw, hh = w // 2, h // 2
    quads = {
        "quad_ref_nw.png": (0, 0, hw, hh),
        "quad_ref_ne.png": (hw, 0, w, hh),
        "quad_ref_sw.png": (0, hh, hw, h),
        "quad_ref_se.png": (hw, hh, w, h),
    }
    for name, box in quads.items():
        pair = Image.new("RGB", (w, hh))
        pair.paste(ref_img.crop(box), (0, 0))
        pair.paste(render_img.crop(box), (hw, 0))
        pair.save(out_dir / name)

    return {
        "layout_sim": round(layout_sim, 2),
        "rgb_corr": round(rgb_corr, 2),
        "pixel_sim": round(pixel_sim, 2),
        "mae": round(mae, 2),
    }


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
    parser.add_argument("city_slug", help="Lowercase city slug (e.g., seoul, napoli, busan, tokyo)")
    parser.add_argument("--out", help="Output directory for QA snapshots (defaults to system temp dir)")
    parser.add_argument("--skip-switch", action="store_true", help="Skip multi-city switch regression test")
    parser.add_argument("--ref", help="Optional path to a visual reference image for Stage 0 grid & quantitative QA")
    parser.add_argument(
        "--prep-only",
        action="store_true",
        help="Only generate ref_1280x720.png and ref_grid.png (requires --ref; usable before worlds/<city>/ exists)",
    )
    args = parser.parse_args()

    if args.prep_only and not args.ref:
        print("[ERROR] --prep-only requires --ref <image_path>.", file=sys.stderr)
        return 1

    try:
        if args.prep_only:
            city_slug = args.city_slug.strip().lower()
            if not re.fullmatch(r"[a-z0-9-]+", city_slug):
                raise ValueError(f"Invalid city slug '{args.city_slug}': use lowercase letters, digits, and hyphens.")
        else:
            city_slug = validate_city_slug(args.city_slug)
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    out_dir = Path(args.out) if args.out else Path(tempfile.gettempdir()) / "pixel-city-qa" / city_slug
    ensure_clean_dir(out_dir)

    ref_img: Image.Image | None = None
    if args.ref:
        try:
            ref_img = prepare_reference_artifacts(Path(args.ref), out_dir)
        except Exception as exc:
            print(f"[ERROR] Failed to prepare reference image: {exc}", file=sys.stderr)
            return 1
        if args.prep_only:
            print(f"=== Pixel City Reference Prep: {city_slug} ===")
            print(f"Reference Artifacts: {out_dir}")
            print("  - ref_1280x720.png, ref_grid.png")
            return 0

    print(f"=== Pixel City QA: {city_slug} ===")
    all_errors = run_syntax_checks(city_slug)
    hygiene_errors, all_warnings = run_static_hygiene_audit(city_slug)
    all_errors.extend(hygiene_errors)

    if not all_errors:
        b_errors, b_warnings, report = run_browser_qa(city_slug, out_dir, not args.skip_switch)
        all_errors.extend(b_errors)
        all_warnings.extend(b_warnings)
        full_png_path = out_dir / "full.png"
        if ref_img is not None and full_png_path.is_file():
            report["ref_metrics"] = generate_reference_comparison(ref_img, full_png_path.read_bytes(), out_dir)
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
    if "ref_metrics" in report:
        rm = report["ref_metrics"]
        print(
            f"Reference Metrics: layout_sim={rm['layout_sim']}% | rgb_corr={rm['rgb_corr']}% | "
            f"pixel_sim={rm['pixel_sim']}% | MAE={rm['mae']}"
        )
    if "switch_regression" in report:
        print(f"Switch Regression: {report['switch_regression']}")

    print(f"Visual QA Artifacts: {out_dir}")
    print("  - full.png, quad_nw.png, quad_ne.png, quad_sw.png, quad_se.png")
    print("  - motion_t0.png, motion_t3.png, motion_t6.png")
    if ref_img is not None:
        print("  - ref_1280x720.png, ref_grid.png, compare_ref_vs_render.png, diff_heatmap.png")
        print("  - quad_ref_nw.png, quad_ref_ne.png, quad_ref_sw.png, quad_ref_se.png")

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
