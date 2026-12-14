"""Unit tests for the Python portfolio backend, search engine, and security utilities."""

from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from backend.portfolio_service import PortfolioService
from backend.security import SlidingWindowRateLimiter, sanitize_text


class PortfolioBackendTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        log_path = Path(self.temp_dir.name) / "inquiries.jsonl"
        self.service = PortfolioService(inquiries_log_path=log_path)

    def tearDown(self) -> None:
        self.temp_dir.cleanup()

    def test_integrity_audit_passes(self) -> None:
        self.assertEqual(list(self.service.audit_integrity()), [])

    def test_search_ranks_matching_projects(self) -> None:
        results = self.service.search("TypeScript Prisma PostgreSQL")
        self.assertTrue(len(results) > 0)
        self.assertEqual(results[0]["id"], "lab-allocation-engine")

    def test_contact_validation_rejects_invalid_payload(self) -> None:
        ok, payload = self.service.submit_inquiry(
            {"name": "A", "email": "not-an-email", "message": "short"}
        )
        self.assertFalse(ok)
        self.assertGreaterEqual(len(payload["errors"]), 3)

    def test_contact_submission_sanitizes_and_persists(self) -> None:
        ok, payload = self.service.submit_inquiry(
            {
                "name": "Recruiter <script>",
                "email": "hiring@example.com",
                "message": "We would love to discuss a Full-Stack Software Engineer role.",
            }
        )
        self.assertTrue(ok)
        self.assertIn("received_at", payload)

    def test_rate_limiter_enforces_quota(self) -> None:
        limiter = SlidingWindowRateLimiter(max_requests=2, window_seconds=60)
        self.assertEqual(limiter.allow("127.0.0.1", now=100.0), (True, 1))
        self.assertEqual(limiter.allow("127.0.0.1", now=101.0), (True, 0))
        self.assertEqual(limiter.allow("127.0.0.1", now=102.0), (False, 0))
        self.assertEqual(limiter.allow("127.0.0.1", now=165.0), (True, 1))

    def test_sanitize_escapes_html_and_strips_control_chars(self) -> None:
        cleaned = sanitize_text("<b>Hello\x00   World</b>")
        self.assertEqual(cleaned, "&lt;b&gt;Hello World&lt;/b&gt;")


if __name__ == "__main__":
    unittest.main()
