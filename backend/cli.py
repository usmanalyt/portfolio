"""Command-line toolkit for auditing, searching, and exporting portfolio data."""

from __future__ import annotations

import argparse
import json
import sys
from typing import Sequence

from backend.portfolio_service import PortfolioService


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="python -m backend.cli",
        description="Audit, search, and export Usman Usman Abubakar's portfolio data.",
    )
    parser.add_argument("--summary", action="store_true", help="Print profile summary")
    parser.add_argument("--search", type=str, metavar="QUERY", help="Search projects and skills")
    parser.add_argument("--export-json", action="store_true", help="Export full portfolio JSON")
    parser.add_argument("--audit", action="store_true", help="Validate portfolio data integrity")
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    service = PortfolioService()

    if args.audit:
        issues = service.audit_integrity()
        if issues:
            for issue in issues:
                print(f"[AUDIT ERROR] {issue}", file=sys.stderr)
            return 1
        print("Portfolio integrity audit passed with 0 issues.")
        return 0

    if args.search:
        results = service.search(args.search)
        print(json.dumps({"query": args.search, "results": results}, indent=2))
        return 0

    if args.export_json:
        print(json.dumps(service.export_full_snapshot(), indent=2))
        return 0

    profile = service.get_profile()
    print(f"{profile['full_name']} — {profile['title']} ({profile['specialty']})")
    print(f"Location: {profile['location']} | Email: {profile['email']}")
    print(
        f"Tracked: {profile['project_count']} projects, "
        f"{profile['experience_count']} roles, "
        f"{profile['skill_domain_count']} skill domains"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
