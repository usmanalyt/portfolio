"""Runtime configuration and security policy defaults for the portfolio API."""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, Tuple


@dataclass(frozen=True)
class ServerConfig:
    """Immutable configuration loaded from environment variables with safe defaults."""

    host: str = field(default_factory=lambda: os.getenv("PORTFOLIO_API_HOST", "127.0.0.1"))
    port: int = field(default_factory=lambda: int(os.getenv("PORTFOLIO_API_PORT", "8000")))
    max_body_bytes: int = 16_384
    rate_limit_requests: int = 30
    rate_limit_window_seconds: int = 60
    allowed_origins: Tuple[str, ...] = (
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://usmanalyt.dev",
    )
    inquiries_log_path: Path = field(
        default_factory=lambda: Path(__file__).resolve().parent / "data" / "inquiries.jsonl"
    )

    def security_headers(self, origin: str = "") -> Dict[str, str]:
        """Return hardened OWASP HTTP response headers with strict CORS matching."""
        headers: Dict[str, str] = {
            "Content-Type": "application/json; charset=utf-8",
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "strict-origin-when-cross-origin",
            "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
            "Cache-Control": "no-store",
        }
        if origin in self.allowed_origins:
            headers["Access-Control-Allow-Origin"] = origin
            headers["Vary"] = "Origin"
            headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
            headers["Access-Control-Allow-Headers"] = "Content-Type"
        return headers
