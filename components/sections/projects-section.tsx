"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CloudSun,
  Compass,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  Shield,
  Sparkles,
  Trophy,
} from "lucide-react";
import { ADDITIONAL_WORK, PROJECTS } from "@/lib/portfolio-data";
import { filterProjectsByQuery } from "@/lib/js/portfolio-helpers";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProjectSearchBar } from "@/components/js/ProjectSearchBar";

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Applied AI",
  "Mobile & IoT",
  "Desktop & Systems",
];

function ProjectModal({
  project,
  trigger,
}: {
  project: ProjectItem;
  trigger: React.ReactNode;
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <div className="space-y-4">
          <div className="space-y-1 pr-8">
            <p className="font-mono text-xs text-[var(--first-color)]">
              {project.period} · {project.context}
            </p>
            <DialogTitle>{project.name}</DialogTitle>
            <DialogDescription>{project.summary}</DialogDescription>
          </div>

          <ul className="space-y-2 border-t border-[var(--border-color)] pt-4 text-sm leading-relaxed text-[var(--text-color)]">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--first-color)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="kai-chip">
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--border-color)] pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kai-button px-4 py-2 text-xs"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Live Website
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    project.liveUrl
                      ? "kai-button-ghost px-4 py-2 text-xs"
                      : "kai-button px-4 py-2 text-xs"
                  }
                >
                  View GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  const Icon =
    project.id === "find-my-device"
      ? MapPin
      : project.id === "ai-study-assistant"
        ? Sparkles
        : project.id === "ai-roadmap"
          ? Compass
          : project.id === "weather-information-app"
            ? CloudSun
            : project.id === "cia-helpdesk-system"
              ? Trophy
              : Layers;

  return (
    <div className="relative h-48 w-full overflow-hidden bg-[var(--body-color)] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ backgroundColor: "var(--first-color)" }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--first-color-border)] bg-[var(--first-color-soft)] text-[var(--first-color)]">
            <Icon className="h-5 w-5" />
          </span>

          <span className="rounded-full border border-[var(--border-color)] bg-[var(--container-color)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-color)]">
            {project.period}
          </span>
        </div>

        <div className="space-y-1.5">
          {project.badge && (
            <span className="kai-chip kai-chip--accent">{project.badge}</span>
          )}
          <p className="font-mono text-[11px] text-[var(--text-color-light)]">
            {project.context}
          </p>
          <div className="flex flex-wrap gap-1 pt-1">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="kai-chip px-2 py-0.5 text-[10px]">
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="kai-chip px-2 py-0.5 text-[10px]">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Kai Slide-Up Hover Overlay */}
      <div className="kai-project-overlay">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--first-color)]">
          {project.category}
        </span>
        <h4 className="font-display mt-0.5 text-sm font-semibold text-white">
          {project.name}
        </h4>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <ProjectModal
            project={project}
            trigger={
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--first-color)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--first-color-alt)] cursor-pointer"
              >
                Details
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            }
          />

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition hover:border-white/50"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition hover:border-white/50"
            >
              <Globe className="h-3 w-3" />
              Live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => filterProjectsByQuery(PROJECTS, category, query),
    [category, query]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="kai-section"
    >
      <div className="kai-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="kai-section-header"
        >
          <p className="kai-section-eyebrow">Selected Work</p>
          <h2 id="projects-heading" className="kai-section-title">
            Projects
          </h2>

          <ProjectSearchBar
            categories={CATEGORIES}
            activeCategory={category}
            onCategoryChange={setCategory}
            query={query}
            onQueryChange={setQuery}
            resultCount={filtered.length}
            totalCount={PROJECTS.length}
          />
        </motion.div>

        {filtered.length === 0 ? (
          <div className="kai-card mt-10 rounded-2xl p-8 text-center">
            <p className="text-sm text-[var(--text-color)]">
              No projects matched <span className="font-semibold">&ldquo;{query}&rdquo;</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="kai-button-ghost mt-4 px-4 py-2 text-xs"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: EASE,
                }}
                className="kai-card kai-card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <ProjectVisualPreview project={project} />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug text-[var(--title-color)]">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-color)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3.5 text-xs">
                    <ProjectModal
                      project={project}
                      trigger={
                        <button
                          type="button"
                          className="font-semibold text-[var(--first-color)] hover:underline cursor-pointer"
                        >
                          Read details
                        </button>
                      }
                    />

                    {project.liveUrl || project.githubUrl ? (
                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--first-color)] transition-opacity hover:opacity-80"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-color-light)] transition-colors hover:text-[var(--first-color)]"
                          >
                            Source
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-color-light)]">
                        {project.category}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {ADDITIONAL_WORK.map((item) => (
            <div
              key={item.id}
              className="kai-card kai-card-hover flex items-start justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--first-color-soft)] text-[var(--first-color)]">
                  {item.url ? (
                    <Layers className="h-4 w-4" />
                  ) : (
                    <Shield className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--title-color)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-color)]">
                    {item.description}
                  </p>
                </div>
              </div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.title}`}
                  className="kai-icon-btn h-8 w-8 shrink-0"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
