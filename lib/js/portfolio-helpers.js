/**
 * Portfolio JavaScript Helpers (ES2023)
 * Pure functions powering live project search, CV summary export,
 * contact form validation, and Kai HSL accent calculations.
 */

export const HUE_SWATCHES = [
  { name: "Amber", hue: 34, swatch: "hsl(34, 92%, 54%)" },
];

/**
 * Filter and rank projects by category and free-text query across
 * title, context, summary, highlights, and technology tags.
 */
export function filterProjectsByQuery(projects, category = "All", query = "") {
  const normalizedQuery = String(query || "").trim().toLowerCase();

  const categoryMatches =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);

  if (!normalizedQuery) {
    return categoryMatches;
  }

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);

  return categoryMatches
    .map((project) => {
      const titleHaystack = `${project.name} ${project.context}`.toLowerCase();
      const techHaystack = project.tech.join(" ").toLowerCase();
      const bodyHaystack = `${project.summary} ${project.highlights.join(" ")}`.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (titleHaystack.includes(term)) score += 4;
        if (techHaystack.includes(term)) score += 3;
        if (bodyHaystack.includes(term)) score += 1;
      }

      return { project, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.project);
}

/**
 * Aggregate total technology count and per-domain breakdown.
 */
export function computeSkillStats(skillGroups) {
  const domains = skillGroups.map((group) => ({
    domain: group.domain,
    count: group.items.length,
  }));

  const totalSkills = domains.reduce((sum, item) => sum + item.count, 0);
  return {
    domainCount: domains.length,
    totalSkills,
    domains,
  };
}

/**
 * Normalize and validate contact inquiry form payloads.
 */
export function validateContactForm(payload) {
  const name = String(payload?.name || "").trim();
  const email = String(payload?.email || "").trim();
  const message = String(payload?.message || "").trim();

  const errors = {};

  if (name.length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.length < 10) {
    errors.message = "Please enter a short message (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, message },
  };
}

/**
 * Resolve indefinite English article ("a" vs "an") for typed role phrases.
 */
export function resolveArticle(phrase) {
  const trimmed = String(phrase || "").trim();
  if (!trimmed) return "a";
  return /^[AEIOUaeiou]/.test(trimmed) ? "an" : "a";
}

/**
 * Compute Kai HSL accent palette strings for a given hue and theme mode.
 */
export function buildAccentPalette(hue, isDark = true) {
  const safeHue = Number.isFinite(Number(hue))
    ? ((Number(hue) % 360) + 360) % 360
    : 210;

  return {
    hue: safeHue,
    primary: isDark
      ? `hsl(${safeHue}, 88%, 58%)`
      : `hsl(${safeHue}, 85%, 48%)`,
    primaryAlt: isDark
      ? `hsl(${safeHue}, 88%, 50%)`
      : `hsl(${safeHue}, 85%, 42%)`,
    soft: isDark
      ? `hsla(${safeHue}, 88%, 58%, 0.12)`
      : `hsla(${safeHue}, 85%, 48%, 0.1)`,
  };
}

/**
 * Format Usman's verified CV records into a clean plain-text export.
 */
export function buildResumeTextExport({
  profile,
  experience,
  projects,
  education,
  credentials,
  skillGroups,
}) {
  const divider = "=".repeat(64);
  const subDivider = "-".repeat(64);
  const lines = [
    profile.fullName.toUpperCase(),
    `${profile.title} | ${profile.specialty}`,
    `Location: ${profile.location} | Email: ${profile.email} | Phone: ${profile.phone}`,
    `GitHub: ${profile.githubHandle} | LinkedIn: ${profile.linkedinHandle}`,
    divider,
    "",
    "ABOUT",
    subDivider,
    profile.about,
    profile.aboutSecondary,
    "",
    "WORK EXPERIENCE",
    subDivider,
  ];

  for (const role of experience) {
    const locationSuffix = role.location ? ` | ${role.location}` : "";
    lines.push(`${role.role} — ${role.organization}`);
    lines.push(`${role.period}${locationSuffix}`);
    for (const point of role.highlights) {
      lines.push(`  • ${point}`);
    }
    lines.push("");
  }

  lines.push("SELECTED ENGINEERING PROJECTS", subDivider);
  for (const project of projects) {
    lines.push(`${project.name} (${project.period})`);
    lines.push(`  Tech: ${project.tech.join(", ")}`);
    if (project.liveUrl) {
      lines.push(`  Live: ${project.liveUrl}`);
    }
    if (project.githubUrl) {
      lines.push(`  Repo: ${project.githubUrl}`);
    }
    for (const point of project.highlights) {
      lines.push(`  • ${point}`);
    }
    lines.push("");
  }

  lines.push("TECHNICAL SKILLS", subDivider);
  for (const group of skillGroups) {
    lines.push(`${group.domain}: ${group.items.join(", ")}`);
  }
  lines.push("");

  lines.push("EDUCATION", subDivider);
  lines.push(`${education.degree} — ${education.institution}`);
  lines.push(`${education.expectedGraduation} | ${education.location}`);
  lines.push("");

  lines.push("CERTIFICATIONS, HONOURS, AWARDS & LEADERSHIP", subDivider);
  for (const cred of credentials) {
    const dateTag = cred.date ? ` (${cred.date})` : "";
    lines.push(`  • ${cred.title} — ${cred.issuer}${dateTag}`);
  }

  return lines.join("\n");
}
