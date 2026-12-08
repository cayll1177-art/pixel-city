"""Shared browser, static server, and deterministic stepping utilities for Pixel City tools."""

from __future__ import annotations

import base64
import functools
import http.server
import os
import re
import socketserver
import threading
from pathlib import Path
from typing import Tuple

REPO_ROOT = Path(__file__).resolve().parent.parent
CITY_SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9_-]*$")


def validate_city_slug(slug: str) -> str:
    """Validate and normalize a city slug before touching paths or URLs."""
    cleaned = slug.strip().lower()
    if not CITY_SLUG_RE.match(cleaned):
        raise ValueError(f"Invalid city slug '{slug}'. Expected lowercase alphanumeric/hyphen/underscore.")
    world_dir = REPO_ROOT / "worlds" / cleaned
    if not world_dir.is_dir():
        raise FileNotFoundError(f"World directory not found: {world_dir}")
    return cleaned


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A002
        pass


class LocalStaticServer:
    """Context manager serving REPO_ROOT over a multi-threaded localhost HTTP server."""

    def __init__(self, directory: Path = REPO_ROOT) -> None:
        self._directory = str(directory)
        self._httpd: socketserver.ThreadingTCPServer | None = None
        self.port: int = 0

    @property
    def base_url(self) -> str:
        return f"http://127.0.0.1:{self.port}"

    def __enter__(self) -> "LocalStaticServer":
        handler = functools.partial(_QuietHandler, directory=self._directory)
        self._httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
        self._httpd.daemon_threads = True
        self.port = self._httpd.server_address[1]
        threading.Thread(target=self._httpd.serve_forever, daemon=True).start()
        return self

    def __exit__(self, exc_type, exc, tb) -> None:
        if self._httpd is not None:
            self._httpd.shutdown()
            self._httpd.server_close()
            self._httpd = None


def launch_browser(playwright):
    """Launch headless Chromium using installed Chrome, Edge, or Playwright Chromium."""
    last_err = None
    for channel in ("chrome", "msedge", None):
        try:
            kwargs = {"headless": True}
            if channel:
                kwargs["channel"] = channel
            return playwright.chromium.launch(**kwargs)
        except Exception as err:  # pragma: no cover - environment dependent
            last_err = err
    raise RuntimeError(f"Unable to launch headless Chromium (Chrome/Edge/Playwright): {last_err}")


def open_city_page(
    browser,
    base_url: str,
    city_slug: str,
    extra_query: str = "",
    viewport: Tuple[int, int] = (1360, 820),
    timeout_ms: int = 20000,
):
    """Open a city URL, attach error collectors, and wait until the city world is ready."""
    errors: list[str] = []
    failed_requests: list[str] = []
    page = browser.new_page(viewport={"width": viewport[0], "height": viewport[1]})
    page.on("pageerror", lambda err: errors.append(f"PAGEERROR: {err}"))
    page.on(
        "console",
        lambda msg: errors.append(f"CONSOLE_ERROR: {msg.text}") if msg.type == "error" else None,
    )
    page.on(
        "response",
        lambda res: failed_requests.append(f"HTTP {res.status}: {res.url}") if res.status >= 400 else None,
    )

    qs = f"city={city_slug}" + (f"&{extra_query}" if extra_query else "")
    page.goto(f"{base_url}/?{qs}", wait_until="domcontentloaded")
    page.wait_for_function(
        f"() => window.PixelCity && window.PixelCity.activeWorld && "
        f"window.PixelCity.activeWorld.id === '{city_slug}' && "
        f"window.PixelCity.Renderer && window.PixelCity.Renderer.bufferCanvas",
        timeout=timeout_ms,
    )
    return page, errors, failed_requests


def install_deterministic_stepper(page, fps: int = 30, warmup_frames: int = 90) -> None:
    """Pause live RAF and step the PixelCity game loop deterministically at exact 1/fps."""
    page.evaluate(
        """({ fps, warmupFrames }) => {
            const PC = window.PixelCity;
            const Game = PC.Game;
            if (Game.rafId) {
                cancelAnimationFrame(Game.rafId);
                Game.rafId = null;
            }
            const dt = 1 / fps;
            window.__stepFrame = (stepDt) => {
                const d = typeof stepDt === 'number' ? stepDt : dt;
                Game.elapsed += d;
                PC.EntityPool.updateAll(d, Game.elapsed);
                if (PC.EntityPool.player) {
                    PC.Camera.follow(PC.EntityPool.player.x, PC.EntityPool.player.y, d);
                }
                PC.DialogueSystem.update(d);
                Game.nearbyLandmark = Game._findNearbyLandmark();
                Game._syncHUD();
                PC.Renderer.render(Game.elapsed, Game.nearbyLandmark);
            };
            for (let i = 0; i < warmupFrames; i++) {
                window.__stepFrame(dt);
            }
        }""",
        {"fps": fps, "warmupFrames": warmup_frames},
    )


def step_and_capture_png(page, steps: int = 1, fps: int = 30) -> bytes:
    """Advance simulation by `steps` deterministic frames and return native 1280x720 PNG bytes."""
    data_url = page.evaluate(
        """({ steps, fps }) => {
            const dt = 1 / fps;
            for (let i = 0; i < steps; i++) {
                window.__stepFrame(dt);
            }
            return window.PixelCity.Renderer.bufferCanvas.toDataURL('image/png');
        }""",
        {"steps": steps, "fps": fps},
    )
    return base64.b64decode(data_url.split(",", 1)[1])


def ensure_clean_dir(path: Path) -> Path:
    path.mkdir(parents=True, exist_ok=True)
    return path
