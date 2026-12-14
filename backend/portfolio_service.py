"""Portfolio business logic, search ranking, and inquiry persistence."""

from __future__ import annotations

import json
import math
import re
from pathlib import Path
from typing import Any, Dict, List, Sequence, Tuple

from backend.models import (
    ContactInquiry,
    ExperienceRecord,
    ProjectRecord,
    SearchResult,
    SkillDomain,
)
from backend.security import sanitize_text

TOKEN_RE = re.compile(r"[a-z0-9+#.]+")

PROFILE_DATA: Dict[str, str] = {
    "full_name": "Usman Usman Abubakar",
    "title": "Full-Stack Software Engineer",
    "specialty": "Applied AI & IoT Systems",
    "location": "Perlis, Malaysia",
    "email": "Usmanalyt@gmail.com",
    "phone": "+60 10-580 0057",
    "github": "https://github.com/usmanalyt",
    "linkedin": "https://linkedin.com/in/usmanalyt",
    "availability": "Open to full-time Software Engineering, Full-Stack & Applied AI roles (on-site or remote)",
}

PROJECTS_DATA: Tuple[ProjectRecord, ...] = (
    ProjectRecord(
        id="lab-allocation-engine",
        name="Lab Allocation Engine (Lab-Slot)",
        category="Full-Stack",
        period="2025 - 2026",
        context="Full-Stack Monorepo · 24 production deployments",
        summary=(
            "Full-stack TypeScript monorepo (95% TypeScript) pairing a React 19 / Vite "
            "interface with an Express.js, PostgreSQL, Prisma ORM, and Node-cron backend "
            "hardened with JWT, bcrypt, Zod, Helmet, Rate Limit, HPP, and CORS."
        ),
        tech=(
            "TypeScript",
            "React 19",
            "Vite",
            "Tailwind CSS",
            "Recharts",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Prisma ORM",
            "Zod",
        ),
        github_url="https://github.com/usmanalyt/lab-allocation-engine",
        live_url="https://studentbokingui.vercel.app/",
    ),
    ProjectRecord(
        id="find-my-device",
        name="Find My Device: Real-Time Geolocation Platform",
        category="Mobile & IoT",
        period="Jan 2026 - Present",
        context="Cross-Platform Mobile & Geospatial Dashboard",
        summary=(
            "React Native / Expo mobile client streaming real-time GPS telemetry to a "
            "JWT-protected Node.js & MongoDB API paired with a Leaflet.js live map dashboard."
        ),
        tech=("React Native", "Expo", "Node.js", "Leaflet.js", "MongoDB", "JWT"),
    ),
    ProjectRecord(
        id="ai-study-assistant",
        name="AI Study & Productivity Assistant",
        category="Applied AI",
        period="2026 - Present",
        context="Document-Aware AI Application",
        summary=(
            "Document-aware AI assistant engineered with Python, LangChain, OpenAI API, "
            "and Streamlit supporting file uploads, note summarisation, and contextual Q&A."
        ),
        tech=("Python", "LangChain", "OpenAI API", "Streamlit"),
    ),
    ProjectRecord(
        id="ai-roadmap",
        name="AI Roadmap: Autonomous Academic & Career Advisor",
        category="Applied AI",
        period="2025 - 2026",
        context="Full-Stack Applied AI · Team Lead (4 Developers)",
        summary=(
            "AI platform assessing user skills to generate personalised course pathways, "
            "career roadmaps, and real-time interview guidance."
        ),
        tech=("Full-Stack", "Applied AI", "System Architecture", "Agile Delivery"),
        github_url="https://github.com/Abdulbk2/AI-Roadmap",
        live_url="https://ai-roadmap-opal.vercel.app/",
        badge="Team Lead",
    ),
    ProjectRecord(
        id="weather-information-app",
        name="Weather Information App",
        category="Desktop & Systems",
        period="2025",
        context="Java Desktop GUI",
        summary=(
            "Zero-dependency Java Swing desktop application using multithreaded SwingWorker "
            "execution and a custom regex JSON parser for live metrics and 15-hour forecasts."
        ),
        tech=(
            "Java (JDK 8+)",
            "Java Swing",
            "SwingWorker",
            "HttpURLConnection",
            "OpenWeatherMap API",
        ),
        github_url="https://github.com/usmanalyt/Wheather-App",
    ),
    ProjectRecord(
        id="cia-helpdesk-system",
        name="CIA Helpdesk System",
        category="Full-Stack",
        period="2024 - 2025",
        context="Team Project (6 Members) · UniSIRAJ",
        summary=(
            "Multi-user helpdesk management system awarded Gold in Category B at the "
            "UniSID International Innovation, Invention and Design competition."
        ),
        tech=("Multi-User Web System", "Helpdesk Workflows", "Team Engineering"),
        badge="Gold Award · UniSID",
    ),
)

