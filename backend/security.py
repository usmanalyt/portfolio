"""API security helpers: sliding-window rate limiting and input sanitization."""

from __future__ import annotations

import html
import re
import time
from collections import defaultdict, deque
from typing import Deque, Dict, Tuple

CONTROL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
WHITESPACE_COLLAPSE_RE = re.compile(r"[ \t]+")


def sanitize_text(value: object, max_length: int = 2500) -> str:
    """Strip unsafe control characters, normalize spacing, and escape HTML."""
    raw = str(value or "")
    cleaned = CONTROL_CHARS_RE.sub("", raw)
    cleaned = WHITESPACE_COLLAPSE_RE.sub(" ", cleaned).strip()
    escaped = html.escape(cleaned, quote=True)
    return escaped[:max_length]


class SlidingWindowRateLimiter:
    """Thread-safe-friendly in-memory sliding-window request rate limiter."""

    def __init__(self, max_requests: int = 30, window_seconds: int = 60) -> None:
        self.max_requests = max(1, max_requests)
        self.window_seconds = max(1, window_seconds)
        self._buckets: Dict[str, Deque[float]] = defaultdict(deque)

    def allow(self, client_key: str, now: float | None = None) -> Tuple[bool, int]:
        """Record a request if under quota and return (allowed, remaining)."""
        timestamp = time.monotonic() if now is None else now
        cutoff = timestamp - self.window_seconds
        bucket = self._buckets[client_key]

        while bucket and bucket[0] <= cutoff:
            bucket.popleft()

        if len(bucket) >= self.max_requests:
            return False, 0

        bucket.append(timestamp)
        remaining = max(0, self.max_requests - len(bucket))
        return True, remaining

    def reset(self, client_key: str | None = None) -> None:
        """Clear rate-limit history for a single client or all clients."""
        if client_key is None:
            self._buckets.clear()
        else:
            self._buckets.pop(client_key, None)
