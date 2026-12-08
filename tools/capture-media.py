#!/usr/bin/env python3
"""Pixel City Official Showcase Media Generator (PNG, 10s 12fps GIF, 25s 30fps MP4).

Usage:
    python tools/capture-media.py <city_slug> [--only all|png|gif|mp4]

Outputs into `assets/<city_slug>/`:
  - pixel-city-<city_slug>.png       (1280x720 crisp still frame)
  - pixel-city-<city_slug>.gif       (1280x720, 12fps, 10s / 120 deterministic frames)
  - pixel-city-<city_slug>-25s.mp4   (1280x720, 30fps, 25s / 750 deterministic frames, H.264 High)
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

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

GIF_FPS = 12
GIF_DURATION_SEC = 10
GIF_FRAMES = GIF_FPS * GIF_DURATION_SEC  # 120 frames

MP4_FPS = 30
MP4_DURATION_SEC = 25
MP4_FRAMES = MP4_FPS * MP4_DURATION_SEC  # 750 frames
WARMUP_FRAMES = MP4_FPS * 3              # 3s deterministic warmup


def encode_gif(frames_dir: Path, out_gif: Path) -> None:
    palette_path = frames_dir / "palette.png"
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-framerate", str(GIF_FPS),
            "-i", str(frames_dir / "frame_%04d.png"),
            "-vf", "palettegen=stats_mode=diff",
            str(palette_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-framerate", str(GIF_FPS),
            "-i", str(frames_dir / "frame_%04d.png"),
            "-i", str(palette_path),
            "-lavfi", "paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle",
            str(out_gif),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate official Pixel City showcase media for a city.")
    parser.add_argument("city_slug", help="Lowercase city slug (e.g., seoul, napoli, tokyo)")
    parser.add_argument("--only", choices=("all", "png", "gif", "mp4"), default="all")
    args = parser.parse_args()

    try:
        city_slug = validate_city_slug(args.city_slug)
    except Exception as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    want_png = args.only in ("all", "png")
    want_gif = args.only in ("all", "gif")
    want_mp4 = args.only in ("all", "mp4")

    if (want_gif or want_mp4) and shutil.which("ffmpeg") is None:
        print("[ERROR] ffmpeg is required on PATH to encode GIF/MP4 media.", file=sys.stderr)
        return 1

    assets_dir = ensure_clean_dir(REPO_ROOT / "assets" / city_slug)
    out_png = assets_dir / f"pixel-city-{city_slug}.png"
    out_gif = assets_dir / f"pixel-city-{city_slug}.gif"
    out_mp4 = assets_dir / f"pixel-city-{city_slug}-25s.mp4"

    with LocalStaticServer(REPO_ROOT) as server:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                page, errors, failed_reqs = open_city_page(browser, server.base_url, city_slug)
                install_deterministic_stepper(page, fps=MP4_FPS, warmup_frames=WARMUP_FRAMES)

                if want_png and not want_gif and not want_mp4:
                    out_png.write_bytes(step_and_capture_png(page, steps=1, fps=MP4_FPS))
                    print(f"Saved PNG: {out_png} ({out_png.stat().st_size:,} bytes)")

                if want_gif:
                    with tempfile.TemporaryDirectory(prefix=f"pixel-city-gif-{city_slug}-") as tmp:
                        tmp_dir = Path(tmp)
                        print(f"Capturing {GIF_FRAMES} deterministic {GIF_FPS}fps frames for GIF...", flush=True)
                        for i in range(GIF_FRAMES):
                            png_bytes = step_and_capture_png(page, steps=1, fps=GIF_FPS)
                            (tmp_dir / f"frame_{i:04d}.png").write_bytes(png_bytes)
                            if want_png and i == 30:
                                out_png.write_bytes(png_bytes)
                        encode_gif(tmp_dir, out_gif)
                        print(f"Saved GIF: {out_gif} ({out_gif.stat().st_size:,} bytes)")
                        if want_png:
                            print(f"Saved PNG: {out_png} ({out_png.stat().st_size:,} bytes)")
                            want_png = False

                if want_mp4:
                    print(f"Capturing {MP4_FRAMES} deterministic {MP4_FPS}fps frames for 25s MP4...", flush=True)
                    ffmpeg_proc = subprocess.Popen(
                        [
                            "ffmpeg", "-y",
                            "-f", "image2pipe",
                            "-vcodec", "png",
                            "-framerate", str(MP4_FPS),
                            "-i", "-",
                            "-c:v", "libx264",
                            "-profile:v", "high",
                            "-pix_fmt", "yuv420p",
                            "-crf", "16",
                            "-preset", "medium",
                            "-movflags", "+faststart",
                            "-an",
                            str(out_mp4),
                        ],
                        stdin=subprocess.PIPE,
                        stdout=subprocess.DEVNULL,
                        stderr=subprocess.PIPE,
                    )
                    try:
                        for i in range(MP4_FRAMES):
                            png_bytes = step_and_capture_png(page, steps=1, fps=MP4_FPS)
                            ffmpeg_proc.stdin.write(png_bytes)
                            if want_png and i == 60:
                                out_png.write_bytes(png_bytes)
                                want_png = False
                            if (i + 1) % 150 == 0:
                                print(f"  Captured {i + 1}/{MP4_FRAMES} frames...", flush=True)
                    finally:
                        if ffmpeg_proc.stdin:
                            ffmpeg_proc.stdin.close()
                        _, stderr_bytes = ffmpeg_proc.communicate()
                        if ffmpeg_proc.returncode != 0:
                            print(stderr_bytes.decode("utf-8", errors="replace"), file=sys.stderr)
                            return 1
                    print(f"Saved MP4: {out_mp4} ({out_mp4.stat().st_size:,} bytes)")
                    if args.only == "mp4" and out_png.exists():
                        pass

                if errors or failed_reqs:
                    print("RUNTIME ERRORS DETECTED:", file=sys.stderr)
                    for e in errors + failed_reqs:
                        print(f"  {e}", file=sys.stderr)
                    return 1
            finally:
                browser.close()

    print("Zero runtime errors during media capture.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