EXPERIENCE_DATA: Tuple[ExperienceRecord, ...] = (
    ExperienceRecord(
        id="bang-man-ltd",
        role="Freelance Full-Stack Software Engineer",
        organization="Independent / BANG MAN LTD (CAC-Registered)",
        period="2024 - 2026",
        location="Remote",
        highlights=(
            "Architected and delivered full-stack web platforms, cross-platform mobile apps, and AI productivity tools.",
            "Engineered structured backend APIs and MongoDB data models, including Forage Commonwealth Bank deliverables.",
        ),
    ),
    ExperienceRecord(
        id="zidio-development",
        role="Java Full Stack Developer Intern",
        organization="Zidio Development",
        period="Apr 2026 - Jul 2026",
        highlights=(
            "Engineered and integrated Java full-stack application features within a product-based agile team.",
        ),
    ),
    ExperienceRecord(
        id="codveda-technologies",
        role="Machine Learning Intern",
        organization="Codveda Technologies",
        period="Apr 2026",
        highlights=(
            "Conducted exploratory data analysis, predictive model development, and algorithm optimisation.",
        ),
    ),
    ExperienceRecord(
        id="saiket-systems",
        role="Software Developer Intern",
        organization="Saiket Systems",
        period="Mar 2026 - Apr 2026",
        highlights=(
            "Built and delivered assigned software modules during an intensive engineering sprint.",
        ),
    ),
    ExperienceRecord(
        id="unisiraj-it",
        role="Apex IT Technician",
        organization="Universiti Islam Antarabangsa Tuanku Syed Sirajuddin (UniSIRAJ)",
        period="Sep 2023 - Dec 2025",
        location="Perlis, Malaysia",
        highlights=(
            "Delivered tier-1/tier-2 incident resolution while administering Active Directory and Group Policy.",
            "Managed university-wide antivirus deployment and endpoint security compliance.",
        ),
    ),
    ExperienceRecord(
        id="adsphcda",
        role="IT Support Specialist",
        organization="Adamawa State Primary Health Care Development Agency (ADSPHCDA)",
        period="2022 - 2023",
        location="Yola, Nigeria",
        highlights=(
            "Operated state-wide healthcare information systems and LAN/Wi-Fi infrastructure for 100+ staff.",
            "Led digital literacy and data-entry workshops improving field collection accuracy.",
        ),
    ),
)

SKILLS_DATA: Tuple[SkillDomain, ...] = (
    SkillDomain("Languages", ("TypeScript", "JavaScript (ES2023)", "Python 3", "Java", "C++", "Bash")),
    SkillDomain(
        "Frontend & Mobile",
        ("React.js (React 19)", "Next.js", "React Native", "Expo", "Vite", "Tailwind CSS", "Recharts", "Framer Motion"),
    ),
    SkillDomain(
        "Backend & Databases",
        ("Node.js", "Express.js", "Java (Swing)", "REST APIs", "JWT & bcrypt", "Zod", "PostgreSQL", "Prisma ORM", "MongoDB"),
    ),
    SkillDomain(
        "AI, Data & IoT",
        ("OpenAI API", "Google Gemini", "Claude AI", "LangChain", "Streamlit", "Machine Learning", "IoT Sensor Integration", "MQTT", "Edge Computing"),
    ),
    SkillDomain(
        "DevOps, Cloud & Security",
        ("Git", "GitHub", "Docker", "Linux (Ubuntu, Kali, Mint)", "CI/CD Basics", "API Security Hardening", "OWASP Top 10", "Snort IDS"),
    ),
    SkillDomain(
        "Infrastructure & Systems",
        ("Active Directory", "Group Policy", "TCP/IP", "VLANs", "SDN", "DHCP", "DNS", "Endpoint Security"),
    ),
)


