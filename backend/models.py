"""Typed domain models and validation primitives for the portfolio backend."""

from __future__ import annotations

import re
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple

EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


@dataclass(frozen=True)
class ProjectRecord:
    """Verified engineering project record."""

    id: str
    name: str
    category: str
    period: str
    context: str
    summary: str
    tech: Tuple[str, ...]
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    badge: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class ExperienceRecord:
    """Verified work experience entry."""

    id: str
    role: str
    organization: str
    period: str
    highlights: Tuple[str, ...]
    location: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class SkillDomain:
    """Grouped technical capability domain."""

    domain: str
    items: Tuple[str, ...]

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass(frozen=True)
class SearchResult:
    """Ranked search match returned by the portfolio search engine."""

    kind: str
    id: str
    title: str
    score: float
    matched_terms: Tuple[str, ...]
    snippet: str

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


@dataclass
class ContactInquiry:
    """Validated contact submission with UTC receipt metadata."""

    name: str
    email: str
    message: str
    received_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )

    def validate(self) -> List[str]:
        """Validate inquiry fields and return a list of human-readable errors."""
        errors: List[str] = []
        if len(self.name.strip()) < 2:
            errors.append("Name must be at least 2 characters.")
        if len(self.name.strip()) > 120:
            errors.append("Name must be 120 characters or fewer.")
        if not EMAIL_PATTERN.match(self.email.strip()):
            errors.append("A valid email address is required.")
        if len(self.message.strip()) < 10:
            errors.append("Message must be at least 10 characters.")
        if len(self.message.strip()) > 2500:
            errors.append("Message must be 2,500 characters or fewer.")
        return errors

    def to_dict(self) -> Dict[str, Any]:
        return {
            "name": self.name.strip(),
            "email": self.email.strip().lower(),
            "message": self.message.strip(),
            "received_at": self.received_at,
        }
