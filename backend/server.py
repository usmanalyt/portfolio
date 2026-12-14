"""Zero-dependency Python 3 REST API server for Usman's portfolio backend."""

from __future__ import annotations

import json
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any, Dict, Tuple
from urllib.parse import parse_qs, urlparse

from backend.config import ServerConfig
from backend.portfolio_service import PortfolioService
from backend.security import SlidingWindowRateLimiter


def create_handler(
    config: ServerConfig,
    service: PortfolioService,
    limiter: SlidingWindowRateLimiter,
) -> type[BaseHTTPRequestHandler]:
    """Build an HTTP request handler bound to the provided config and service."""

    class PortfolioRequestHandler(BaseHTTPRequestHandler):
        server_version = "PortfolioPythonAPI/1.0"

        def _send_json(self, status: HTTPStatus, payload: Dict[str, Any]) -> None:
            origin = self.headers.get("Origin", "")
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(status.value)
            for key, value in config.security_headers(origin).items():
                self.send_header(key, value)
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _check_rate_limit(self) -> bool:
            client_ip = self.client_address[0] if self.client_address else "local"
            allowed, _ = limiter.allow(client_ip)
            if not allowed:
                self._send_json(
                    HTTPStatus.TOO_MANY_REQUESTS,
                    {"ok": False, "error": "Rate limit exceeded. Try again shortly."},
                )
                return False
            return True

        def do_OPTIONS(self) -> None:  # noqa: N802
            origin = self.headers.get("Origin", "")
            self.send_response(HTTPStatus.NO_CONTENT.value)
            for key, value in config.security_headers(origin).items():
                self.send_header(key, value)
            self.end_headers()

        def do_GET(self) -> None:  # noqa: N802
            if not self._check_rate_limit():
                return

            parsed = urlparse(self.path)
            params = parse_qs(parsed.query)

            if parsed.path == "/api/health":
                self._send_json(HTTPStatus.OK, {"ok": True, "service": "portfolio-python-api"})
            elif parsed.path == "/api/profile":
                self._send_json(HTTPStatus.OK, {"ok": True, "data": service.get_profile()})
            elif parsed.path == "/api/projects":
                category = params.get("category", [None])[0]
                self._send_json(
                    HTTPStatus.OK,
                    {"ok": True, "data": service.list_projects(category=category)},
                )
            elif parsed.path == "/api/skills":
                self._send_json(HTTPStatus.OK, {"ok": True, "data": service.list_skills()})
            elif parsed.path == "/api/search":
                query = params.get("q", [""])[0] or ""
                self._send_json(
                    HTTPStatus.OK,
                    {"ok": True, "query": query, "results": service.search(query)},
                )
            else:
                self._send_json(
                    HTTPStatus.NOT_FOUND,
                    {"ok": False, "error": f"Unknown endpoint: {parsed.path}"},
                )

        def do_POST(self) -> None:  # noqa: N802
            if not self._check_rate_limit():
                return

            parsed = urlparse(self.path)
            if parsed.path != "/api/contact":
                self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Endpoint not found"})
                return

            length = int(self.headers.get("Content-Length", "0") or "0")
            if length <= 0 or length > config.max_body_bytes:
                self._send_json(
                    HTTPStatus.BAD_REQUEST,
                    {"ok": False, "error": "Invalid or oversized request payload."},
                )
                return

            try:
                raw_body = self.rfile.read(length).decode("utf-8")
                payload = json.loads(raw_body)
            except (UnicodeDecodeError, json.JSONDecodeError):
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Malformed JSON."})
                return

            ok, result = service.submit_inquiry(payload if isinstance(payload, dict) else {})
            status = HTTPStatus.OK if ok else HTTPStatus.BAD_REQUEST
            self._send_json(status, result)

        def log_message(self, format: str, *args: object) -> None:  # noqa: A002
            return

    return PortfolioRequestHandler


def create_server(config: ServerConfig | None = None) -> Tuple[ThreadingHTTPServer, ServerConfig]:
    """Instantiate a configured ThreadingHTTPServer ready to serve requests."""
    cfg = config or ServerConfig()
    service = PortfolioService(inquiries_log_path=cfg.inquiries_log_path)
    limiter = SlidingWindowRateLimiter(
        max_requests=cfg.rate_limit_requests,
        window_seconds=cfg.rate_limit_window_seconds,
    )
    handler_cls = create_handler(cfg, service, limiter)
    return ThreadingHTTPServer((cfg.host, cfg.port), handler_cls), cfg


def main() -> None:
    server, cfg = create_server()
    print(f"Portfolio Python API listening on http://{cfg.host}:{cfg.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Portfolio Python API...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