class PortfolioService:
    """Provides structured read, search, audit, and inquiry recording operations."""

    def __init__(self, inquiries_log_path: Path | None = None) -> None:
        self.inquiries_log_path = inquiries_log_path

    def get_profile(self) -> Dict[str, Any]:
        return {
            **PROFILE_DATA,
            "project_count": len(PROJECTS_DATA),
            "experience_count": len(EXPERIENCE_DATA),
            "skill_domain_count": len(SKILLS_DATA),
        }

    def list_projects(self, category: str | None = None) -> List[Dict[str, Any]]:
        if not category or category.lower() == "all":
            return [project.to_dict() for project in PROJECTS_DATA]
        normalized = category.strip().lower()
        return [
            project.to_dict()
            for project in PROJECTS_DATA
            if project.category.lower() == normalized
        ]

    def list_skills(self) -> List[Dict[str, Any]]:
        return [group.to_dict() for group in SKILLS_DATA]

    def search(self, query: str, limit: int = 8) -> List[Dict[str, Any]]:
        """Score projects, roles, and skill domains using lightweight TF-IDF weighting."""
        tokens = TOKEN_RE.findall(query.lower())
        if not tokens:
            return []

        corpus: List[Tuple[str, str, str, str]] = []
        for proj in PROJECTS_DATA:
            text = f"{proj.name} {proj.category} {' '.join(proj.tech)} {proj.summary}"
            corpus.append(("project", proj.id, proj.name, text))
        for exp in EXPERIENCE_DATA:
            text = f"{exp.role} {exp.organization} {' '.join(exp.highlights)}"
            corpus.append(("experience", exp.id, f"{exp.role} — {exp.organization}", text))
        for grp in SKILLS_DATA:
            text = f"{grp.domain} {' '.join(grp.items)}"
            corpus.append(("skills", grp.domain.lower().replace(" ", "-"), grp.domain, text))

        doc_count = len(corpus)
        doc_freq: Dict[str, int] = {}
        for term in set(tokens):
            doc_freq[term] = sum(1 for _, _, _, body in corpus if term in body.lower())

        ranked: List[SearchResult] = []
        for kind, item_id, title, body in corpus:
            body_lower = body.lower()
            title_lower = title.lower()
            matched: List[str] = []
            score = 0.0

            for term in set(tokens):
                count = body_lower.count(term)
                if count == 0:
                    continue
                matched.append(term)
                idf = math.log((doc_count + 1) / (doc_freq.get(term, 0) + 1)) + 1.0
                title_boost = 2.0 if term in title_lower else 1.0
                score += (1.0 + math.log(count)) * idf * title_boost

            if score > 0:
                ranked.append(
                    SearchResult(
                        kind=kind,
                        id=item_id,
                        title=title,
                        score=round(score, 3),
                        matched_terms=tuple(sorted(matched)),
                        snippet=body[:160].strip(),
                    )
                )

        ranked.sort(key=lambda item: item.score, reverse=True)
        return [item.to_dict() for item in ranked[:limit]]

    def submit_inquiry(self, payload: Dict[str, Any]) -> Tuple[bool, Dict[str, Any]]:
        """Sanitize, validate, and optionally persist a recruiter contact inquiry."""
        inquiry = ContactInquiry(
            name=sanitize_text(payload.get("name", ""), max_length=120),
            email=sanitize_text(payload.get("email", ""), max_length=180),
            message=sanitize_text(payload.get("message", ""), max_length=2500),
        )
        errors = inquiry.validate()
        if errors:
            return False, {"ok": False, "errors": errors}

        record = inquiry.to_dict()
        if self.inquiries_log_path is not None:
            self.inquiries_log_path.parent.mkdir(parents=True, exist_ok=True)
            with self.inquiries_log_path.open("a", encoding="utf-8") as handle:
                handle.write(json.dumps(record, ensure_ascii=False) + "\n")

        return True, {"ok": True, "received_at": record["received_at"]}

    def export_full_snapshot(self) -> Dict[str, Any]:
        """Export the complete verified portfolio structure as JSON."""
        return {
            "profile": self.get_profile(),
            "projects": self.list_projects(),
            "experience": [item.to_dict() for item in EXPERIENCE_DATA],
            "skills": self.list_skills(),
        }

    def audit_integrity(self) -> Sequence[str]:
        """Check data completeness across projects, experience, and skills."""
        issues: List[str] = []
        seen_ids: set[str] = set()
        for proj in PROJECTS_DATA:
            if proj.id in seen_ids:
                issues.append(f"Duplicate project id: {proj.id}")
            seen_ids.add(proj.id)
            if not proj.tech:
                issues.append(f"Project {proj.id} is missing tech tags")
        if not EXPERIENCE_DATA:
            issues.append("Experience dataset is empty")
        if not SKILLS_DATA:
            issues.append("Skills dataset is empty")
        return issues
